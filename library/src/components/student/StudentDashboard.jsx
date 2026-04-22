import {Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { Armchair, Clock, Sparkles, BookOpen, TrendingUp, Bell, ChevronRight } from "lucide-react";



function useCountdown(seconds) {
  const [t, setT] = useState(seconds);
  useEffect(() => {
    const i = setInterval(() => setT((v) => (v > 0 ? v - 1 : 0)), 1000);
    return () => clearInterval(i);
  }, []);
  const m = Math.floor(t / 60).toString().padStart(2, "0");
  const s = (t % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

const recommendations = [
  { id: 3, title: "Atomic Habits", author: "James Clear", color: "from-orange-400 to-rose-500", match: 96, imageUrl: "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=800" },
  { id: 4, title: "The Pragmatic Programmer", author: "Hunt & Thomas", color: "from-emerald-500 to-teal-600", match: 89, imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800" },
  { id: 6, title: "Sapiens", author: "Yuval N. Harari", color: "from-amber-500 to-orange-600", match: 87, imageUrl: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&q=80&w=800" },
  { id: 5, title: "Thinking Fast & Slow", author: "Daniel Kahneman", color: "from-blue-500 to-indigo-600", match: 82, imageUrl: "https://images.unsplash.com/photo-1553095066-5014bc7b7f2d?auto=format&fit=crop&q=80&w=800" },
];

function Dashboard() {
  const user = useSelector(state => state.auth.user);
  const mySeatId = useSelector(state => state.seats.mySeat);
  const myBooksCount = useSelector(state => state.books.myBooks.length);
  const notifs = useSelector(state => state.notifications.items);
  const timer = useCountdown(45 * 60 + 12);

  return (
    <div className="p-4 sm:p-6 md:p-8 mx-auto max-w-7xl space-y-6 animate-fade-in pb-8">
      {/* Hero */}
      <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-r from-blue-600 to-indigo-600 p-6 md:p-8 shadow-xl">
        <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
        <div className="absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-white/10 blur-2xl" />
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="text-primary-foreground">
            <p className="text-sm/6 opacity-80">Good evening,</p>
            <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{user?.name || "Student"} 👋</h1>
            <p className="mt-2 text-sm/6 opacity-90 max-w-md">
              You have a quiet 2-hour focus window. Your seat is ready and 4 new AI picks await.
            </p>
          </div>
          <Link
            to="/reading-room"
            className="inline-flex items-center gap-2 rounded-xl bg-white/15 px-4 py-2.5 text-sm font-semibold text-primary-foreground backdrop-blur hover:bg-white/25 transition-smooth"
          >
            Open Reading Room <ChevronRight className="h-4 w-4" />
          </Link>
        </div>
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
        {/* Seat card */}
        <div className="lg:col-span-1 rounded-3xl border border-border bg-card p-6 shadow-soft">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            <Armchair className="h-4 w-4" /> Assigned Seat
          </div>
          <div className="mt-4 flex items-end justify-between">
            <div>
              <p className="text-5xl font-bold tracking-tight">{mySeatId ? mySeatId : "None"}</p>
              <p className="mt-1 text-sm text-muted-foreground">{mySeatId ? "Quiet Zone · Floor 2" : "No seat assigned yet"}</p>
            </div>
            {mySeatId ? (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-green-500/15 px-3 py-1 text-xs font-medium text-green-600 dark:text-green-400">
                <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" /> Active
              </span>
            ) : (
               <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                 Inactive
               </span>
            )}
          </div>
          <div className="mt-6 rounded-2xl bg-secondary/60 p-4">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <span className="inline-flex items-center gap-1"><Clock className="h-3.5 w-3.5" /> Time remaining</span>
              <span>10-min vacate rule</span>
            </div>
            <p className="mt-2 font-mono text-3xl font-bold text-foreground tabular-nums">{timer}</p>
            <div className="mt-3 h-1.5 w-full rounded-full bg-muted overflow-hidden">
              <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-blue-600 to-indigo-600" />
            </div>
          </div>
        </div>

        {/* Activity */}
        <div className="lg:col-span-2 rounded-3xl border border-border bg-card p-6 shadow-soft">
          <div className="flex items-center justify-between">
            <h2 className="font-semibold">Today's Activity</h2>
            <span className="inline-flex items-center gap-1 text-xs text-green-600 dark:text-green-400"><TrendingUp className="h-3.5 w-3.5" /> on track</span>
          </div>
          <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-3">
              <div className="rounded-2xl bg-secondary/50 p-4 transition-smooth hover:bg-secondary">
                <p className="text-xs text-muted-foreground">Hours today</p>
                <p className="mt-1 text-2xl font-bold tracking-tight">3h 24m</p>
              </div>
              <div className="rounded-2xl bg-secondary/50 p-4 transition-smooth hover:bg-secondary">
                <p className="text-xs text-muted-foreground">Pages read</p>
                <p className="mt-1 text-2xl font-bold tracking-tight">142</p>
              </div>
              <div className="rounded-2xl bg-secondary/50 p-4 transition-smooth hover:bg-secondary">
                <p className="text-xs text-muted-foreground">Books active</p>
                <p className="mt-1 text-2xl font-bold tracking-tight">{myBooksCount}</p>
              </div>
              <div className="rounded-2xl bg-secondary/50 p-4 transition-smooth hover:bg-secondary">
                <p className="text-xs text-muted-foreground">Focus score</p>
                <p className="mt-1 text-2xl font-bold tracking-tight">87</p>
              </div>
          </div>
          {/* mini sparkline */}
          <div className="mt-5 flex h-24 items-end gap-1.5">
            {[30, 55, 40, 70, 45, 80, 60, 90, 75, 95, 85, 100].map((h, i) => (
              <div key={i} className="flex-1 rounded-t-md bg-gradient-to-t from-blue-600 to-indigo-600 opacity-80 hover:opacity-100 transition-all" style={{ height: `${h}%` }} />
            ))}
          </div>
        </div>
      </div>

      {/* AI Recs + Notifications */}
      <div className="grid gap-6 grid-cols-1 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-3xl border border-border bg-card p-6 shadow-soft">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="font-semibold flex items-center gap-2"><Sparkles className="h-4 w-4 text-primary" /> AI Picks for you</h2>
              <p className="text-xs text-muted-foreground mt-0.5">Curated from your reading patterns</p>
            </div>
            <Link to="/books" className="text-xs font-medium text-primary hover:underline">See all</Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {recommendations.map((b) => (
              <Link to={`/books/${b.id}`} key={b.title} className="group relative overflow-hidden rounded-2xl border border-border bg-card transition-all duration-300 hover:shadow-2xl hover:shadow-primary/20 hover:-translate-y-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-muted">
                  {b.imageUrl ? (
                    <img 
                      src={b.imageUrl} 
                      alt={b.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                  ) : (
                    <div className={`w-full h-full bg-gradient-to-br ${b.color} flex flex-col items-center justify-center p-3`}>
                      <BookOpen className="h-8 w-8 text-white/50 mb-2" />
                    </div>
                  )}
                  {/* Overlay Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  {/* Text Overlay */}
                  <div className="absolute bottom-0 left-0 p-4 w-full translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <p className="text-white text-md font-bold leading-tight line-clamp-2 shadow-sm">{b.title}</p>
                    <p className="text-white/80 text-xs mt-1 line-clamp-1">{b.author}</p>
                  </div>
                  
                  {/* Match Badge */}
                  <div className="absolute top-2 right-2">
                    <span className="backdrop-blur-md bg-black/50 text-white border border-white/20 px-2 py-1 rounded-full text-[10px] font-bold flex items-center gap-1 shadow-lg">
                      <Sparkles className="w-3 h-3 text-yellow-400" /> {b.match}% Match
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        <div className="rounded-3xl border border-border bg-card p-6 shadow-soft">
          <div className="flex items-center gap-2 mb-4">
            <Bell className="h-4 w-4 text-primary" />
            <h2 className="font-semibold">Notifications</h2>
          </div>
          <ul className="space-y-3">
            {notifs.slice(0,3).map((n) => (
              <li key={n.id} className="flex items-start gap-3 rounded-2xl bg-secondary/50 p-3 transition-smooth hover:bg-secondary">
                <span className={`mt-1 h-2 w-2 shrink-0 rounded-full ${n.type === "warn" ? "bg-yellow-500" : "bg-primary"}`} />
                <p className="text-sm leading-snug">{n.text}</p>
              </li>
            ))}
          </ul>
          {notifs.length === 0 && <p className="text-sm text-muted-foreground">No new notifications</p>}
          <Link to="/notifications" className="mt-4 block text-center text-xs font-medium text-primary hover:underline">
            View all alerts
          </Link>
        </div>
      </div>
    </div>
  );
}
export default Dashboard
