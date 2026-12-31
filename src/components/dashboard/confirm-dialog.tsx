import { ReactNode } from "react";

export interface ConfirmDialogProps {
  open: boolean;
  onClose: () => void;
  title: string;
  description: string;
  confirmText: string;
  cancelText?: string;
  onConfirm: () => void;
  className?: string;
}

export const ConfirmDialog = ({
  open,
  onClose,
  title,
  description,
  confirmText,
  cancelText = "Cancel",
  onConfirm,
  className,
}: ConfirmDialogProps) => {
  return (
    <div
      className={`
        fixed inset-0 z-50 hidden items-center justify-center bg-black/40 backdrop-blur-sm ${className}
      `}
      role="dialog"
      aria-modal="true"
    >
      <div
        className="
          bg-background rounded-lg border border-border p-6 w-full max-w-sm
          shadow-lg transform scale-100
        "
      >
        <h3 className="font-heading font-semibold text-foreground mb-2">{title}</h3>
        <p className="text-muted-foreground mb-6">{description}</p>
        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="
              w-24 rounded-lg border border-border px-4 py-2 text-sm hover:bg-muted hover:text-foreground transition-colors
            "
          >
            {cancelText}
          </button>
          <button
            onClick={onConfirm}
            className="
              w-24 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground hover:bg-primary/90 transition-colors
            "
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};