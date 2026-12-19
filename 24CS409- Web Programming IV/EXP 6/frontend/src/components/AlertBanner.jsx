const AlertBanner = ({ type = 'error', message, onClose }) => {
  if (!message) return null;

  return (
    <div
      className={`alert ${type === 'success' ? 'alert-success' : 'alert-error'}`}
      role="alert"
    >
      <span>{message}</span>
      {onClose && (
        <button
          type="button"
          className="alert-close"
          onClick={onClose}
          aria-label="Dismiss message"
        >
          &times;
        </button>
      )}
    </div>
  );
};

export default AlertBanner;
