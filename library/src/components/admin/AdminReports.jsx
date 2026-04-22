import { Download, FileText, TrendingUp, Users, BookOpen, Clock } from "lucide-react";

export default function AdminReports() {
  const reportCards = [
    {
      title: "Monthly Usage Report",
      description: "Student activity and library usage for April 2026",
      icon: Users,
      color: "blue",
      stats: "1,234 students",
    },
    {
      title: "Book Circulation Report",
      description: "Books issued, returned, and pending for this month",
      icon: BookOpen,
      color: "green",
      stats: "856 transactions",
    },
    {
      title: "Seat Utilization Report",
      description: "Peak hours and occupancy patterns",
      icon: Clock,
      color: "purple",
      stats: "78% avg occupancy",
    },
    {
      title: "Student Performance",
      description: "Top readers and study hour statistics",
      icon: TrendingUp,
      color: "orange",
      stats: "342 active users",
    },
  ];

  const quickStats = [
    { label: "Total Visits This Month", value: "12,456" },
    { label: "Books Borrowed", value: "3,245" },
    { label: "Books Returned", value: "2,987" },
    { label: "Active Memberships", value: "1,234" },
    { label: "Avg. Study Time/Student", value: "3.5 hrs" },
    { label: "Peak Usage Hour", value: "2-3 PM" },
  ];

  return (
    <div className="p-4 sm:p-6 md:p-8 max-w-7xl mx-auto space-y-6 md:space-y-8 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold">Reports & Analytics</h1>
          <p className="text-muted-foreground mt-1 text-sm md:text-base">Generate and download library reports</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-xl hover:opacity-90 transition-all font-bold shadow-lg shadow-primary/20 active:scale-95 whitespace-nowrap">
          <Download className="w-5 h-5" />
          Export All Reports
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 md:gap-6">
        {reportCards.map((report, i) => {
          const Icon = report.icon;
          const colorClasses = {
            blue: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800",
            green: "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 border-green-200 dark:border-green-800",
            purple: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800",
            orange: "bg-orange-100 dark:bg-orange-900/30 text-orange-600 dark:text-orange-400 border-orange-200 dark:border-orange-800",
          }[report.color];

          return (
            <div key={i} className="bg-card border border-border rounded-2xl p-5 md:p-6 hover:shadow-xl transition-all duration-300 group hover:-translate-y-1">
              <div className="flex items-start justify-between mb-4">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border shadow-sm group-hover:scale-110 transition-transform ${colorClasses}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div className="p-2 bg-accent/50 rounded-lg"><FileText className="w-5 h-5 text-muted-foreground" /></div>
              </div>
              <h3 className="mb-2 text-lg font-bold">{report.title}</h3>
              <p className="text-sm text-muted-foreground mb-6 line-clamp-2 font-medium">{report.description}</p>
              <div className="flex items-center justify-between pt-5 border-t border-border mt-auto">
                <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">{report.stats}</span>
                <button className="px-5 py-2 bg-accent/50 hover:bg-accent rounded-xl transition-all font-bold text-xs border border-border active:scale-95">
                  Download
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm">
        <h3 className="text-lg font-semibold mb-6">Quick Statistics Overview</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {quickStats.map((stat, i) => (
            <div key={i} className="bg-accent/30 rounded-2xl p-5 border border-border group hover:border-primary/50 transition-colors">
              <p className="text-xs text-muted-foreground mb-2 font-bold uppercase tracking-widest">{stat.label}</p>
              <h2 className="text-2xl font-bold tracking-tight">{stat.value}</h2>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm">
        <h3 className="text-lg font-semibold mb-6">Top Performing Students</h3>
        <div className="space-y-3">
          {[
            { name: "Sarah Johnson", books: 24, hours: 156, rank: 1 },
            { name: "Michael Chen", books: 22, hours: 142, rank: 2 },
            { name: "Emma Williams", books: 20, hours: 138, rank: 3 },
            { name: "David Brown", books: 18, hours: 125, rank: 4 },
            { name: "Lisa Anderson", books: 16, hours: 118, rank: 5 },
          ].map((student) => (
            <div
              key={student.rank}
              className="flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-accent/30 rounded-2xl hover:bg-accent/50 transition-all border border-transparent hover:border-border gap-4 group"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-bold shadow-md shadow-primary/20 group-hover:scale-110 transition-transform">
                  #{student.rank}
                </div>
                <div>
                  <p className="font-bold">{student.name}</p>
                  <p className="text-xs text-muted-foreground font-medium">
                    {student.books} books read • {student.hours}h study time
                  </p>
                </div>
              </div>
              <button className="w-full sm:w-auto px-5 py-2.5 bg-card border border-border hover:bg-accent rounded-xl transition-all font-bold text-sm shadow-sm active:scale-95">
                View Details
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
