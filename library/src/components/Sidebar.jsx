import { Home, Book, Users, Bell, User, BarChart3, Sun, Moon, FileText, Settings, LogOut, Library, X } from "lucide-react";

export default function Sidebar({ currentPage, onPageChange, isDarkMode, onToggleTheme, role, onLogout, isMobileMenuOpen, setIsMobileMenuOpen }) {
  const studentNavItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "reading-room", label: "Reading Room", icon: Users },
    { id: "books", label: "Books", icon: Book },
    { id: "e-library", label: "E-Library", icon: Library },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "profile", label: "Profile", icon: User },
  ];

  const adminNavItems = [
    { id: "dashboard", label: "Dashboard", icon: Home },
    { id: "analytics", label: "Analytics", icon: BarChart3 },
    { id: "seat-management", label: "Seat Management", icon: Users },
    { id: "book-management", label: "Book Management", icon: Book },
    { id: "reports", label: "Reports", icon: FileText },
    { id: "notifications", label: "Notifications", icon: Bell },
  ];

  const navItems = role === "student" ? studentNavItems : adminNavItems;

  return (
    <>
      {/* Mobile drawer overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] md:hidden animate-in fade-in duration-300"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      <aside className={`fixed md:relative z-[70] top-0 left-0 w-[280px] md:w-64 h-screen bg-card border-r border-border flex flex-col shadow-2xl md:shadow-none transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}>
        <div className="px-6 py-5 border-b border-border flex items-center justify-between min-h-[64px]">
          <h1 className="flex items-center gap-2">
            <Book className="w-6 h-6 text-primary" />
            <span className="text-primary font-bold text-xl tracking-tight">LibraryHub</span>
          </h1>
          <button 
            onClick={() => setIsMobileMenuOpen(false)} 
            className="md:hidden p-2 -mr-2 text-muted-foreground hover:bg-accent/50 rounded-xl transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

      <nav className="flex-1 p-4 space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onPageChange(item.id)}
              className={`relative w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                currentPage === item.id
                  ? "bg-primary/10 text-primary font-semibold"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground hover:translate-x-1"
              }`}
            >
              {currentPage === item.id && (
                 <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1.5 h-8 bg-primary rounded-r-full shadow-[0_0_8px_rgba(var(--primary),0.6)]" />
              )}
              <Icon className={`w-5 h-5 ${currentPage === item.id ? 'stroke-[2.5px]' : ''}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border space-y-2">
        <button
          onClick={onToggleTheme}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl bg-accent/50 hover:bg-accent transition-all hover:translate-x-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary text-muted-foreground hover:text-foreground"
        >
          {isDarkMode ? <Sun className="w-5 h-5 text-yellow-500" /> : <Moon className="w-5 h-5" />}
          <span className="font-medium">{isDarkMode ? "Light Mode" : "Dark Mode"}</span>
        </button>
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all hover:translate-x-1 font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
        >
          <LogOut className="w-5 h-5" />
          <span>Logout</span>
        </button>
      </div>
    </aside>
    </>
  );
}
