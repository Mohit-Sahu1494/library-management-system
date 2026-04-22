import { Clock, BookOpen, TrendingUp, Bell } from "lucide-react";

export default function Dashboard() {
  return (
    <div className="p-8 space-y-6">
      <div>
        <h1>Welcome back, Alex!</h1>
        <p className="text-muted-foreground mt-1">Here's what's happening with your library activity today.</p>
      </div>

      <div className="bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl p-6 text-white">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-white/80">Your Assigned Seat</p>
            <h2 className="mt-1">Seat A-42</h2>
            <div className="flex items-center gap-2 mt-4">
              <Clock className="w-5 h-5" />
              <span className="text-xl">1:23:45 remaining</span>
            </div>
          </div>
          <div className="bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
            <p className="text-sm">Floor 2, Zone A</p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-xl p-5 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-lg">
              <BookOpen className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-muted-foreground">Books Borrowed</p>
              <h3>12</h3>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3">
            <div className="bg-purple-100 dark:bg-purple-900/30 p-3 rounded-lg">
              <Clock className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-muted-foreground">Study Hours</p>
              <h3>48h</h3>
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-5 hover:shadow-lg transition-shadow">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-lg">
              <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-muted-foreground">Weekly Streak</p>
              <h3>7 days</h3>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="mb-4">AI Book Recommendations</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {["Clean Code", "Design Patterns", "The Pragmatic Programmer"].map((book, index) => (
            <div
              key={index}
              className="bg-card border border-border rounded-xl p-4 hover:shadow-lg transition-all hover:-translate-y-1"
            >
              <div className="bg-gradient-to-br from-gray-200 to-gray-300 dark:from-gray-700 dark:to-gray-800 rounded-lg h-48 mb-3 flex items-center justify-center">
                <BookOpen className="w-12 h-12 text-gray-400" />
              </div>
              <h4>{book}</h4>
              <p className="text-sm text-muted-foreground mt-1">Based on your reading history</p>
              <button className="mt-3 w-full bg-primary text-primary-foreground py-2 rounded-lg hover:opacity-90 transition-opacity">
                Reserve Now
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-6">
        <div className="flex items-center gap-2 mb-4">
          <Bell className="w-5 h-5 text-primary" />
          <h3>Recent Activity</h3>
        </div>
        <div className="space-y-3">
          {[
            { text: "Book 'Atomic Habits' is now available", time: "2 minutes ago" },
            { text: "Seat reservation expires in 30 minutes", time: "15 minutes ago" },
            { text: "New book added to your wishlist", time: "1 hour ago" },
          ].map((activity, index) => (
            <div key={index} className="flex items-center justify-between py-2 border-b border-border last:border-0">
              <p>{activity.text}</p>
              <span className="text-sm text-muted-foreground">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
