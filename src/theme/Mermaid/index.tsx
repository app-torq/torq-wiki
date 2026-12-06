/**
 * Swizzled from @docusaurus/theme-mermaid 3.10.2 to theme every Mermaid diagram
 * with torq's Zinc + Amber palette in both dark and light modes, and add
 * click-to-enlarge with pan & zoom.
 */

import React, {useEffect, useMemo, useRef, useState, type ReactNode} from 'react';
// d3 marks itself sideEffects:false, so Rspack tree-shakes d3-transition out of
// mermaid's d3 import, leaving Selection.prototype.transition undefined on node hover-out.
import 'd3-transition';
import ErrorBoundary from '@docusaurus/ErrorBoundary';
import {useHistory} from '@docusaurus/router';
import {ErrorBoundaryErrorMessageFallback, useColorMode} from '@docusaurus/theme-common';
import {
  MermaidContainerClassName,
  useMermaidRenderResult,
} from '@docusaurus/theme-mermaid/client';
import type {MermaidConfig, RenderResult} from 'mermaid';
import type {Props} from '@theme/Mermaid';
import ZoomModal from '@site/src/components/ZoomModal';

const FONT_FAMILY =
  "ui-sans-serif, system-ui, -apple-system, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif";

const NARROW_VIEWPORT_QUERY = '(max-width: 767px)';
const HORIZONTAL_FLOWCHART_RE =
  /^((?:[ \t]*(?:%%[^\n]*\n|\n))*\s*(?:flowchart|graph)\s+)(?:LR|RL)\b/i;

function useIsNarrowViewport(): boolean {
  const [isNarrow, setIsNarrow] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mql = window.matchMedia(NARROW_VIEWPORT_QUERY);
    const update = () => setIsNarrow(mql.matches);
    update();
    mql.addEventListener('change', update);
    return () => mql.removeEventListener('change', update);
  }, []);

  return isNarrow;
}

/**
 * Rewrites horizontal flowcharts (`LR` / `RL`) to vertical (`TD`) on narrow
 * viewports so multi-step pipelines stack cleanly at readable text size.
 */
function toMobileDiagram(text: string): string {
  return text.replace(HORIZONTAL_FLOWCHART_RE, '$1TD');
}

function extractViewBox(svg: string): {width: number; height: number} | null {
  const vbMatch = svg.match(/viewBox="[\d.+-]+\s+[\d.+-]+\s+([\d.]+)\s+([\d.]+)"/);
  if (!vbMatch) {
    return null;
  }
  const width = Number.parseFloat(vbMatch[1]);
  const height = Number.parseFloat(vbMatch[2]);
  if (!Number.isFinite(width) || !Number.isFinite(height) || width <= 0 || height <= 0) {
    return null;
  }
  return {width, height};
}

function buildMermaidConfig(isDark: boolean): MermaidConfig {
  return {
    startOnLoad: false,
    theme: 'base',
    fontFamily: FONT_FAMILY,
    flowchart: {
      htmlLabels: true,
      curve: 'basis',
      padding: 18,
      nodeSpacing: 44,
      rankSpacing: 54,
      useMaxWidth: true,
    },
    themeVariables: isDark
      ? {
          darkMode: true,
          background: 'transparent',
          fontFamily: FONT_FAMILY,
          fontSize: '14px',
          primaryColor: '#18181b',
          primaryTextColor: '#f4f4f5',
          primaryBorderColor: '#3f3f46',
          secondaryColor: '#27272a',
          secondaryTextColor: '#f4f4f5',
          secondaryBorderColor: '#f59e0b',
          tertiaryColor: '#18181b',
          tertiaryTextColor: '#d4d4d8',
          tertiaryBorderColor: '#3f3f46',
          mainBkg: '#18181b',
          nodeBorder: '#3f3f46',
          lineColor: '#a1a1aa',
          textColor: '#e4e4e7',
          edgeLabelBackground: '#18181b',
          clusterBkg: '#111114',
          clusterBorder: '#27272a',
          titleColor: '#f4f4f5',
        }
      : {
          darkMode: false,
          background: 'transparent',
          fontFamily: FONT_FAMILY,
          fontSize: '14px',
          primaryColor: '#ffffff',
          primaryTextColor: '#18181b',
          primaryBorderColor: '#d4d4d8',
          secondaryColor: '#fffbeb',
          secondaryTextColor: '#18181b',
          secondaryBorderColor: '#d97706',
          tertiaryColor: '#f4f4f5',
          tertiaryTextColor: '#27272a',
          tertiaryBorderColor: '#d4d4d8',
          mainBkg: '#ffffff',
          nodeBorder: '#d4d4d8',
          lineColor: '#71717a',
          textColor: '#27272a',
          edgeLabelBackground: '#ffffff',
          clusterBkg: '#f4f4f5',
          clusterBorder: '#e4e4e7',
          titleColor: '#09090b',
        },
  };
}

/**
 * Prepares a copy of the rendered Mermaid SVG for the fullscreen modal:
 * 1. Namespaces the SVG's root ID so markers and scoped styles never collide
 *    with the inline diagram on the page.
 * 2. Computes a crisp initial size fitted to the current viewport from viewBox
 *    so wide and tall diagrams both fill the modal cleanly with no dead space.
 */
