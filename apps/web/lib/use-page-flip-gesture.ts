'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import type { PointerEvent as ReactPointerEvent } from 'react';
import type { PageFlipDirection } from '@/components/PageFlip';

export const MUSHAF_FLIP_DURATION_MS = 420;

export function flipDirectionForDelta(delta: number): PageFlipDirection {
  return delta > 0 ? 'rtl' : 'ltr';
}

export function flipPrefersReducedMotion(): boolean {
  if (typeof window === 'undefined' || !window.matchMedia) return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export interface PageFlipState<TSnap> {
  id: number;
  from: TSnap;
  toSnap: TSnap | null | undefined;
  direction: PageFlipDirection;
  progress: number;
  animated: boolean;
}

export interface UsePageFlipOptions<TSnap extends { page: number }> {
  page: number | null;
  step?: number;
  enabled: boolean;
  snapshot: TSnap | null;
  onCommit: (delta: 1 | -1) => void;
  canTurn: (delta: 1 | -1) => boolean;
}

/**
 * Shared 3D book page-flip state & touch/pointer drag gesture controller.
 * Keeps taps on inner ayah/word buttons intact by only capturing drag once
 * horizontal travel exceeds 8px.
 */
export function useBookPageFlip<TSnap extends { page: number }>(
  opts: UsePageFlipOptions<TSnap>,
) {
  const step = opts.step ?? 1;
  const [flip, setFlip] = useState<PageFlipState<TSnap> | null>(null);
  const flipRef = useRef<PageFlipState<TSnap> | null>(null);
  const flipIdRef = useRef(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const snapRef = useRef<TSnap | null>(null);
  const suppressRef = useRef<number | null>(null);
  const pendingCommitRef = useRef<0 | 1 | -1>(0);
  const dragRef = useRef<null | {
    pointerId: number;
    target: Element | null;
    startX: number;
    startY: number;
    startT: number;
    active: boolean;
    direction: PageFlipDirection | null;
    progress: number;
    width: number;
  }>(null);

  const commitRef = useRef(opts.onCommit);
  const canTurnRef = useRef(opts.canTurn);
  const pageRef = useRef(opts.page);
  const stepRef = useRef(step);

  useEffect(() => {
    flipRef.current = flip;
  }, [flip]);

  useEffect(() => {
    commitRef.current = opts.onCommit;
    canTurnRef.current = opts.canTurn;
    pageRef.current = opts.page;
    stepRef.current = step;
  });

  const finishFlip = useCallback((id: number) => {
    const f = flipRef.current;
    if (!f || f.id !== id) return;
    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }
    const pending = pendingCommitRef.current;
    pendingCommitRef.current = 0;
    setFlip(null);
    if (pending !== 0) {
      suppressRef.current = (pageRef.current ?? 0) + pending * stepRef.current;
      commitRef.current(pending);
    }
  }, []);

  const scheduleFinish = useCallback(
    (id: number) => {
      if (timeoutRef.current !== null) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(
        () => finishFlip(id),
        MUSHAF_FLIP_DURATION_MS + 200,
      );
    },
    [finishFlip],
  );

  // Trigger animated leaf turn when page advances via button or keyboard.
  useEffect(() => {
    if (!opts.enabled || opts.page === null) return;
    const prev = snapRef.current;
    if (!prev || prev.page === opts.page) return;
    const delta = opts.page - prev.page;
    if (Math.abs(delta) !== step || flipPrefersReducedMotion()) return;
    if (suppressRef.current === opts.page) {
      suppressRef.current = null;
      return;
    }
    const id = ++flipIdRef.current;
    setFlip({
      id,
      from: prev,
      toSnap: undefined,
      direction: flipDirectionForDelta(delta),
      progress: 0,
      animated: true,
    });
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setFlip((f) => (f && f.id === id ? { ...f, progress: 1 } : f));
        scheduleFinish(id);
      }),
    );
  }, [opts.enabled, opts.page, step, scheduleFinish]);

  useEffect(() => {
    if (!opts.enabled || !opts.snapshot) return;
    snapRef.current = opts.snapshot;
  }, [opts.enabled, opts.snapshot]);

  useEffect(() => {
    if (!opts.enabled) {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
      pendingCommitRef.current = 0;
      dragRef.current = null;
      snapRef.current = null;
      setFlip(null);
    }
  }, [opts.enabled]);

  useEffect(
    () => () => {
      if (timeoutRef.current !== null) clearTimeout(timeoutRef.current);
    },
    [],
  );

  const onPointerDown = useCallback(
    (e: ReactPointerEvent) => {
      if (!opts.enabled || flipRef.current !== null || flipPrefersReducedMotion()) return;
      if (e.button !== 0 && e.pointerType === 'mouse') return;
      const el = e.target as HTMLElement | null;
      if (el?.closest('input, select, textarea, [data-no-flip="true"]')) return;
      dragRef.current = {
        pointerId: e.pointerId,
        target: e.currentTarget,
        startX: e.clientX,
        startY: e.clientY,
        startT: performance.now(),
        active: false,
        direction: null,
        progress: 0,
        width: e.currentTarget.getBoundingClientRect().width || 360,
      };
    },
    [opts.enabled],
  );

  const onPointerMove = useCallback((e: ReactPointerEvent) => {
    const d = dragRef.current;
    if (!d || d.pointerId !== e.pointerId) return;
    const dx = e.clientX - d.startX;
    const dy = e.clientY - d.startY;
    if (!d.active) {
      if (Math.abs(dy) > 12 && Math.abs(dy) > Math.abs(dx)) {
        dragRef.current = null;
        return;
      }
      if (Math.abs(dx) < 10 || Math.abs(dx) < Math.abs(dy) * 1.5) return;
      const delta: 1 | -1 = dx < 0 ? 1 : -1;
      if (!canTurnRef.current(delta) || !snapRef.current) {
        dragRef.current = null;
        return;
      }
      d.active = true;
      d.direction = flipDirectionForDelta(delta);
      try {
        (d.target as Element | null)?.setPointerCapture?.(e.pointerId);
      } catch {
        /* ignore if target no longer accepts capture */
      }
      const id = ++flipIdRef.current;
      pendingCommitRef.current = 0;
      setFlip({
        id,
        from: snapRef.current,
        toSnap: null,
        direction: d.direction,
        progress: 0,
        animated: false,
      });
    }
    if (!d.direction) return;
    const progress = Math.max(0, Math.min(0.95, Math.abs(dx) / (d.width || 1)));
    d.progress = progress;
    setFlip((f) => (f ? { ...f, progress } : f));
  }, []);

  const endDrag = useCallback(
    (e: ReactPointerEvent | null) => {
      const d = dragRef.current;
      if (!d) return;
      if (e && d.pointerId !== e.pointerId) return;
      dragRef.current = null;
      if (!d.active || !d.direction) return;
      const cur = flipRef.current;
      if (!cur) return;
      const elapsed = Math.max(1, performance.now() - d.startT);
      const velocity = d.progress / (elapsed / 1000);
      const commit = d.progress >= 0.32 || velocity >= 0.45;
      const delta: 1 | -1 = d.direction === 'rtl' ? 1 : -1;
      pendingCommitRef.current = commit ? delta : 0;
      setFlip((f) =>
        f && f.id === cur.id
          ? { ...f, animated: true, progress: commit ? 1 : 0 }
          : f,
      );
      scheduleFinish(cur.id);
    },
    [scheduleFinish],
  );

  const onTransitionEnd = useCallback(() => {
    const f = flipRef.current;
    if (f && f.animated) finishFlip(f.id);
  }, [finishFlip]);

  return {
    flip,
    handlers: {
      onPointerDown,
      onPointerMove,
      onPointerUp: endDrag,
      onPointerCancel: () => endDrag(null),
    },
    onTransitionEnd,
  };
}
