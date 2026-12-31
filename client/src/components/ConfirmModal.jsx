import { CloseIcon } from "./Icons";

function ConfirmModal({
  isOpen,
  title,
  message,
  confirmLabel = "Delete",
  isProcessing = false,
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
      onClick={isProcessing ? undefined : onCancel}
    >
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3 id="confirm-modal-title" className="modal-title">
            {title}
          </h3>
          <button
            type="button"
            className="btn-ghost"
            onClick={isProcessing ? undefined : onCancel}
            aria-label="Close dialog"
            disabled={isProcessing}
          >
            <CloseIcon size={18} />
          </button>
        </div>

        <div className="modal-body">{message}</div>

        <div className="modal-footer">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={isProcessing ? undefined : onCancel}
            disabled={isProcessing}
          >
            Cancel
          </button>
          <button
            type="button"
            className="btn btn-danger"
            onClick={onConfirm}
            disabled={isProcessing}
          >
            {isProcessing ? "Deleting..." : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ConfirmModal;
