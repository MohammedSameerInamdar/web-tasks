// red box with an error message, with optional Try again and Close buttons
function ErrorBanner({ message, onRetry, onClose }) {
  return (
    <div className="error-banner" role="alert">
      <span>{message}</span>
      <div className="error-buttons">
        {onRetry && (
          <button className="link-btn" onClick={onRetry}>Try again</button>
        )}
        {onClose && (
          <button className="link-btn" onClick={onClose} aria-label="Close message">&times;</button>
        )}
      </div>
    </div>
  )
}

export default ErrorBanner
