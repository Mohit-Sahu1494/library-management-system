import { Book, Sun, Moon, Search, Bell, User, Menu } from "lucide-react";
import { useSelector } from "react-redux";

export default function Navbar({ isDarkMode, onToggleTheme, authPage, setAuthPage, isLoggedIn, onMenuToggle }) {
  const notificationsCount = useSelector(state => state.notifications?.items?.filter(n => n.unread !== false).length || 0);
  const user = useSelector(state => state.auth?.user);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {isLoggedIn && (
            <button onClick={onMenuToggle} className="md:hidden p-2 -ml-2 rounded-xl hover:bg-accent/50 text-foreground transition-colors mr-1">
              <Menu className="w-6 h-6" />
            </button>
          )}
          <Book className="w-8 h-8 text-primary" />
          <span className="hidden sm:inline-block text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-blue-600 tracking-tight">LibraryHub</span>
        </div>
        {isLoggedIn && (
          <div className="flex-1 max-w-xl mx-8 hidden md:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Search books, authors, or subjects..." 
                className="w-full bg-accent/50 border border-border focus:bg-background focus:ring-2 focus:ring-primary rounded-full pl-10 pr-4 py-2 text-sm transition-all outline-none"
              />
            </div>
          </div>
        )}

        <div className="flex items-center gap-3 border-l border-border pl-4 ml-auto">
          {!isLoggedIn ? (
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setAuthPage?.("login")} 
                className={`text-sm font-medium transition-colors hover:text-primary ${authPage === "login" ? "text-primary" : "text-muted-foreground"}`}
              >
                Login
              </button>
              <button 
                onClick={() => setAuthPage?.("signup")} 
                className={`text-sm font-medium transition-colors hover:text-primary ${authPage === "signup" ? "text-primary" : "text-muted-foreground"}`}
              >
                Sign Up
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-4">
              <button className="relative p-2 rounded-full hover:bg-accent transition-colors">
                <Bell className="w-5 h-5 text-muted-foreground" />
                {notificationsCount > 0 && (
                  <span className="absolute top-1 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>
                )}
              </button>
              
              <div className="flex items-center gap-2 pl-2">
                <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary border border-primary/20">
                  <User className="w-4 h-4" />
                </div>
                <div className="hidden sm:block text-left">
                  <p className="text-sm font-semibold leading-tight">{user?.name || "Student"}</p>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-wider">{user?.role || "Member"}</p>
                </div>
              </div>
            </div>
          )}
          <div className="w-px h-5 bg-border mx-1"></div>
          <button
            onClick={onToggleTheme}
            className="p-2 rounded-full hover:bg-accent transition-colors"
            aria-label="Toggle Theme"
          >
            {isDarkMode ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5 text-slate-700" />}
          </button>
        </div>
      </div>
    </nav>
  );
}
