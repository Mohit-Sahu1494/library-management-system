import { Clock, BookOpen, AlertCircle, CheckCircle, Info, BellOff } from "lucide-react";
import { useSelector } from "react-redux";
import EmptyState from "./EmptyState";

export default function Notifications() {
  const notifications = useSelector(state => state.notifications.items);

  const getNotificationStyle = (type) => {
    switch (type) {
      case "warning":
      case "warn":
        return {
          bg: "bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800",
          iconColor: "text-yellow-600 dark:text-yellow-400",
          Icon: Clock
        };
      case "success":
        return {
          bg: "bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800",
          iconColor: "text-green-600 dark:text-green-400",
          Icon: CheckCircle
        };
      case "alert":
        return {
          bg: "bg-red-50 dark:bg-red-900/20 border-red-200 dark:border-red-800",
          iconColor: "text-red-600 dark:text-red-400",
          Icon: AlertCircle
        };
      case "info":
        return {
          bg: "bg-blue-50 dark:bg-blue-900/20 border-blue-200 dark:border-blue-800",
          iconColor: "text-blue-600 dark:text-blue-400",
          Icon: Info
        };
      default:
        return {
          bg: "bg-gray-50 dark:bg-gray-900/20 border-gray-200 dark:border-gray-800",
          iconColor: "text-gray-600 dark:text-gray-400",
          Icon: Info
        };
    }
  };

  const unreadCount = notifications.filter((n) => n.unread).length;

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6 animate-fade-in max-w-7xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Notifications</h1>
          <p className="text-muted-foreground mt-1 text-sm md:text-base">
            You have {unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}
          </p>
        </div>
        <button className="px-4 py-2 text-primary hover:bg-accent/50 rounded-xl transition-colors font-semibold border-2 border-transparent hover:border-primary/20 text-sm">
          Mark all as read
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide -mx-4 px-4 sm:mx-0 sm:px-0">
        <button className="px-5 py-2.5 bg-primary text-primary-foreground rounded-xl text-sm font-semibold shadow-md shadow-primary/20 whitespace-nowrap">All</button>
        <button className="px-5 py-2.5 bg-card border border-border hover:bg-accent rounded-xl transition-colors text-sm font-semibold text-muted-foreground hover:text-foreground whitespace-nowrap">
          Unread ({unreadCount})
        </button>
        <button className="px-5 py-2.5 bg-card border border-border hover:bg-accent rounded-xl transition-colors text-sm font-semibold text-muted-foreground hover:text-foreground whitespace-nowrap">
          Alerts
        </button>
        <button className="px-5 py-2.5 bg-card border border-border hover:bg-accent rounded-xl transition-colors text-sm font-semibold text-muted-foreground hover:text-foreground whitespace-nowrap">
          Updates
        </button>
      </div>

      <div className="space-y-4">
        {notifications.map((notification) => {
          const style = getNotificationStyle(notification.type);
          const Icon = style.Icon;

          return (
            <div
              key={notification.id}
              className={`relative p-5 border rounded-2xl transition-all hover:shadow-lg group ${style.bg} ${
                notification.unread ? "border-l-4" : ""
              }`}
            >
              <div className="flex gap-4">
                <div className={`flex-shrink-0 ${style.iconColor} p-3 bg-white/50 dark:bg-black/20 rounded-xl shadow-sm group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <h4 className="font-bold text-sm md:text-base leading-snug">{notification.text}</h4>
                  </div>
                  <div className="flex items-center gap-2 mt-3">
                    <Clock className="w-3 h-3 text-muted-foreground" />
                    <span className="text-[10px] md:text-xs font-bold text-muted-foreground uppercase tracking-wider">
                      {new Date(notification.id).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {notifications.length === 0 && (
         <EmptyState 
           title="No Notifications Yet" 
           description="When you borrow books or reserve seats, we'll notify you here." 
           icon={<BellOff className="w-12 h-12 text-muted-foreground/30 mb-4" />} 
         />
      )}
    </div>
  );
}
