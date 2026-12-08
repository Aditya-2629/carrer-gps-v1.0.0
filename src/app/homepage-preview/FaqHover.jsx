'use client';

import { useEffect, useRef } from 'react';

const HOVER_DELAY = 180;

export default function FaqHover({ className, children }) {
  const list = useRef(null);

  useEffect(() => {
    const controller = new AbortController();
    const options = { signal: controller.signal };
    const mouseHover = window.matchMedia('(any-hover: hover) and (any-pointer: fine)');
    const rows = Array.from(list.current.children, details => ({
      details,
      summary: details.firstElementChild,
      timer: null,
      hovered: false,
      preview: false,
      dismissed: false,
    }));

    const cancelHover = row => {
      window.clearTimeout(row.timer);
      row.timer = null;
    };

    const closePreview = (row, focus) => {
      if (row.preview && !row.hovered && !row.details.contains(focus)) {
        row.preview = false;
        row.details.open = false;
      }
    };

    for (const row of rows) {
      row.details.addEventListener('pointerenter', event => {
        if (event.pointerType !== 'mouse' || !mouseHover.matches) return;
        row.hovered = true;
      }, options);

      // A collapsing answer can move a different row under a stationary pointer.
      row.details.addEventListener('pointermove', event => {
        if (event.pointerType !== 'mouse' || !row.hovered || row.details.open || row.dismissed || row.timer !== null) return;

        row.timer = window.setTimeout(() => {
          row.timer = null;
          if (row.hovered && !row.dismissed && !row.details.open && mouseHover.matches) {
            row.preview = true;
            row.details.open = true;
          }
        }, HOVER_DELAY);
      }, options);

      row.details.addEventListener('pointerleave', event => {
        if (event.pointerType !== 'mouse') return;
        row.hovered = false;
        row.dismissed = false;
        cancelHover(row);
        closePreview(row, document.activeElement);
      }, options);

      row.details.addEventListener('focusout', event => {
        closePreview(row, event.relatedTarget);
      }, options);

      row.summary.addEventListener('click', () => {
        // The browser still toggles the disclosure. Only hover-opened answers close on pointer exit.
        cancelHover(row);
        row.preview = false;
        row.dismissed = row.hovered && row.details.open;
      }, options);
    }

    document.addEventListener('keydown', event => {
      if (event.key !== 'Escape' || event.defaultPrevented || event.repeat) return;
      const focus = document.activeElement;
      const row = rows.find(item => item.details.open && item.details.contains(focus))
        ?? rows.find(item => item.hovered && (item.details.open || item.timer !== null));
      if (!row) return;

      event.preventDefault();
      cancelHover(row);
      row.dismissed = row.hovered;
      row.preview = false;
      if (focus !== row.summary && row.details.contains(focus)) row.summary.focus();
      row.details.open = false;
    }, options);

    return () => {
      controller.abort();
      rows.forEach(cancelHover);
    };
  }, []);

  return <div ref={list} className={className}>{children}</div>;
}
