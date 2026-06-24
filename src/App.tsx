import { useState, useEffect } from "react";
import { ThemeProvider, useTheme } from "./components/ThemeContext";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Portfolio from "./components/Portfolio";
import AIProjectBuilder from "./components/AIProjectBuilder";
import VasterAIStudio from "./components/VasterAIStudio";
import CustomerDashboard from "./components/CustomerDashboard";
import AdminDashboard from "./components/AdminDashboard";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import AIAssistant from "./components/AIAssistant";
import { ProjectOrder, UPISettings } from "./types";
import { mockDatabase } from "./lib/mockDatabase";
import { Sparkles, Terminal, Mail, CheckCircle, ShieldAlert } from "lucide-react";

function AppContent() {
  const [activeTab, setActiveTab] = useState("home");
  const [currentRole, setRole] = useState<"visitor" | "customer" | "admin" >("visitor");
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  // Auth states
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authEmailInput, setAuthEmailInput] = useState("");
  const [authOtpInput, setAuthOtpInput] = useState("");
  const [authStep, setAuthStep] = useState<"email" | "otp">("email");
  const [otpSent, setOtpSent] = useState(false);

  // Shared database sync states
  const [orders, setOrders] = useState<ProjectOrder[]>([]);
  const [upiSettings, setUpiSettings] = useState<UPISettings>({
    upiId: "warrior@ybl",
    phoneNumber: "+91 98765 43210",
    bankAccountName: "Warrior Developers Private Limited",
    bankAccountNumber: "920010112233445",
    bankIFSC: "UTIB0001234",
    qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=warrior@ybl%26pn=Warrior%20Developers"
  });

  // Pull initial orders & upi settings from local storage
  useEffect(() => {
    // Seed default order if empty
    const savedOrders = mockDatabase.getOrders();
    if (savedOrders.length === 0) {
      const defaultOrder: ProjectOrder = {
        id: "WD-7071",
        title: "E-Commerce Mobile Marketplace",
        description: "A tailored mobile application with Stripe catalog checkout and dynamic push notifications.",
        projectType: "Web + App Combo",
        tier: "Standard",
        options: {
          pages: 8,
          authRequired: true,
          adminDashboard: true,
          databaseRequired: true,
          paymentGateway: true,
          aiFeatures: false,
          notifications: true,
          chatSystem: false,
          multiLanguage: false,
          darkMode: true,
          apiIntegrations: true,
          hostingMaintenance: true,
        },
        estimate: {
          cost: 256000,
          timeline: "4-5 weeks",
          complexity: "Medium",
          recommendedPackage: "Standard",
          breakdown: [
            { item: "Cross-platform Flutter Core App Layout", price: 144000 },
            { item: "Multi-tenant PostgreSQL database scheme", price: 48000 },
            { item: "Stripe & Razorpay payment bindings", price: 32000 },
            { item: "Dynamic SMS push notifications integration", price: 32000 }
          ]
        },
        status: "Awaiting Advance",
        customer: {
          name: "Siddhesh",
          email: "muhilsiddhesh.in@gmail.com",
          phone: "+91 98765 43210"
        },
        invoices: [
          {
            id: "INV-912",
            amount: 76800, // 30% of 256000
            status: "Draft",
            description: "30% Development Mobilization advance deposit",
            dueDate: new Date(Date.now() + 7 * 24 * 3600 * 1000).toISOString().split("T")[0],
            issuedDate: new Date().toISOString().split("T")[0]
          }
        ],
        chat: [
          {
            id: "system-welcome",
            sender: "ai",
            text: "Hello Siddhesh! Your E-Commerce project specifications are securely staged. Scan the UPI QR inside Invoices to initiate mobile compiles.",
            timestamp: new Date().toISOString()
          }
        ],
        createdAt: new Date().toISOString()
      };
      mockDatabase.saveOrders([defaultOrder]);
      setOrders([defaultOrder]);
    } else {
      setOrders(savedOrders);
    }

    // Retrieve UPI settings
    const savedUpi = localStorage.getItem("war-upi-settings");
    if (savedUpi) {
      setUpiSettings(JSON.parse(savedUpi));
    }
  }, []);

  // Synchronous update handler
  const handleUpdateOrder = (updated: ProjectOrder) => {
    const freshOrders = orders.map(o => o.id === updated.id ? updated : o);
    setOrders(freshOrders);
    mockDatabase.saveOrders(freshOrders);

    // Save activity audit log
    mockDatabase.addLog(
      currentRole === "admin" ? "Admin Operator" : updated.customer.name,
      `Updated order ${updated.id} state parameter to status: "${updated.status}"`
    );
  };

  const handleOrderBooked = (newOrder: ProjectOrder) => {
    const updated = [newOrder, ...orders];
    setOrders(updated);
    mockDatabase.saveOrders(updated);
    mockDatabase.addLog(newOrder.customer.name, `Triggered active project booking ${newOrder.id}`);
    
    // Auto shift view to Customer dashboard tab to track milestone progress!
    setRole("customer");
    setActiveTab("dashboard");
  };

  const handleUpdateUpiSettings = (settings: UPISettings) => {
    setUpiSettings(settings);
    localStorage.setItem("war-upi-settings", JSON.stringify(settings));
    mockDatabase.addLog("Admin Operator", "Modified dynamic merchant UPI scanner parameters");
  };

  // Auth actions
  const handleRequestOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmailInput) return;
    setOtpSent(true);
    setAuthStep("otp");
    mockDatabase.addLog("Auth Guard", `Generated OTP simulation request token for user email: ${authEmailInput}`);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authOtpInput) return;
    
    // OTP verification success
    setIsLoggedIn(true);
    setUserEmail(authEmailInput);
    setShowAuthModal(false);
    setAuthStep("email");
    setOtpSent(false);

    // Automatically assign appropriate view context based on credentials
    if (authEmailInput.toLowerCase() === "admin@war.dev" || authEmailInput.toLowerCase().includes("admin")) {
      setRole("admin");
      setActiveTab("admin-dashboard");
    } else {
      setRole("customer");
      setActiveTab("dashboard");
    }

    mockDatabase.addLog("Auth Guard", `Successfully authenticated user session token for: ${authEmailInput}`);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserEmail("");
    setRole("visitor");
    setActiveTab("home");
    mockDatabase.addLog("Auth Guard", "Session tokens cleared successfully (Sign Out)");
  };

  // Safe navigation scroll
  const handleFooterNavigation = (section: any) => {
    if (section === "hero") {
      setActiveTab("home");
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (section === "services" || section === "portfolio" || section === "faq" || section === "contact") {
      setActiveTab("home");
      setTimeout(() => {
        const el = document.getElementById(`${section}-section`);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 100);
    } else if (section === "builder") {
      setActiveTab("builder");
    } else if (section === "dashboard") {
      setRole("customer");
      setActiveTab("dashboard");
    } else if (section === "admin") {
      setRole("admin");
      setActiveTab("admin-dashboard");
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 transition-colors duration-300 flex flex-col justify-between selection:bg-blue-500/20 selection:text-blue-500">
      
      {/* Dynamic top bar alert */}
      <div className="bg-blue-600 text-white py-2 text-center text-[10px] font-mono tracking-widest font-bold uppercase z-50 flex items-center justify-center gap-1.5 px-4">
        <Sparkles size={11} className="animate-spin" />
        VASTER ENGINE: Compile custom specifications into live serverless containers & GitHub repositories instantly!
      </div>

      <Navbar
        currentRole={currentRole}
        setRole={(role) => {
          setRole(role);
          if (role === "admin") {
            setActiveTab("admin-dashboard");
          } else if (role === "customer") {
            setActiveTab("dashboard");
          } else {
            setActiveTab("home");
          }
        }}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isLoggedIn={isLoggedIn}
        userEmail={userEmail}
        onLoginClick={() => {
          setAuthEmailInput("");
          setAuthOtpInput("");
          setAuthStep("email");
          setOtpSent(false);
          setShowAuthModal(true);
        }}
        onLogout={handleLogout}
      />

      <main className="flex-grow">
        {/* Visitor Home Section */}
        {activeTab === "home" && (
          <div className="animate-fade-in">
            <Hero
              onStartBuilder={() => setActiveTab("vaster")}
              onExplorePortfolio={() => {
                const el = document.getElementById("portfolio-section");
                if (el) el.scrollIntoView({ behavior: "smooth" });
              }}
            />
            
            <Services
              onSelectService={(serviceType) => {
                setSelectedService(serviceType);
                setActiveTab("vaster");
              }}
            />

            <Portfolio />

            {/* Testimonials */}
            <Testimonials />

            {/* FAQ */}
            <FAQ />

            {/* Contact */}
            <Contact />
          </div>
        )}

        {/* Dedicated Services Tab */}
        {activeTab === "services" && (
          <Services
            onSelectService={(serviceType) => {
              setSelectedService(serviceType);
              setActiveTab("vaster");
            }}
          />
        )}

        {/* Dedicated Portfolio Tab */}
        {activeTab === "portfolio" && <Portfolio />}

        {/* Dedicated FAQ Tab */}
        {activeTab === "faq" && <FAQ />}

        {/* Dedicated Contact Tab */}
        {activeTab === "contact" && <Contact />}

        {/* Pricing reference section */}
        {activeTab === "pricing" && (
          <div className="py-20 animate-fade-in">
            <Services
              onSelectService={(serviceType) => {
                setSelectedService(serviceType);
                setActiveTab("vaster");
              }}
            />
          </div>
        )}

        {/* Vaster AI Model Studio Tab */}
        {activeTab === "vaster" && (
          <div className="animate-fade-in">
            <VasterAIStudio />
          </div>
        )}

        {/* Interactive AI builder Tab */}
        {activeTab === "builder" && (
          <div className="animate-fade-in">
            <AIProjectBuilder
              onOrderBooked={handleOrderBooked}
              isLoggedIn={isLoggedIn}
              onLoginRequest={() => {
                setAuthEmailInput("");
                setAuthOtpInput("");
                setAuthStep("email");
                setOtpSent(false);
                setShowAuthModal(true);
              }}
              selectedServiceType={selectedService}
              isAdmin={currentRole === "admin"}
            />
          </div>
        )}

        {/* Customer Portal Tab */}
        {activeTab === "dashboard" && (
          <div className="animate-fade-in">
            <CustomerDashboard
              orders={orders}
              onUpdateOrder={handleUpdateOrder}
              upiSettings={upiSettings}
            />
          </div>
        )}

        {/* Admin Console Tab */}
        {activeTab === "admin-dashboard" && (
          <div className="animate-fade-in">
            <AdminDashboard
              orders={orders}
              onUpdateOrder={handleUpdateOrder}
              upiSettings={upiSettings}
              onUpdateUpiSettings={handleUpdateUpiSettings}
            />
          </div>
        )}
      </main>

      <Footer onNavigate={handleFooterNavigation} />

      {/* Persistent Floating AI chatbot assistant */}
      <AIAssistant />

      {/* Sign In & Sign Up Auth Modal (Simulating fully operational OTP generation) */}
      {showAuthModal && (
        <div className="fixed inset-0 z-50 bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="relative w-full max-w-md rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-6 sm:p-8 shadow-2xl">
            {/* Close btn */}
            <button
              onClick={() => setShowAuthModal(false)}
              className="absolute top-6 right-6 text-neutral-400 hover:text-black dark:hover:text-white"
            >
              ✕
            </button>

            <div className="flex items-center gap-2 text-blue-500 font-mono text-xs uppercase mb-2">
              <Terminal size={14} />
              Secure Identity Verification
            </div>

            <h3 className="text-2xl font-sans font-extrabold text-neutral-950 dark:text-white leading-tight">
              Sign In to War.Dev
            </h3>
            <p className="text-xs text-neutral-500 mt-1 leading-normal">
              Type your professional inbox email. We compile an instant OTP simulator for zero-friction access. Enter <strong>admin@war.dev</strong> to unlock control center privileges immediately.
            </p>

            <hr className="my-5 border-neutral-100 dark:border-neutral-900" />

            {authStep === "email" ? (
              <form onSubmit={handleRequestOtp} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. admin@war.dev or client@gmail.com"
                    value={authEmailInput}
                    onChange={(e) => setAuthEmailInput(e.target.value)}
                    className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-xs rounded-lg text-neutral-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500 font-sans"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-medium rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Mail size={12} />
                  Simulate OTP Dispatch
                </button>
              </form>
            ) : (
              <form onSubmit={handleVerifyOtp} className="space-y-4">
                <div className="p-3 bg-blue-500/10 border border-blue-500/20 text-blue-500 rounded-xl text-[10px] font-mono leading-relaxed">
                  <strong>Simulated OTP Sent:</strong> We've dispatched token payload to: <span className="underline">{authEmailInput}</span>. <br />
                  For simulator purposes, you can enter any 6-digit number (e.g. <strong>123456</strong>) to verify instantly!
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Enter Verification Code</label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    placeholder="e.g. 123456"
                    value={authOtpInput}
                    onChange={(e) => setAuthOtpInput(e.target.value)}
                    className="w-full text-center px-4 py-2 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-sm font-mono tracking-widest rounded-lg text-neutral-900 dark:text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                </div>

                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={() => setAuthStep("email")}
                    className="flex-1 py-2 text-xs border border-neutral-200 dark:border-neutral-800 rounded-lg text-neutral-600"
                  >
                    ← Change Email
                  </button>
                  <button
                    type="submit"
                    className="flex-1 py-2 bg-blue-600 text-white rounded-lg text-xs font-mono font-semibold"
                  >
                    Confirm & Unlock
                  </button>
                </div>
              </form>
            )}

            {/* Quick credentials hints */}
            <div className="mt-6 pt-4 border-t border-neutral-100 dark:border-neutral-900 flex items-start gap-2 text-[10px] text-neutral-400 leading-normal">
              <ShieldAlert size={14} className="text-amber-500 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-neutral-500 block uppercase">Sandbox credentials simulation:</span>
                • Log in as <strong className="text-blue-500">admin@war.dev</strong> to view analytics charts and process UPI deposits.<br />
                • Log in as <strong className="text-blue-500">muhilsiddhesh.in@gmail.com</strong> to view default client staged sprint metrics.
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
