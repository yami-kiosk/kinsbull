export function ToastStack({ toasts, onDismiss }) {
  if (!toasts.length) return null;

  return (
    <div className="game-toasts" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className={`game-toast game-toast--${toast.type}`}>
          <span>{toast.message}</span>
          <button type="button" className="game-toast__close" onClick={() => onDismiss(toast.id)}>
            ✕
          </button>
        </div>
      ))}
    </div>
  );
}
