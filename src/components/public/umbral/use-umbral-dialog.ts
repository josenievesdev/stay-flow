"use client";

import { useEffect, useRef, type RefObject } from "react";

interface UseUmbralDialogOptions {
  readonly closeDuration: number;
  readonly dialogRef: RefObject<HTMLDialogElement | null>;
  readonly initialFocusRef: RefObject<HTMLElement | null>;
  readonly open: boolean;
}

export function useUmbralDialog({
  closeDuration,
  dialogRef,
  initialFocusRef,
  open,
}: UseUmbralDialogOptions) {
  const openerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) {
      return;
    }

    let closeTimer: number | undefined;

    const trapFocus = (event: KeyboardEvent) => {
      if (event.key !== "Tab") {
        return;
      }

      const focusable = Array.from(
        dialog.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((element) => element.getClientRects().length > 0 && !element.closest("[inert]"));
      const first = focusable[0];
      const last = focusable.at(-1);

      if (!first || !last) {
        event.preventDefault();
        return;
      }

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      } else if (!dialog.contains(document.activeElement)) {
        event.preventDefault();
        first.focus();
      }
    };

    if (open) {
      openerRef.current = document.activeElement as HTMLElement | null;
      delete dialog.dataset.closing;
      if (!dialog.open) {
        dialog.showModal();
      }
      dialog.addEventListener("keydown", trapFocus);
      window.requestAnimationFrame(() => initialFocusRef.current?.focus());
    } else if (dialog.open) {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      dialog.dataset.closing = "true";
      closeTimer = window.setTimeout(
        () => {
          dialog.close();
          delete dialog.dataset.closing;
          openerRef.current?.focus({ preventScroll: true });
        },
        reducedMotion ? 0 : closeDuration,
      );
    }

    return () => {
      dialog.removeEventListener("keydown", trapFocus);
      if (closeTimer !== undefined) {
        window.clearTimeout(closeTimer);
      }
    };
  }, [closeDuration, dialogRef, initialFocusRef, open]);
}
