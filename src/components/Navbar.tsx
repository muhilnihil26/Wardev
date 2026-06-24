import { useState } from "react";
import { useTheme } from "./ThemeContext";
import { Menu, X, Sun, Moon, Shield, User, Laptop, Sparkles, Terminal } from "lucide-react";

interface NavbarProps {
  currentRole: "visitor" | "customer" | "admin";
  setRole: (role: "visitor" | "customer" | "admin") => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLoginClick: () => void;
  isLoggedIn: boolean;
  onLogout: () => void;
  userEmail: string;
}

export default function Navbar({
  currentRole,
  setRole,
  activeTab,
  setActiveTab,
  onLoginClick,
  isLoggedIn,
  onLogout,
  userEmail,
}: NavbarProps) {
  const { theme, toggleTheme } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home" },
    { id: "services", label: "Services" },
    { id: "vaster", label: "Vaster AI Studio" },
    { id: "builder", label: "Specs Estimator" },
    { id: "portfolio", label: "Portfolio" },
    { id: "pricing", label: "Pricing" },
    { id: "faq", label: "FAQ" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 backdrop-blur-md bg-white/80 dark:bg-neutral-950/80 border-b border-gray-200 dark:border-neutral-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo with panther logo image */}
          <div className="flex items-center gap-2.5 cursor-pointer" onClick={() => { setActiveTab("home"); setMobileMenuOpen(false); }}>
            <div className="relative flex items-center justify-center w-9 h-9 rounded-xl border border-blue-500/20 bg-neutral-950 overflow-hidden shadow-sm">
              <img 
                src="/src/assets/images/panther_logo_1782310974949.jpg" 
                alt="Panther Logo" 
                className="w-full h-full object-cover" 
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col">
              <span className="font-sans font-black text-sm tracking-tight text-neutral-950 dark:text-white flex items-center gap-1 leading-none">
                War.Dev
              </span>
              <span className="text-[9px] font-mono text-blue-500 tracking-wider font-semibold">BY WARRIOR DEVS</span>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab(item.id);
                  if (currentRole === "admin") setRole("visitor");
                }}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all duration-200 ${
                  activeTab === item.id && currentRole !== "admin"
                    ? "text-blue-500 bg-neutral-100 dark:bg-neutral-900 font-semibold"
                    : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900/50"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Utility Buttons */}
          <div className="hidden md:flex items-center space-x-3">
            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-all duration-200"
              title="Toggle Theme"
              id="theme-toggle-btn"
            >
              {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Role / Context Switcher (Brilliant simulation feature) */}
            <div className="relative">
              <button
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono border border-blue-500/30 text-blue-500 hover:bg-blue-500/5 dark:hover:bg-blue-500/10 transition-all"
                title="Simulate Role"
                id="role-switcher-btn"
              >
                {currentRole === "admin" ? (
                  <Shield size={14} className="animate-pulse" />
                ) : currentRole === "customer" ? (
                  <User size={14} />
                ) : (
                  <Laptop size={14} />
                )}
                <span className="capitalize">{currentRole} View</span>
              </button>

              {roleDropdownOpen && (
                <div className="absolute right-0 mt-2 w-48 rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-1 shadow-xl ring-1 ring-black/5 z-50">
                  <div className="px-2 py-1.5 text-[10px] font-mono text-neutral-400 border-b border-neutral-100 dark:border-neutral-900">
                    SIMULATE USER ROLE
                  </div>
                  <button
                    onClick={() => {
                      setRole("visitor");
                      setActiveTab("home");
                      setRoleDropdownOpen(false);
                    }}
                    className={`flex items-center gap-2 w-full text-left px-3 py-2 rounded-lg text-xs font-mono transition-colors ${
                      currentRole === "visitor"
                        ? "text-blue-500 bg-neutral-100 dark:bg-neutral-900 font-bold"
                        : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-900"
                    }`}
                  >
                    <Laptop size={12} />
                    Visitor Mode
                  </button>
                  <button
                    onClick={() => {
                      setRole("customer");
                      setActiveTab("dashboard");
                      setRoleDropdownOpen(false);
                    }}
                    className={`flex items-center gap-2 w-full text-left px-3 py-2 rounded-lg text-xs font-mono transition-colors ${
                      currentRole === "customer"
                        ? "text-blue-500 bg-neutral-100 dark:bg-neutral-900 font-bold"
                        : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-900"
                    }`}
                  >
                    <User size={12} />
                    Customer Portal
                  </button>
                  <button
                    onClick={() => {
                      setRole("admin");
                      setActiveTab("admin-dashboard");
                      setRoleDropdownOpen(false);
                    }}
                    className={`flex items-center gap-2 w-full text-left px-3 py-2 rounded-lg text-xs font-mono transition-colors ${
                      currentRole === "admin"
                        ? "text-blue-500 bg-neutral-100 dark:bg-neutral-900 font-bold"
                        : "text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50 dark:hover:bg-neutral-900"
                    }`}
                  >
                    <Shield size={12} />
                    Admin Control
                  </button>
                </div>
              )}
            </div>

            {/* Authentic Authentication State */}
            {isLoggedIn ? (
              <div className="flex items-center gap-2">
                <div className="flex flex-col text-right">
                  <span className="text-xs font-mono font-medium text-neutral-900 dark:text-white truncate max-w-[120px]">
                    {userEmail}
                  </span>
                  <button
                    onClick={onLogout}
                    className="text-[10px] text-neutral-500 hover:text-blue-500 text-left cursor-pointer"
                    id="logout-btn"
                  >
                    Sign Out
                  </button>
                </div>
                <div className="w-8 h-8 rounded-full bg-blue-500/10 text-blue-500 border border-blue-500/20 flex items-center justify-center font-semibold text-xs uppercase font-mono">
                  {userEmail.substring(0, 2)}
                </div>
              </div>
            ) : (
              <button
                onClick={onLoginClick}
                className="px-4 py-1.5 rounded-lg text-xs font-medium border border-neutral-200 dark:border-neutral-800 text-neutral-950 dark:text-white hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-all cursor-pointer"
                id="login-trigger-btn"
              >
                Sign In
              </button>
            )}

            {/* Quick action build button */}
            <button
              onClick={() => {
                setActiveTab("builder");
                if (currentRole === "admin") setRole("visitor");
              }}
              className="flex items-center gap-1 px-3.5 py-1.5 rounded-lg text-xs font-medium text-white dark:text-black bg-blue-600 hover:bg-blue-500 dark:bg-white dark:hover:bg-neutral-200 shadow-sm transition-all"
              id="nav-build-btn"
            >
              <Sparkles size={12} />
              Build App
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={toggleTheme}
              className="p-1.5 rounded-lg border border-neutral-200 dark:border-neutral-800 text-neutral-600 dark:text-neutral-400"
            >
              {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
            </button>

            <button
              onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
              className="p-1.5 rounded-lg border border-blue-500/20 text-blue-500 text-xs font-mono"
            >
              Role
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-1.5 rounded-lg text-neutral-600 dark:text-neutral-400 hover:text-neutral-900 dark:hover:text-white"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Role selector portal */}
      {roleDropdownOpen && (
        <div className="md:hidden border-t border-neutral-100 dark:border-neutral-900 px-4 py-2 bg-neutral-50 dark:bg-neutral-900/50 flex justify-around">
          <button
            onClick={() => { setRole("visitor"); setActiveTab("home"); setRoleDropdownOpen(false); }}
            className={`text-xs font-mono px-2 py-1 rounded ${currentRole === "visitor" ? "bg-blue-500 text-white" : "text-neutral-500"}`}
          >
            Visitor
          </button>
          <button
            onClick={() => { setRole("customer"); setActiveTab("dashboard"); setRoleDropdownOpen(false); }}
            className={`text-xs font-mono px-2 py-1 rounded ${currentRole === "customer" ? "bg-blue-500 text-white" : "text-neutral-500"}`}
          >
            Customer
          </button>
          <button
            onClick={() => { setRole("admin"); setActiveTab("admin-dashboard"); setRoleDropdownOpen(false); }}
            className={`text-xs font-mono px-2 py-1 rounded ${currentRole === "admin" ? "bg-blue-500 text-white" : "text-neutral-500"}`}
          >
            Admin
          </button>
        </div>
      )}

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-950 px-4 pt-2 pb-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setMobileMenuOpen(false);
                if (currentRole === "admin") setRole("visitor");
              }}
              className={`block w-full text-left px-3 py-2 rounded-lg text-base font-medium ${
                activeTab === item.id && currentRole !== "admin"
                  ? "text-blue-500 bg-neutral-100 dark:bg-neutral-900"
                  : "text-neutral-600 dark:text-neutral-400 hover:text-neutral-900"
              }`}
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 border-t border-neutral-100 dark:border-neutral-900 flex flex-col gap-2">
            {isLoggedIn ? (
              <div className="flex items-center justify-between px-3">
                <span className="text-xs font-mono text-neutral-500">{userEmail}</span>
                <button onClick={onLogout} className="text-xs text-blue-500 font-medium">Sign Out</button>
              </div>
            ) : (
              <button
                onClick={() => { onLoginClick(); setMobileMenuOpen(false); }}
                className="w-full text-center py-2 rounded-lg border border-neutral-200 dark:border-neutral-800 text-sm font-medium"
              >
                Sign In
              </button>
            )}
            <button
              onClick={() => { setActiveTab("builder"); setMobileMenuOpen(false); }}
              className="w-full text-center py-2 rounded-lg bg-blue-600 text-white text-sm font-medium"
            >
              Build App
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
