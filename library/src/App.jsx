import { useState, useEffect } from "react";
import { useSelector, useDispatch } from 'react-redux';
import { logout as logoutAction } from './store/slices/authSlice';
import { useLocation, useNavigate } from "react-router-dom";
import Login from "./components/Login";
import Signup from "./components/Signup";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import StudentDashboard from "./components/student/StudentDashboard";
import StudentReadingRoom from "./components/student/StudentReadingRoom";
import StudentBooks from "./components/student/StudentBooks";
import StudentBookDetails from "./components/student/StudentBookDetails";
import StudentELibrary from "./components/student/StudentELibrary";
import GlobalToast from "./components/GlobalToast";
import Notifications from "./components/Notifications";
import Profile from "./components/Profile";
import AdminDashboard from "./components/admin/AdminDashboard";
import Analytics from "./components/Analytics";
import SeatManagement from "./components/admin/SeatManagement";
import BookManagement from "./components/admin/BookManagement";
import AdminReports from "./components/admin/AdminReports";
import AdminNotifications from "./components/admin/AdminNotifications";

export default function App() {
  const dispatch = useDispatch();
  const { isAuthenticated: isLoggedIn, role } = useSelector(state => state.auth);
  
  const [currentPage, setCurrentPage] = useState("dashboard");
  const [authPage, setAuthPage] = useState("login");
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const path = location.pathname.substring(1);
    if (path && path !== currentPage) {
      setCurrentPage(path);
    }
  }, [location.pathname]);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    setIsMobileMenuOpen(false); // Close sidebar automatically on mobile when a link is clicked
    navigate("/" + page);
  };

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleLogout = () => {
    dispatch(logoutAction());
    setCurrentPage("dashboard");
  };

  const renderStudentPage = () => {
    if (currentPage.startsWith("books/")) {
      return <StudentBookDetails />;
    }
    
    switch (currentPage) {
      case "dashboard":
        return <StudentDashboard />;
      case "reading-room":
        return <StudentReadingRoom />;
      case "books":
        return <StudentBooks />;
      case "e-library":
        return <StudentELibrary />;
      case "notifications":
        return <Notifications />;
      case "profile":
        return <Profile />;
      default:
        return <StudentDashboard />;
    }
  };

  const renderAdminPage = () => {
    switch (currentPage) {
      case "dashboard":
        return <AdminDashboard />;
      case "analytics":
        return <Analytics />;
      case "seat-management":
        return <SeatManagement />;
      case "book-management":
        return <BookManagement />;
      case "reports":
        return <AdminReports />;
      case "notifications":
        return <AdminNotifications />;
      default:
        return <AdminDashboard />;
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen flex flex-col bg-background text-foreground transition-colors duration-300">
        <Navbar 
          isDarkMode={isDarkMode} 
          onToggleTheme={toggleTheme} 
          authPage={authPage} 
          setAuthPage={setAuthPage} 
        />
        <div className="flex-1 overflow-y-auto">
          {authPage === "login" ? (
            <Login onNavigate={() => setAuthPage("signup")} />
          ) : (
            <Signup onNavigate={() => setAuthPage("login")} />
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen w-screen flex bg-background text-foreground overflow-hidden relative">
      <Sidebar
        currentPage={currentPage}
        onPageChange={handlePageChange}
        isDarkMode={isDarkMode}
        onToggleTheme={toggleTheme}
        role={role}
        onLogout={handleLogout}
        isMobileMenuOpen={isMobileMenuOpen}
        setIsMobileMenuOpen={setIsMobileMenuOpen}
      />
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <Navbar 
          isDarkMode={isDarkMode} 
          onToggleTheme={toggleTheme} 
          authPage={null} 
          setAuthPage={() => {}} 
          isLoggedIn={true}
          onMenuToggle={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        />
        <main className="flex-1 overflow-y-auto relative">
          {role === "student" ? renderStudentPage() : renderAdminPage()}
        </main>
        <GlobalToast />
      </div>
    </div>
  );
}