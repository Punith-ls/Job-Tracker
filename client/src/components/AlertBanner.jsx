import { AlertCircleIcon, CheckCircleIcon, CloseIcon } from "./Icons";

function AlertBanner({ type = "success", message, onClose }) {
  if (!message) return null;

  const isSuccess = type === "success";

  return (
    <div
      className={`alert ${isSuccess ? "alert-success" : "alert-error"}`}
      role={isSuccess ? "status" : "alert"}
    >
      <div className="alert-content">
        {isSuccess ? (
          <CheckCircleIcon size={18} />
        ) : (
          <AlertCircleIcon size={18} />
        )}
        <span>{message}</span>
      </div>
      {onClose && (
        <button
          type="button"
          className="alert-close"
          onClick={onClose}
          aria-label="Dismiss message"
        >
          <CloseIcon size={16} />
        </button>
      )}
    </div>
  );
}

export default AlertBanner;
