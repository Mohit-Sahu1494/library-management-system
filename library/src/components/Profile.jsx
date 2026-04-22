import { User, Mail, Phone, Calendar, BookOpen, Clock, Award } from "lucide-react";

export default function Profile() {
  const readingHistory = [
    { title: "Clean Code", author: "Robert C. Martin", date: "April 15, 2026", status: "Returned" },
    { title: "Atomic Habits", author: "James Clear", date: "April 10, 2026", status: "Returned" },
    { title: "The Pragmatic Programmer", author: "Andrew Hunt", date: "April 5, 2026", status: "Returned" },
    { title: "Design Patterns", author: "Gang of Four", date: "March 28, 2026", status: "Returned" },
  ];

  const stats = [
    { label: "Books Borrowed", value: "48", icon: BookOpen, color: "blue" },
    { label: "Total Study Hours", value: "156h", icon: Clock, color: "purple" },
    { label: "Current Streak", value: "7 days", icon: Award, color: "green" },
  ];

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Profile</h1>
        <p className="text-muted-foreground mt-1 text-sm md:text-base">Manage your account and view your reading activity</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-card border border-border rounded-2xl p-6 md:p-8 space-y-6 shadow-sm">
            <div className="flex flex-col items-center text-center">
              <div className="w-24 h-24 bg-gradient-to-br from-primary to-blue-600 rounded-full flex items-center justify-center text-white mb-4 shadow-lg shadow-primary/20">
                <User className="w-12 h-12" />
              </div>
              <h2 className="text-xl font-bold">Alex Johnson</h2>
              <p className="text-muted-foreground text-sm font-medium">Student ID: STU2026001</p>
              <span className="mt-3 px-3 py-1 bg-green-500/10 text-green-600 dark:text-green-400 rounded-full text-xs font-bold border border-green-500/20">
                Active Member
              </span>
            </div>

            <div className="border-t border-border pt-6 space-y-5">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-accent/50 rounded-lg"><Mail className="w-5 h-5 text-primary" /></div>
                <div>
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Email</p>
                  <p className="text-sm font-medium break-all">alex.johnson@university.edu</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-2 bg-accent/50 rounded-lg"><Phone className="w-5 h-5 text-primary" /></div>
                <div>
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Phone</p>
                  <p className="text-sm font-medium">+1 (555) 123-4567</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-2 bg-accent/50 rounded-lg"><Calendar className="w-5 h-5 text-primary" /></div>
                <div>
                  <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Member Since</p>
                  <p className="text-sm font-medium">January 2025</p>
                </div>
              </div>
            </div>

            <button className="w-full py-3.5 bg-primary text-primary-foreground rounded-xl font-semibold hover:opacity-90 shadow-md shadow-primary/20 transition-all active:scale-95">
              Edit Profile
            </button>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              const colorClasses = {
                blue: "bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 border-blue-200 dark:border-blue-800",
                purple: "bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 border-purple-200 dark:border-purple-800",
                green: "bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 border-green-200 dark:border-green-800",
              }[stat.color];

              return (
                <div key={index} className="bg-card border border-border rounded-2xl p-5 shadow-sm">
                  <div className={`inline-flex p-3 rounded-xl mb-4 border ${colorClasses}`}>
                    <Icon className="w-6 h-6" />
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight">{stat.value}</h2>
                  <p className="text-muted-foreground mt-1 text-sm font-medium">{stat.label}</p>
                </div>
              );
            })}
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-6">Reading Insights</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="bg-accent/30 rounded-xl p-4 border border-border">
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Favorite Category</p>
                <h3 className="mt-1 font-bold">Programming</h3>
                <p className="text-xs text-muted-foreground mt-1 font-medium">32 books read</p>
              </div>
              <div className="bg-accent/30 rounded-xl p-4 border border-border">
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Average Reading Time</p>
                <h3 className="mt-1 font-bold">3.5 hours/day</h3>
                <p className="text-xs text-muted-foreground mt-1 font-medium text-green-600">Above average</p>
              </div>
              <div className="bg-accent/30 rounded-xl p-4 border border-border">
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Most Visited Zone</p>
                <h3 className="mt-1 font-bold">Zone A, Floor 2</h3>
                <p className="text-xs text-muted-foreground mt-1 font-medium">45 visits recorded</p>
              </div>
              <div className="bg-accent/30 rounded-xl p-4 border border-border">
                <p className="text-xs text-muted-foreground font-bold uppercase tracking-wider">Best Study Time</p>
                <h3 className="mt-1 font-bold">2-5 PM</h3>
                <p className="text-xs text-muted-foreground mt-1 font-medium text-primary">Peak productivity</p>
              </div>
            </div>
          </div>

          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold mb-6">Reading History</h3>
            <div className="space-y-3">
              {readingHistory.map((book, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-accent/30 rounded-xl hover:bg-accent/50 transition-colors border border-transparent hover:border-border group"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-gradient-to-br from-blue-100 to-purple-100 dark:from-blue-900/40 dark:to-purple-900/40 rounded-xl w-12 h-16 flex items-center justify-center flex-shrink-0 shadow-inner group-hover:scale-110 transition-transform">
                      <BookOpen className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm md:text-base">{book.title}</h4>
                      <p className="text-xs text-muted-foreground font-medium">{book.author}</p>
                    </div>
                  </div>
                  <div className="text-right hidden sm:block">
                    <p className="text-xs font-bold">{book.date}</p>
                    <span className="text-xs font-bold text-green-600 dark:text-green-400 uppercase tracking-widest">{book.status}</span>
                  </div>
                </div>
              ))}
            </div>
            <button className="w-full mt-6 py-3 border-2 border-dashed border-border rounded-xl hover:bg-accent/50 hover:border-primary/50 transition-all font-semibold text-sm">
              View Full History
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
