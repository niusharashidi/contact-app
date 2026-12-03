import { useEffect } from "react";

export default function Modal({
  text,
  confirmLabel,
  danger,
  onConfirm,
  onCancel,
}) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onCancel();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onCancel]);

  return (
    <div className="backdrop" onClick={onCancel}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <p>{text}</p>
        <p>آیا مطمئن هستید؟</p>
        <div className="modal-actions">
          <button
            className={danger ? "btn danger" : "btn success"}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
          <button className="btn gray" onClick={onCancel}>
            انصراف
          </button>
        </div>
      </div>
    </div>
  );
}
