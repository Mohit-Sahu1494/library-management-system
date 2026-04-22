import { Send, Bell, Users, BookOpen } from "lucide-react";
import { useState } from "react";

export default function AdminNotifications() {
  const [message, setMessage] = useState("");

  const recentNotifications = [
    { message: "Library will close early on Friday", recipients: "All Students", time: "2 hours ago" },
    { message: "New books added to the collection", recipients: "All Students", time: "1 day ago" },
    { message: "Seat booking system maintenance", recipients: "All Students", time: "2 days ago" },
  ];

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-6 md:space-y-8 animate-fade-in">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Send Notifications</h1>
        <p className="text-muted-foreground mt-1 text-sm md:text-base">Broadcast messages to students</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
        <div className="bg-card border border-border rounded-2xl p-5 md:p-6 shadow-sm">
          <div className="bg-blue-100 dark:bg-blue-900/30 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
            <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
          </div>
          <h2 className="text-2xl font-bold">1,234</h2>
          <p className="text-muted-foreground mt-1 text-sm">Active Students</p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 md:p-6 shadow-sm">
          <div className="bg-green-100 dark:bg-green-900/30 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
            <Bell className="w-6 h-6 text-green-600 dark:text-green-400" />
          </div>
          <h2 className="text-2xl font-bold">48</h2>
          <p className="text-muted-foreground mt-1 text-sm">Sent Today</p>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 md:p-6 shadow-sm">
          <div className="bg-purple-100 dark:bg-purple-900/30 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
            <BookOpen className="w-6 h-6 text-purple-600 dark:text-purple-400" />
          </div>
          <h2 className="text-2xl font-bold">342</h2>
          <p className="text-muted-foreground mt-1 text-sm">Online Now</p>
        </div>
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm">
        <h3 className="text-lg font-semibold mb-6">Compose New Notification</h3>
        <div className="space-y-5">
          <div>
            <label className="block mb-2 text-sm font-bold uppercase tracking-wider text-muted-foreground">Recipient Group</label>
            <select className="w-full p-4 bg-accent/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary transition-all text-sm md:text-base">
              <option>All Students</option>
              <option>Active Users Only</option>
              <option>Students with Overdue Books</option>
              <option>Students with Reserved Seats</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 text-sm font-bold uppercase tracking-wider text-muted-foreground">Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Type your notification message here..."
              rows={5}
              className="w-full p-4 bg-accent/50 border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary resize-none transition-all text-sm md:text-base"
            ></textarea>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button className="flex-[2] flex items-center justify-center gap-2 bg-primary text-primary-foreground py-4 rounded-xl hover:opacity-90 transition-all font-bold shadow-lg shadow-primary/20 active:scale-95">
              <Send className="w-5 h-5" />
              Send Notification
            </button>
            <button className="flex-1 px-6 py-4 bg-accent hover:bg-accent/80 rounded-xl transition-all font-bold border border-border active:scale-95">
              Schedule
            </button>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
        <h3 className="text-lg font-semibold mb-6">Recent Notifications</h3>
        <div className="space-y-3">
          {recentNotifications.map((notif, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-accent/30 rounded-xl hover:bg-accent/50 transition-colors border border-transparent hover:border-border gap-4"
            >
              <div className="flex items-center gap-4">
                <div className="bg-primary/10 p-3 rounded-xl">
                  <Bell className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-sm md:text-base">{notif.message}</p>
                  <p className="text-xs text-muted-foreground mt-1 font-bold uppercase tracking-widest">Sent to: {notif.recipients}</p>
                </div>
              </div>
              <span className="text-xs font-bold text-muted-foreground whitespace-nowrap">{notif.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
