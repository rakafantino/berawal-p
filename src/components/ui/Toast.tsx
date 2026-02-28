import { useEffect, useCallback } from "react";
import { gsap } from "gsap";
import { CheckCircle, AlertCircle, Info, X } from "lucide-react";
import type { Toast } from "../../types/toast";

interface ToastContainerProps {
  toasts: Toast[];
  onRemove: (id: string) => void;
}

export function ToastContainer({ toasts, onRemove }: ToastContainerProps) {
  return (
    <div className="fixed bottom-6 right-6 z-[200] flex flex-col gap-3">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onRemove={onRemove} />
      ))}
    </div>
  );
}

interface ToastItemProps {
  toast: Toast;
  onRemove: (id: string) => void;
}

function ToastItem({ toast, onRemove }: ToastItemProps) {
  const handleRemove = useCallback(() => {
    gsap.to(`.toast-${toast.id}`, {
      x: 100,
      opacity: 0,
      duration: 0.3,
      ease: "power2.in",
      onComplete: () => onRemove(toast.id),
    });
  }, [toast.id, onRemove]);

  useEffect(() => {
    // Entrance animation
    gsap.fromTo(`.toast-${toast.id}`, { x: 100, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, ease: "power3.out" });

    // Auto remove after 4 seconds
    const timer = setTimeout(() => {
      handleRemove();
    }, 4000);

    return () => clearTimeout(timer);
  }, [toast.id, handleRemove]);

  const icons = {
    success: <CheckCircle size={18} className="text-crimson" />,
    error: <AlertCircle size={18} className="text-red-500" />,
    info: <Info size={18} className="text-ash" />,
  };

  const borderColors = {
    success: "border-crimson",
    error: "border-red-500",
    info: "border-ash",
  };

  return (
    <div className={`toast-${toast.id} flex items-center gap-3 px-5 py-4 bg-charcoal border ${borderColors[toast.type]} min-w-[280px] max-w-md shadow-lg`}>
      {icons[toast.type]}
      <span className="text-bone text-sm flex-1">{toast.message}</span>
      <button onClick={handleRemove} className="text-ash hover:text-bone transition-colors">
        <X size={16} />
      </button>
    </div>
  );
}
