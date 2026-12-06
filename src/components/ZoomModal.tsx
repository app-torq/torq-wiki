import React, {useCallback, useEffect, useRef, useState, type ReactNode} from 'react';
import {createPortal} from 'react-dom';
import styles from './ZoomModal.module.css';

const MIN_SCALE = 0.5;
const MAX_SCALE = 4;
const STEP = 0.25;

interface ZoomModalProps {
  open: boolean;
  onClose: () => void;
  variant: 'diagram' | 'image';
  ariaLabel: string;
  caption?: string;
  children: ReactNode;
}

function clampScale(value: number): number {
  return Math.min(MAX_SCALE, Math.max(MIN_SCALE, Math.round(value * 100) / 100));
}

export default function ZoomModal({
  open,
  onClose,
  variant,
  ariaLabel,
  caption,
  children,
}: ZoomModalProps): ReactNode {
  const [scale, setScale] = useState(1);
  const [offset, setOffset] = useState({x: 0, y: 0});
  const [dragging, setDragging] = useState(false);

  const viewportRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const scaleRef = useRef(scale);
  const offsetRef = useRef(offset);
  scaleRef.current = scale;
  offsetRef.current = offset;

  const pointersRef = useRef<Map<number, {x: number; y: number}>>(new Map());
  const dragStartRef = useRef<{
    x: number;
    y: number;
    originX: number;
    originY: number;
    moved: boolean;
  } | null>(null);
  const pinchStartRef = useRef<{
    distance: number;
    scale: number;
    midX: number;
    midY: number;
    originX: number;
    originY: number;
  } | null>(null);
  const pinchedRef = useRef(false);
  const lastTapRef = useRef<{time: number; x: number; y: number} | null>(null);
  const lastTouchToggleRef = useRef(0);

  const reset = useCallback(() => {
    setScale(1);
    setOffset({x: 0, y: 0});
  }, []);

  const zoomIn = useCallback(() => {
    setScale((s) => clampScale(s + STEP));
  }, []);

  const zoomOut = useCallback(() => {
    setScale((s) => clampScale(s - STEP));
  }, []);

  // Reset view, lock body scroll, focus close button, and bind keyboard shortcuts.
  useEffect(() => {
    if (!open) {
      return;
    }
    reset();
    pointersRef.current.clear();
    dragStartRef.current = null;
    pinchStartRef.current = null;
    pinchedRef.current = false;
    lastTapRef.current = null;
    const prevOverflow = document.body.style.overflow;
    const prevFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === '+' || e.key === '=') {
        e.preventDefault();
        zoomIn();
      } else if (e.key === '-') {
        e.preventDefault();
        zoomOut();
      } else if (e.key === '0') {
        e.preventDefault();
        reset();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
      prevFocus?.focus?.();
    };
  }, [open, onClose, reset, zoomIn, zoomOut]);

  // Non-passive wheel listener so scrolling zooms smoothly without scrolling the page.
  useEffect(() => {
    if (!open) {
      return;
    }
    const el = viewportRef.current;
    if (!el) {
      return;
    }
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      const factor = e.deltaY < 0 ? 1.12 : 1 / 1.12;
      setScale((s) => clampScale(s * factor));
    };
    el.addEventListener('wheel', onWheel, {passive: false});
    return () => el.removeEventListener('wheel', onWheel);
  }, [open]);

  if (!open || typeof document === 'undefined') {
    return null;
  }

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) {
      return;
    }
    // Let clickable links inside diagrams receive normal clicks without drag capture.
    if ((e.target as Element | null)?.closest('a')) {
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    pointersRef.current.set(e.pointerId, {x: e.clientX, y: e.clientY});

    if (pointersRef.current.size === 1) {
      pinchedRef.current = false;
      pinchStartRef.current = null;
      dragStartRef.current = {
        x: e.clientX,
        y: e.clientY,
        originX: offsetRef.current.x,
        originY: offsetRef.current.y,
        moved: false,
      };
      setDragging(true);
    } else if (pointersRef.current.size === 2) {
      const [p1, p2] = Array.from(pointersRef.current.values());
      const distance = Math.hypot(p2.x - p1.x, p2.y - p1.y);
      if (distance > 0) {
        dragStartRef.current = null;
        pinchedRef.current = true;
        pinchStartRef.current = {
          distance,
          scale: scaleRef.current,
          midX: (p1.x + p2.x) / 2,
          midY: (p1.y + p2.y) / 2,
          originX: offsetRef.current.x,
          originY: offsetRef.current.y,
        };
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!pointersRef.current.has(e.pointerId)) {
      return;
    }
    pointersRef.current.set(e.pointerId, {x: e.clientX, y: e.clientY});

    if (pointersRef.current.size === 2 && pinchStartRef.current) {
      const [p1, p2] = Array.from(pointersRef.current.values());
      const pinch = pinchStartRef.current;
      const dist = Math.hypot(p2.x - p1.x, p2.y - p1.y);
      const nextScale = clampScale(pinch.scale * (dist / pinch.distance));
      const midX = (p1.x + p2.x) / 2;
      const midY = (p1.y + p2.y) / 2;

      const rect = viewportRef.current?.getBoundingClientRect();
      const cx = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
      const cy = rect ? rect.top + rect.height / 2 : window.innerHeight / 2;
      const ratio = nextScale / pinch.scale;

      setScale(nextScale);
      setOffset({
        x: midX - cx - (pinch.midX - cx - pinch.originX) * ratio,
        y: midY - cy - (pinch.midY - cy - pinch.originY) * ratio,
      });
      return;
    }

    const start = dragStartRef.current;
    if (!start) {
      return;
    }
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    if (Math.abs(dx) > 4 || Math.abs(dy) > 4) {
      start.moved = true;
    }
    setOffset({x: start.originX + dx, y: start.originY + dy});
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    pointersRef.current.delete(e.pointerId);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    // If one finger lifts after a two-finger pinch, seamlessly resume panning with the remaining finger.
    if (pointersRef.current.size === 1 && pinchStartRef.current) {
      const [remaining] = Array.from(pointersRef.current.values());
      pinchStartRef.current = null;
      dragStartRef.current = {
        x: remaining.x,
        y: remaining.y,
        originX: offsetRef.current.x,
        originY: offsetRef.current.y,
        moved: true,
      };
      return;
    }

    if (pointersRef.current.size > 0) {
      return;
    }

    const start = dragStartRef.current;
    const wasPinch = pinchedRef.current;
    dragStartRef.current = null;
    pinchStartRef.current = null;
    pinchedRef.current = false;
    setDragging(false);

    if (wasPinch || !start || start.moved) {
      return;
    }

    // Close only when the user tapped/clicked directly on the backdrop without dragging.
    if (e.target === viewportRef.current) {
      lastTapRef.current = null;
      onClose();
      return;
    }

    // Touch double-tap to zoom/reset (touch-action: none disables native dblclick on mobile).
    if (e.pointerType === 'touch') {
      const now = Date.now();
      const prev = lastTapRef.current;
      if (prev && now - prev.time < 300 && Math.hypot(e.clientX - prev.x, e.clientY - prev.y) < 32) {
        lastTapRef.current = null;
        lastTouchToggleRef.current = now;
        if (scaleRef.current === 1 && offsetRef.current.x === 0 && offsetRef.current.y === 0) {
          setScale(2);
        } else {
          reset();
        }
      } else {
        lastTapRef.current = {time: now, x: e.clientX, y: e.clientY};
      }
    }
  };

  const handleDoubleClick = () => {
    if (Date.now() - lastTouchToggleRef.current < 350) {
      return;
    }
    if (scale === 1 && offset.x === 0 && offset.y === 0) {
      setScale(1.75);
    } else {
      reset();
    }
  };

  return createPortal(
    <div className={styles.backdrop} role="dialog" aria-modal="true" aria-label={ariaLabel}>
      <div className={styles.toolbar}>
        <button
          type="button"
          className={styles.toolButton}
          onClick={zoomOut}
          disabled={scale <= MIN_SCALE}
          aria-label="Zoom out"
          title="Zoom out (-)">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3.5 8h9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
        <button
          type="button"
          className={`${styles.toolButton} ${styles.scaleLabel}`}
          onClick={reset}
          aria-label="Reset zoom"
          title="Reset zoom (0)">
          {Math.round(scale * 100)}%
        </button>
        <button
          type="button"
          className={styles.toolButton}
          onClick={zoomIn}
          disabled={scale >= MAX_SCALE}
          aria-label="Zoom in"
          title="Zoom in (+)">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M8 3.5v9M3.5 8h9"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
        <span className={styles.divider} aria-hidden="true" />
        <button
          ref={closeBtnRef}
          type="button"
          className={styles.toolButton}
          onClick={onClose}
          aria-label="Close enlarged view"
          title="Close (Esc)">
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M4 4l8 8M12 4l-8 8"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      <div
        ref={viewportRef}
        className={`${styles.viewport} ${dragging ? styles.viewportDragging : ''}`}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onDoubleClick={handleDoubleClick}>
        <div
          className={styles.stage}
          style={{transform: `translate3d(${offset.x}px, ${offset.y}px, 0) scale(${scale})`}}>
          <div
            className={
              variant === 'diagram'
                ? `${styles.diagramFrame} docusaurus-mermaid-container`
                : styles.imageFrame
            }>
            {children}
          </div>
        </div>
      </div>

      <div className={styles.footer}>
        {caption ? <div className={styles.caption}>{caption}</div> : null}
        <div className={`${styles.hint} ${styles.hintDesktop}`}>
          Drag to pan · Scroll or double-click to zoom · Esc to close
        </div>
        <div className={`${styles.hint} ${styles.hintTouch}`}>
          Pinch or double-tap to zoom · Drag to pan
        </div>
      </div>
    </div>,
    document.body,
  );
}
