import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { TrendingUp, Users, BookOpen, Clock } from "lucide-react";

export default function Analytics() {
  const usageData = [
    { hour: "8 AM", students: 45 },
    { hour: "10 AM", students: 78 },
    { hour: "12 PM", students: 95 },
    { hour: "2 PM", students: 120 },
    { hour: "4 PM", students: 110 },
    { hour: "6 PM", students: 85 },
    { hour: "8 PM", students: 62 },
  ];

  const weeklyData = [
    { day: "Mon", books: 145, seats: 89 },
    { day: "Tue", books: 162, seats: 95 },
    { day: "Wed", books: 178, seats: 102 },
    { day: "Thu", books: 156, seats: 87 },
    { day: "Fri", books: 134, seats: 76 },
    { day: "Sat", books: 98, seats: 54 },
    { day: "Sun", books: 76, seats: 43 },
  ];

  const heatmapData = [
    { zone: "Zone A", morning: 85, afternoon: 95, evening: 75 },
    { zone: "Zone B", morning: 70, afternoon: 88, evening: 65 },
    { zone: "Zone C", morning: 92, afternoon: 78, evening: 82 },
    { zone: "Zone D", morning: 65, afternoon: 70, evening: 55 },
  ];

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold">Analytics Dashboard</h1>
        <p className="text-muted-foreground mt-1 text-sm md:text-base">Library usage insights and statistics</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-xl">
              <Users className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-muted-foreground text-sm font-medium">Active Students</p>
              <h2 className="text-2xl font-bold">342</h2>
            </div>
          </div>
          <div className="flex items-center gap-1 mt-3 text-xs font-bold text-green-600 dark:text-green-400">
            <TrendingUp className="w-4 h-4" />
            <span>+12% from last week</span>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="bg-purple-100 dark:bg-purple-900/30 p-3 rounded-xl">
              <BookOpen className="w-6 h-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-muted-foreground text-sm font-medium">Books Borrowed</p>
              <h2 className="text-2xl font-bold">1,247</h2>
            </div>
          </div>
          <div className="flex items-center gap-1 mt-3 text-xs font-bold text-green-600 dark:text-green-400">
            <TrendingUp className="w-4 h-4" />
            <span>+8% from last week</span>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="bg-green-100 dark:bg-green-900/30 p-3 rounded-xl">
              <Clock className="w-6 h-6 text-green-600 dark:text-green-400" />
            </div>
            <div>
              <p className="text-muted-foreground text-sm font-medium">Avg. Study Time</p>
              <h2 className="text-2xl font-bold">3.5h</h2>
            </div>
          </div>
          <div className="flex items-center gap-1 mt-3 text-xs font-bold text-green-600 dark:text-green-400">
            <TrendingUp className="w-4 h-4" />
            <span>+5% from last week</span>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-5 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="bg-orange-100 dark:bg-orange-900/30 p-3 rounded-xl">
              <Users className="w-6 h-6 text-orange-600 dark:text-orange-400" />
            </div>
            <div>
              <p className="text-muted-foreground text-sm font-medium">Seat Occupancy</p>
              <h2 className="text-2xl font-bold">78%</h2>
            </div>
          </div>
          <div className="flex items-center gap-1 mt-3 text-xs font-bold text-muted-foreground">
            <Clock className="w-3.5 h-3.5" />
            <span>Peak at 2 PM</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-6">Peak Hours Today</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={usageData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="hour" stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  cursor={{fill: 'var(--color-accent)', opacity: 0.4}}
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "12px",
                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)"
                  }}
                />
                <Bar dataKey="students" fill="var(--color-primary)" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
          <h3 className="text-lg font-semibold mb-6">Weekly Activity Trend</h3>
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weeklyData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--color-border)" vertical={false} />
                <XAxis dataKey="day" stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="var(--color-muted-foreground)" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "var(--color-card)",
                    border: "1px solid var(--color-border)",
                    borderRadius: "12px",
                    boxShadow: "0 10px 15px -3px rgba(0, 0, 0, 0.1)"
                  }}
                />
                <Line type="monotone" dataKey="books" stroke="var(--color-primary)" strokeWidth={3} dot={{r: 4, fill: 'var(--color-primary)'}} activeDot={{r: 6, strokeWidth: 0}} />
                <Line type="monotone" dataKey="seats" stroke="#10b981" strokeWidth={3} dot={{r: 4, fill: '#10b981'}} activeDot={{r: 6, strokeWidth: 0}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-card border border-border rounded-2xl p-6 shadow-sm overflow-hidden">
        <h3 className="text-lg font-semibold mb-6">Library Usage Heatmap</h3>
        <div className="overflow-x-auto -mx-6 px-6">
          <table className="w-full min-w-[600px]">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-4 px-4 font-semibold">Zone</th>
                <th className="text-center py-4 px-4 font-semibold">Morning (8-12)</th>
                <th className="text-center py-4 px-4 font-semibold">Afternoon (12-5)</th>
                <th className="text-center py-4 px-4 font-semibold">Evening (5-9)</th>
              </tr>
            </thead>
            <tbody>
              {heatmapData.map((row, index) => (
                <tr key={index} className="border-b border-border last:border-0 hover:bg-accent/20 transition-colors">
                  <td className="py-4 px-4 font-bold">{row.zone}</td>
                  <td className="py-4 px-4">
                    <div
                      className="h-12 rounded-xl flex items-center justify-center font-bold text-sm shadow-inner"
                      style={{
                        backgroundColor: `rgba(var(--primary-rgb), ${row.morning / 100})`,
                        color: row.morning > 50 ? 'white' : 'inherit'
                      }}
                    >
                      {row.morning}%
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div
                      className="h-12 rounded-xl flex items-center justify-center font-bold text-sm shadow-inner"
                      style={{
                        backgroundColor: `rgba(var(--primary-rgb), ${row.afternoon / 100})`,
                        color: row.afternoon > 50 ? 'white' : 'inherit'
                      }}
                    >
                      {row.afternoon}%
                    </div>
                  </td>
                  <td className="py-4 px-4">
                    <div
                      className="h-12 rounded-xl flex items-center justify-center font-bold text-sm shadow-inner"
                      style={{
                        backgroundColor: `rgba(var(--primary-rgb), ${row.evening / 100})`,
                        color: row.evening > 50 ? 'white' : 'inherit'
                      }}
                    >
                      {row.evening}%
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-6">
        <h3 className="mb-4">Top Students This Month</h3>
        <div className="space-y-3">
          {[
            { name: "Sarah Johnson", hours: 156, books: 12, rank: 1 },
            { name: "Michael Chen", hours: 142, books: 10, rank: 2 },
            { name: "Emma Williams", hours: 138, books: 11, rank: 3 },
            { name: "David Brown", hours: 125, books: 9, rank: 4 },
            { name: "Lisa Anderson", hours: 118, books: 8, rank: 5 },
          ].map((student) => (
            <div
              key={student.rank}
              className="flex items-center justify-between p-4 bg-accent rounded-lg hover:bg-accent/80 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center">
                  #{student.rank}
                </div>
                <div>
                  <h4>{student.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {student.hours}h study time • {student.books} books borrowed
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
