export default function ConfirmActionModal({ actionType, onConfirm, onCancel }) {
  const isCheckIn = actionType === "in";
  const title = isCheckIn ? "Confirm Check In" : "Confirm Check Out";
  const description = isCheckIn
    ? "Are you sure you want to check in now?"
    : "Are you sure you want to check out now?";

  return (
    <div className="overlay" onMouseDown={onCancel}>
      <div
        className="card modal"
        role="dialog"
        aria-modal="true"
        aria-label={title}
        onMouseDown={(e) => e.stopPropagation()}
      >
        <h2>{title}</h2>
        <p className="muted">{description}</p>

        <div className="actions">
          <button type="button" className="btn ghost" onClick={onCancel}>
            Cancel
          </button>
          <button type="button" className="btn primary" onClick={onConfirm}>
            Yes, {isCheckIn ? "Check In" : "Check Out"}
          </button>
        </div>
      </div>
    </div>
  );
}
