import { X } from "lucide-react";
import { useEffect, useRef, type KeyboardEvent, type ReactNode, type TouchEvent } from "react";

type Props = {
  label: string;
  onClose: () => void;
  children: ReactNode;
  className?: string;
  onKeyDown?: (e: KeyboardEvent) => void;
  onTouchStart?: (e: TouchEvent) => void;
  onTouchEnd?: (e: TouchEvent) => void;
};

/** Built on the browser's own <dialog>, which handles focus and the Escape key. */
export function Dialog({ label, onClose, children, className, ...events }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const el = ref.current!;
    const cameFrom = document.activeElement as HTMLElement | null;
    if (!el.open) el.showModal();
    const root = document.documentElement;
    const bar = innerWidth - root.clientWidth; // keeps the page from shifting when the scrollbar hides
    root.style.overflow = "hidden";
    root.style.paddingRight = `${bar}px`;
    return () => {
      root.style.overflow = "";
      root.style.paddingRight = "";
      el.close();
      cameFrom?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-label={label}
      className="h-dvh w-screen overflow-y-auto overscroll-contain"
      onCancel={(e) => {
        e.preventDefault();
        onClose();
      }}
      {...events}
    >
      <div
        className="grid min-h-full place-items-center px-4 py-16"
        onClick={(e) => e.target === e.currentTarget && onClose()}
      >
        <div className={`relative ${className ?? ""}`}>{children}</div>
      </div>
      <button
        type="button"
        onClick={onClose}
        aria-label="Close"
        className="fixed right-4 top-4 grid size-11 place-items-center rounded-full bg-ivory text-ink shadow-lg"
      >
        <X size={20} />
      </button>
    </dialog>
  );
}
