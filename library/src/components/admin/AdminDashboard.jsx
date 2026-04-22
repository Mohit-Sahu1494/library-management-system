import { Users, BookOpen, Clock, TrendingUp } from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    { label: "Total Students", value: "1,234", icon: Users, color: "blue", change: "+12%" },
    { label: "Active Users", value: "342", icon: TrendingUp, color: "green", change: "+8%" },
    { label: "Seat Usage", value: "78%", icon: Clock, color: "purple", change: "+5%" },
    { label: "Books Issued", value: "856", icon: BookOpen, color: "orange", change: "+15%" },
  ];

  const recentActivity = [
    { student: "Sarah Johnson", action: "Borrowed 'Clean Code'", time: "2 min ago" },
    { student: "Michael Chen", action: "Reserved Seat A-12", time: "5 min ago" },
    { student: "Emma Williams", action: "Returned 'Design Patterns'", time: "12 min ago" },
    { student: "David Brown", action: "Downloaded PDF: Algorithms", time: "18 min ago" },
    { student: "Lisa Anderson", action: "Extended seat reservation", time: "25 min ago" },
  ];

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-6 md:space-y-8">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Admin Dashboard</h1>
        <p className="text-muted-foreground mt-1">Library overview and statistics</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          const colorClasses = {
            blue: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400",
            green: "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400",
            purple: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400",
            orange: "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400",
          }[stat.color];

          return (
            <div key={i} className="bg-card border border-border rounded-2xl p-5 md:p-6">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${colorClasses}`}>
                <Icon className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold">{stat.value}</h2>
              <p className="text-muted-foreground mt-1 text-sm md:text-base">{stat.label}</p>
              <div className="flex items-center gap-1 mt-2 text-sm text-green-600 dark:text-green-400">
                <TrendingUp className="w-4 h-4" />
                <span>{stat.change}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-2xl p-6">
          <h3 className="text-lg font-semibold mb-6">Quick Stats</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between py-3 border-b border-border">
              <span className="text-muted-foreground">Total Seats</span>
              <span className="font-medium">240</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-border">
              <span className="text-muted-foreground">Available Seats</span>
              <span className="font-medium">52</span>
            </div>
            <div className="flex items-center justify-between py-3 border-b border-border">
              <span className="text-muted-foreground">Total Books</span>
              <span className="font-medium">12,456</span>
            </div>
            <div className="flex items-center justify-between py-3">
              <span className="text-muted-foreground">Books Available</span>
              <span className="font-medium">8,234</span>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6">
          <h3 className="text-lg font-semibold mb-6">Peak Hours Today</h3>
          <div className="space-y-4">
            {[
              { time: "2 PM - 3 PM", users: 156, percentage: 95 },
              { time: "3 PM - 4 PM", users: 142, percentage: 87 },
              { time: "10 AM - 11 AM", users: 128, percentage: 78 },
              { time: "4 PM - 5 PM", users: 115, percentage: 70 },
            ].map((slot, i) => (
              <div key={i}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-medium">{slot.time}</span>
                  <span className="text-sm text-muted-foreground">{slot.users} students</span>
                </div>
                <div className="h-2 bg-accent rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{ width: `${slot.percentage}%` }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 overflow-hidden">
        <h3 className="text-lg font-semibold mb-6">Recent Activity</h3>
        <div className="space-y-3">
          {recentActivity.map((activity, i) => (
            <div
              key={i}
              className="flex flex-col sm:flex-row sm:items-center justify-between py-3 px-4 bg-accent/50 rounded-xl hover:bg-accent transition-colors gap-2"
            >
              <div>
                <p className="font-medium">{activity.student}</p>
                <p className="text-sm text-muted-foreground">{activity.action}</p>
              </div>
              <span className="text-xs text-muted-foreground whitespace-nowrap">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
