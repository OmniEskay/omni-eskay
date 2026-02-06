import { useEffect } from "react";

export default function Modal({
  isOpen,
  onClose,
  title,
  children
}) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }

    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        className="absolute inset-0 bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-lg rounded-xl
        bg-space border border-white/10 shadow-2xl p-6"
      >
        <div className="flex items-center justify-between mb-4">
          {title && (
            <h2
              id="modal-title"
              className="text-lg font-semibold text-white"
            >
              {title}
            </h2>
          )}

          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gold transition
              focus:outline-none focus:ring-2 focus:ring-gold rounded"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>
        <div className="text-gray-300 text-sm leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}