function prepareModalSvg(
  svg: string,
  isNarrow: boolean,
): {html: string; width?: number; height?: number} {
  const idMatch = svg.match(/\bid="(mermaid-svg-\d+)"/);
  const html = idMatch ? svg.replaceAll(idMatch[1], `${idMatch[1]}-modal`) : svg;

  const vb = extractViewBox(html);
  if (!vb || typeof window === 'undefined') {
    return {html};
  }
  const maxW = isNarrow
    ? Math.min(window.innerWidth * 0.92, 1320)
    : Math.min(window.innerWidth * 0.84, 1320);
  const maxH = isNarrow
    ? Math.min(window.innerHeight * 0.78, 760)
    : Math.min(window.innerHeight * 0.72, 760);
  const fit = Math.min(maxW / vb.width, maxH / vb.height, 2.2);
  return {
    html,
    width: Math.round(vb.width * fit),
    height: Math.round(vb.height * fit),
  };
}

function MermaidRenderResult({
  renderResult,
  isNarrow,
}: {
  renderResult: RenderResult;
  isNarrow: boolean;
}): ReactNode {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const history = useHistory();

  useEffect(() => {
    const div = ref.current;
    if (div) {
      renderResult.bindFunctions?.(div);
    }
  }, [renderResult]);

  const modalSvg = useMemo(
    () => (open ? prepareModalSvg(renderResult.svg, isNarrow) : null),
    [open, renderResult.svg, isNarrow],
  );

  // Prevent wide branching diagrams from shrinking below a readable floor on mobile;
  // they scroll horizontally cleanly instead of becoming microscopic.
  const containerStyle = useMemo(() => {
    if (!isNarrow) {
      return undefined;
    }
    const vb = extractViewBox(renderResult.svg);
    if (!vb || vb.width <= 420) {
      return undefined;
    }
    return {'--torq-mermaid-min-w': `${Math.round(vb.width * 0.72)}px`} as React.CSSProperties;
  }, [isNarrow, renderResult.svg]);

  const handleSvgAnchorClick = (
    e: React.MouseEvent<HTMLDivElement>,
    closeModal: boolean,
  ): boolean => {
    const anchor = (e.target as Element | null)?.closest('a');
    if (!anchor) {
      return false;
    }
    const href = anchor.getAttribute('href') || anchor.getAttribute('xlink:href');
    if (!href) {
      return false;
    }
    // Preserve browser default for modifier/middle clicks and external links.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) {
      if (closeModal) {
        setOpen(false);
      }
      return true;
    }
    if (href.startsWith('#')) {
      e.preventDefault();
      if (closeModal) {
        setOpen(false);
      }
      const targetId = decodeURIComponent(href.slice(1));
      const targetEl = document.getElementById(targetId);
      if (targetEl) {
        targetEl.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
      history.push(href);
      return true;
    }
    if (href.startsWith('/') && !href.startsWith('//')) {
      e.preventDefault();
      if (closeModal) {
        setOpen(false);
      }
      history.push(href);
      return true;
    }
    if (closeModal) {
      setOpen(false);
    }
    return true;
  };

  const handleContainerClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (handleSvgAnchorClick(e, false)) {
      return;
    }
    setOpen(true);
  };

  return (
    <>
      <div className="torq-mermaid-frame">
        <div
          ref={ref}
          className={`${MermaidContainerClassName} torq-mermaid-interactive`}
          style={containerStyle}
          onClick={handleContainerClick}
          title="Click to enlarge"
          // eslint-disable-next-line react/no-danger
          dangerouslySetInnerHTML={{__html: renderResult.svg}}
        />
        <button
          type="button"
          className="torq-mermaid-expand"
          onClick={() => setOpen(true)}
          aria-label="Enlarge diagram"
          title="Enlarge diagram">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path
              d="M10 2.5h3.5V6M6 13.5H2.5V10M13.5 2.5L9.25 6.75M2.5 13.5l4.25-4.25"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      <ZoomModal
        open={open}
        onClose={() => setOpen(false)}
        variant="diagram"
        ariaLabel="Enlarged diagram">
        {modalSvg ? (
          <div
            className="torq-mermaid-modal-svg"
            style={
              modalSvg.width && modalSvg.height
                ? {width: modalSvg.width, height: modalSvg.height}
                : undefined
            }
            onClick={(e) => {
              handleSvgAnchorClick(e, true);
            }}
            // eslint-disable-next-line react/no-danger
            dangerouslySetInnerHTML={{__html: modalSvg.html}}
          />
        ) : null}
      </ZoomModal>
    </>
  );
}

function MermaidRenderer({value}: Props): ReactNode {
  const {colorMode} = useColorMode();
  const isNarrow = useIsNarrowViewport();
  const config = useMemo(() => buildMermaidConfig(colorMode === 'dark'), [colorMode]);
  const responsiveValue = useMemo(
    () => (isNarrow ? toMobileDiagram(value) : value),
    [isNarrow, value],
  );
  const renderResult = useMermaidRenderResult({text: responsiveValue, config});

  if (renderResult === null) {
    return null;
  }

  return <MermaidRenderResult renderResult={renderResult} isNarrow={isNarrow} />;
}

export default function Mermaid(props: Props): ReactNode {
  return (
    <ErrorBoundary
      fallback={(params) => <ErrorBoundaryErrorMessageFallback {...params} />}>
      <MermaidRenderer {...props} />
    </ErrorBoundary>
  );
}
