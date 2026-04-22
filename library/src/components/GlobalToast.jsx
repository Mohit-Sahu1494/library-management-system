import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { CheckCircle2, AlertCircle, Info, X } from "lucide-react";

export default function GlobalToast() {
  const notifications = useSelector(state => state.notifications.items);
  const [activeToasts, setActiveToasts] = useState([]);

  useEffect(() => {
    if (notifications.length > 0) {
      const latest = notifications[0];
      // Only show toast if it was created in the last 2 seconds (to prevent showing old toasts on mount)
      if (Date.now() - latest.id < 2000) {
        setActiveToasts(prev => {
          if (prev.find(t => t.id === latest.id)) return prev;
          return [...prev, latest];
        });

        // Auto remove after 3.5 seconds
        setTimeout(() => {
          setActiveToasts(prev => prev.filter(t => t.id !== latest.id));
        }, 3500);
      }
    }
  }, [notifications]);

  const removeToast = (id) => {
    setActiveToasts(prev => prev.filter(t => t.id !== id));
  };

  if (activeToasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3 pointer-events-none">
      {activeToasts.map(toast => {
        const isSuccess = toast.type === "success";
        const isWarn = toast.type === "warn";
        
        return (
          <div 
            key={toast.id} 
            className={`pointer-events-auto flex items-start gap-3 p-4 rounded-2xl shadow-xl w-80 animate-slide-up backdrop-blur-md border ${
              isSuccess ? 'bg-green-50/90 dark:bg-green-950/90 border-green-200 dark:border-green-800 text-green-800 dark:text-green-300' :
              isWarn ? 'bg-orange-50/90 dark:bg-orange-950/90 border-orange-200 dark:border-orange-800 text-orange-800 dark:text-orange-300' :
              'bg-blue-50/90 dark:bg-blue-950/90 border-blue-200 dark:border-blue-800 text-blue-800 dark:text-blue-300'
            }`}
          >
            {isSuccess ? <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" /> : 
             isWarn ? <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" /> : 
             <Info className="w-5 h-5 shrink-0 mt-0.5" />}
            
            <p className="flex-1 text-sm font-medium leading-relaxed">{toast.text}</p>
            
            <button 
              onClick={() => removeToast(toast.id)}
              className="p-1 rounded-lg opacity-50 hover:opacity-100 transition-opacity"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
