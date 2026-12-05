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
  const dragStartRef = useRef<{x: number; y: number; originX: number; originY: number; moved: boolean} | null>(
    null,
  );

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
    if (e.button !== 0) {
      return;
    }
    // Let clickable links inside diagrams receive normal clicks without drag capture.
    if ((e.target as Element | null)?.closest('a')) {
      return;
    }
    e.currentTarget.setPointerCapture(e.pointerId);
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      originX: offset.x,
      originY: offset.y,
      moved: false,
    };
    setDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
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
    const start = dragStartRef.current;
    dragStartRef.current = null;
    setDragging(false);
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    // Close only when the user clicked directly on the backdrop without dragging.
    if (start && !start.moved && e.target === viewportRef.current) {
      onClose();
    }
  };

  const handleDoubleClick = () => {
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
        <div className={styles.hint}>Drag to pan · Scroll or double-click to zoom · Esc to close</div>
      </div>
    </div>,
    document.body,
  );
}
