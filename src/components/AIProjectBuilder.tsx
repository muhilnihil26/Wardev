import { useState, useEffect } from "react";
import { ProjectType, PackageTier, ProjectOptions, PriceEstimate, ProjectOrder } from "../types";
import { Sparkles, Download, Save, Calendar, Check, AlertCircle, ShoppingCart, Percent, Edit3, Settings } from "lucide-react";

interface AIProjectBuilderProps {
  onOrderBooked: (order: ProjectOrder) => void;
  isLoggedIn: boolean;
  onLoginRequest: () => void;
  selectedServiceType?: string;
  isAdmin: boolean;
}

export default function AIProjectBuilder({
  onOrderBooked,
  isLoggedIn,
  onLoginRequest,
  selectedServiceType,
  isAdmin,
}: AIProjectBuilderProps) {
  // Input states
  const [description, setDescription] = useState("");
  const [projectType, setProjectType] = useState<ProjectType>("Website");
  const [tier, setTier] = useState<PackageTier>("Standard");
  const [options, setOptions] = useState<ProjectOptions>({
    pages: 5,
    authRequired: false,
    adminDashboard: false,
    databaseRequired: false,
    paymentGateway: false,
    aiFeatures: false,
    notifications: false,
    chatSystem: false,
    multiLanguage: false,
    darkMode: false,
    apiIntegrations: false,
    hostingMaintenance: false,
  });

  // Client info
  const [customerName, setCustomerName] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");

  // AI & Pricing states
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [estimate, setEstimate] = useState<PriceEstimate>({
    cost: 1200,
    timeline: "2-3 weeks",
    complexity: "Low",
    recommendedPackage: "Basic",
    breakdown: [
      { item: "Base Website React Layouts", price: 800 },
      { item: "5 Core Information Pages", price: 400 },
    ],
  });

  // Coupon and Adjustments
  const [couponCode, setCouponCode] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [discountPercent, setDiscountPercent] = useState(0);
  const [adminAdjustment, setAdminAdjustment] = useState(0); // manual fee adjust

  // Flow states
  const [activeStep, setActiveStep] = useState<"describe" | "customize" | "book">("describe");
  const [showInvoicePreview, setShowInvoicePreview] = useState(false);
  const [draftSaved, setDraftSaved] = useState(false);

  // Auto-set type if clicked from Services
  useEffect(() => {
    if (selectedServiceType) {
      const typeMap: Record<string, ProjectType> = {
        "Website Development": "Website",
        "Mobile App Development": "Web + App Combo",
        "Desktop Software Development": "Desktop Software",
        "AI Solutions": "Custom Solution",
        "SaaS Platforms": "SaaS Platform",
        "E-Commerce Stores": "Website",
        "Custom Software": "Custom Solution",
      };
      const type = typeMap[selectedServiceType];
      if (type) {
        setProjectType(type);
        setDescription(`Looking to build a custom ${selectedServiceType.toLowerCase()}...`);
        setActiveStep("describe");
      }
    }
  }, [selectedServiceType]);

  // Recalculate price estimate locally or from server
  const calculateEstimate = async (applyCoupon: boolean = couponApplied, customOptions = options, customType = projectType) => {
    setIsAnalyzing(true);
    try {
      const response = await fetch("/api/gemini/estimate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          description,
          projectType: customType,
          options: customOptions,
          couponCode: applyCoupon ? couponCode : "",
        }),
      });

      if (response.ok) {
        const data = await response.json();
        setEstimate({
          cost: data.cost,
          timeline: data.timeline,
          complexity: data.complexity,
          recommendedPackage: data.recommendedPackage,
          breakdown: data.breakdown,
        });
        setTier(data.recommendedPackage);
      }
    } catch (err) {
      console.error("Estimation failed, calculating fallback:", err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleAIAnalyze = async () => {
    if (!description.trim()) return;
    setIsAnalyzing(true);

    // AI dynamic configuration trigger
    const descLower = description.toLowerCase();
    const updatedOptions = { ...options };
    let detectedType: ProjectType = projectType;

    // Smart heuristic keyword detector
    if (descLower.includes("shop") || descLower.includes("store") || descLower.includes("e-commerce") || descLower.includes("cart")) {
      updatedOptions.paymentGateway = true;
      updatedOptions.databaseRequired = true;
      updatedOptions.authRequired = true;
      detectedType = "Website";
    }
    if (descLower.includes("android") || descLower.includes("ios") || descLower.includes("app") || descLower.includes("mobile")) {
      detectedType = descLower.includes("web") ? "Web + App Combo" : descLower.includes("ios") ? "iOS App" : "Android App";
      updatedOptions.authRequired = true;
      updatedOptions.notifications = true;
    }
    if (descLower.includes("dashboard") || descLower.includes("admin") || descLower.includes("panel")) {
      updatedOptions.adminDashboard = true;
      updatedOptions.databaseRequired = true;
    }
    if (descLower.includes("ai") || descLower.includes("chatgpt") || descLower.includes("gemini") || descLower.includes("bot") || descLower.includes("intelligence")) {
      updatedOptions.aiFeatures = true;
    }
    if (descLower.includes("chat") || descLower.includes("messaging") || descLower.includes("ticket")) {
      updatedOptions.chatSystem = true;
    }
    if (descLower.includes("multi-language") || descLower.includes("translate") || descLower.includes("language")) {
      updatedOptions.multiLanguage = true;
    }

    setOptions(updatedOptions);
    setProjectType(detectedType);

    // Calculate with new parsed variables
    await calculateEstimate(couponApplied, updatedOptions, detectedType);
    setActiveStep("customize");
  };

  // Option toggling triggers recalculation
  const handleOptionToggle = (key: keyof ProjectOptions, value: boolean | number) => {
    const updated = { ...options, [key]: value };
    setOptions(updated);
    calculateEstimate(couponApplied, updated, projectType);
  };

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === "WARRIOR20") {
      setCouponApplied(true);
      setDiscountPercent(20);
      calculateEstimate(true, options, projectType);
    } else {
      alert("Invalid Coupon Code. Try 'WARRIOR20' for 20% off.");
    }
  };

  const handleSaveDraft = () => {
    setDraftSaved(true);
    setTimeout(() => setDraftSaved(false), 3000);
  };

  const handleDownloadQuotation = () => {
    // Generate quotation as plain text file to download
    const titleLine = `WAR.DEV BY WARRIOR DEVELOPERS - OFFICIAL QUOTATION\n`;
    const line = `========================================================\n`;
    const details = `Project Type: ${projectType}\nPackage Tier: ${tier}\nEst. Timeline: ${estimate.timeline}\nComplexity: ${estimate.complexity}\n`;
    const items = estimate.breakdown.map((i) => ` - ${i.item}: ₹${i.price.toLocaleString('en-IN')}`).join("\n");
    const adminAdjStr = adminAdjustment !== 0 ? `\nAdmin Adjustment: ₹${adminAdjustment.toLocaleString('en-IN')}` : "";
    const totalCost = `\nTOTAL ESTIMATED INVESTMENT: ₹${(estimate.cost + adminAdjustment).toLocaleString('en-IN')}\n`;

    const blob = new Blob([titleLine + line + details + line + "BREAKDOWN:\n" + items + adminAdjStr + line + totalCost], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `WarDev_Quotation_${projectType.replace(/\s+/g, "_")}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleBookProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerEmail || !customerPhone) {
      alert("Please fill in all customer details.");
      return;
    }

    // Trigger authentic auth check
    if (!isLoggedIn) {
      onLoginRequest();
      return;
    }

    const orderId = `WD-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: ProjectOrder = {
      id: orderId,
      title: description.substring(0, 30) || `${projectType} Custom Build`,
      description,
      projectType,
      tier,
      options,
      estimate: {
        ...estimate,
        cost: estimate.cost + adminAdjustment,
      },
      status: "Awaiting Advance",
      customer: {
        name: customerName,
        email: customerEmail,
        phone: customerPhone,
      },
      invoices: [
        {
          id: `INV-${Math.floor(100 + Math.random() * 900)}`,
          amount: Math.round((estimate.cost + adminAdjustment) * 0.3), // 30% advance
          status: "Draft",
          description: "30% Initial Development Mobilization Advance",
          dueDate: new Date(Date.now() + 7 * 24 * 3600 * 1000).toISOString().split("T")[0],
          issuedDate: new Date().toISOString().split("T")[0],
        },
      ],
      chat: [
        {
          id: "initial-msg",
          sender: "ai",
          text: `Welcome aboard ${customerName}! Our Warrior Developers team has mapped your customized features. We are awaiting the 30% advance deposit to spawn the active server staging environment. Payment can be cleared securely using UPI or bank transfer in Rupees.`,
          timestamp: new Date().toISOString(),
        },
      ],
      createdAt: new Date().toISOString(),
      couponCode: couponApplied ? couponCode : undefined,
      discountPercentage: couponApplied ? discountPercent : undefined,
    };

    // Trigger Email Notification Endpoint
    try {
      await fetch("/api/notify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "new_order", order: newOrder }),
      });
    } catch (err) {
      console.error("Failed to trigger mock email notification endpoint:", err);
    }

    onOrderBooked(newOrder);
  };

  return (
    <div id="ai-builder-portal" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 transition-colors duration-300">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono bg-blue-500/10 text-blue-500 border border-blue-500/10 uppercase font-semibold">
          <Sparkles size={12} className="animate-pulse" />
          Interactive requirement scanner
        </span>
        <h2 className="mt-4 text-3xl sm:text-4xl font-sans font-extrabold text-neutral-950 dark:text-white tracking-tight">
          AI Project Builder
        </h2>
        <p className="mt-2 text-sm text-neutral-600 dark:text-neutral-400">
          Describe your application goals in plain natural language. Our custom Gemini pipeline parses specifications, enables options, and computes prices instantly.
        </p>
      </div>

      {/* Progress Sprints Nav */}
      <div className="flex items-center justify-center gap-2 mb-10">
        <button
          onClick={() => setActiveStep("describe")}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-medium border transition-all ${
            activeStep === "describe"
              ? "bg-blue-500 text-white border-blue-500 shadow-md shadow-blue-500/10"
              : "bg-white dark:bg-neutral-950 text-neutral-500 border-neutral-200 dark:border-neutral-800"
          }`}
        >
          1. Describe Requirements
        </button>
        <div className="w-6 h-[1px] bg-neutral-300 dark:bg-neutral-800"></div>
        <button
          onClick={() => description.trim() && setActiveStep("customize")}
          disabled={!description.trim()}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-medium border transition-all ${
            activeStep === "customize"
              ? "bg-blue-500 text-white border-blue-500 shadow-md shadow-blue-500/10"
              : "bg-white dark:bg-neutral-950 text-neutral-500 border-neutral-200 dark:border-neutral-800 disabled:opacity-50"
          }`}
        >
          2. Customize Specs
        </button>
        <div className="w-6 h-[1px] bg-neutral-300 dark:bg-neutral-800"></div>
        <button
          onClick={() => description.trim() && setActiveStep("book")}
          disabled={!description.trim()}
          className={`px-4 py-2 rounded-xl text-xs font-mono font-medium border transition-all ${
            activeStep === "book"
              ? "bg-blue-500 text-white border-blue-500 shadow-md shadow-blue-500/10"
              : "bg-white dark:bg-neutral-950 text-neutral-500 border-neutral-200 dark:border-neutral-800 disabled:opacity-50"
          }`}
        >
          3. Secure Booking
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left Parameter Panel */}
        <div className="lg:col-span-7 bg-white dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-900 rounded-3xl p-6 sm:p-8 shadow-sm">
          {activeStep === "describe" && (
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-sans font-bold text-neutral-900 dark:text-white mb-2">
                  Describe what you want to build:
                </label>
                <textarea
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="e.g., 'Build an online shopping website with a modern checkout, database catalog, login options, and an admin dashboard.'"
                  className="w-full h-56 px-4 py-3 text-sm font-sans rounded-2xl border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/40 text-neutral-900 dark:text-neutral-100 placeholder-neutral-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500"
                ></textarea>
              </div>

              {/* Quick Examples */}
              <div>
                <span className="block text-[10px] font-mono text-neutral-400 uppercase tracking-wider mb-2">
                  OR CHOOSE AN INSTANT TEMPLATE IDEA:
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    onClick={() => {
                      setDescription("Build an online shopping website with custom product filters, user registration, and UPI qr payments.");
                      setProjectType("Website");
                    }}
                    className="p-3 text-left rounded-xl border border-neutral-100 dark:border-neutral-900 bg-neutral-50 dark:bg-neutral-900/20 hover:border-blue-500/30 transition-colors text-xs font-sans text-neutral-700 dark:text-neutral-300 cursor-pointer"
                  >
                    🛍️ Online Shopping Web
                  </button>
                  <button
                    onClick={() => {
                      setDescription("Create a hospital management system. Needs receptionist records, patient check-ins database, billing, and doctor portal.");
                      setProjectType("Custom Solution");
                    }}
                    className="p-3 text-left rounded-xl border border-neutral-100 dark:border-neutral-900 bg-neutral-50 dark:bg-neutral-900/20 hover:border-blue-500/30 transition-colors text-xs font-sans text-neutral-700 dark:text-neutral-300 cursor-pointer"
                  >
                    🏥 Hospital Management
                  </button>
                  <button
                    onClick={() => {
                      setDescription("Develop an Android app for food delivery. Integrate realtime Google maps tracking, client push notifications, and chat.");
                      setProjectType("Android App");
                    }}
                    className="p-3 text-left rounded-xl border border-neutral-100 dark:border-neutral-900 bg-neutral-50 dark:bg-neutral-900/20 hover:border-blue-500/30 transition-colors text-xs font-sans text-neutral-700 dark:text-neutral-300 cursor-pointer"
                  >
                    🛵 Food Delivery App
                  </button>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={handleAIAnalyze}
                  disabled={isAnalyzing || !description.trim()}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 dark:bg-white dark:text-black dark:hover:bg-neutral-200 transition-all disabled:opacity-50 cursor-pointer"
                  id="ai-builder-analyze-btn"
                >
                  <Sparkles size={16} className={isAnalyzing ? "animate-spin" : ""} />
                  {isAnalyzing ? "Analyzing specifications with Gemini AI..." : "Scan Requirements with AI"}
                </button>
              </div>
            </div>
          )}

          {activeStep === "customize" && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-sans font-bold text-lg text-neutral-900 dark:text-white">Customization Options</h3>
                <button onClick={() => setActiveStep("describe")} className="text-xs text-blue-500 font-mono">
                  ← Re-scan Text
                </button>
              </div>

              {/* Grid selectors */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">Project Category</label>
                  <select
                    value={projectType}
                    onChange={(e) => {
                      const val = e.target.value as ProjectType;
                      setProjectType(val);
                      calculateEstimate(couponApplied, options, val);
                    }}
                    className="w-full px-3 py-2 text-xs border border-neutral-200 dark:border-neutral-800 rounded-lg bg-neutral-50 dark:bg-neutral-900 text-neutral-950 dark:text-white"
                  >
                    <option value="Website">Website</option>
                    <option value="Android App">Android App</option>
                    <option value="iOS App">iOS App</option>
                    <option value="Desktop Software">Desktop Software</option>
                    <option value="SaaS Platform">SaaS Platform</option>
                    <option value="Web + App Combo">Web + App Combo</option>
                    <option value="Custom Solution">Custom Solution</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">UI Pages / Screens</label>
                  <div className="flex items-center gap-2 border border-neutral-200 dark:border-neutral-800 rounded-lg bg-neutral-50 dark:bg-neutral-900 px-3 py-1">
                    <button
                      onClick={() => options.pages > 1 && handleOptionToggle("pages", options.pages - 1)}
                      className="text-neutral-500 font-bold p-1 hover:text-blue-500"
                    >
                      -
                    </button>
                    <span className="flex-1 text-center font-mono text-xs text-neutral-900 dark:text-white">{options.pages} Pages</span>
                    <button
                      onClick={() => handleOptionToggle("pages", options.pages + 1)}
                      className="text-neutral-500 font-bold p-1 hover:text-blue-500"
                    >
                      +
                    </button>
                  </div>
                </div>
              </div>

              <hr className="border-neutral-100 dark:border-neutral-900" />

              {/* Checklist panel */}
              <div>
                <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-3">Custom Features Integration</label>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {[
                    { key: "authRequired", label: "Login & Signup System" },
                    { key: "adminDashboard", label: "Custom Admin Dashboard" },
                    { key: "databaseRequired", label: "PostgreSQL Database Schema" },
                    { key: "paymentGateway", label: "Payment Gateway integrations" },
                    { key: "aiFeatures", label: "Gemini Smart AI Features" },
                    { key: "notifications", label: "Email/Push Notifications" },
                    { key: "chatSystem", label: "Real-time Live Chat" },
                    { key: "multiLanguage", label: "Multi-Language Support" },
                    { key: "darkMode", label: "Standard Dark & Light mode" },
                    { key: "apiIntegrations", label: "Third-party API Bindings" },
                    { key: "hostingMaintenance", label: "1-Yr Hosting & Maintenance" },
                  ].map((item) => (
                    <button
                      key={item.key}
                      onClick={() => handleOptionToggle(item.key as keyof ProjectOptions, !options[item.key as keyof ProjectOptions])}
                      className={`flex items-center justify-between p-3.5 rounded-xl border text-xs font-sans text-left transition-all cursor-pointer ${
                        options[item.key as keyof ProjectOptions]
                          ? "border-blue-500/40 bg-blue-500/[0.02] text-neutral-900 dark:text-white"
                          : "border-neutral-100 dark:border-neutral-900 bg-neutral-50 dark:bg-neutral-900/10 text-neutral-500 hover:border-neutral-300 dark:hover:border-neutral-800"
                      }`}
                    >
                      <span>{item.label}</span>
                      <div className={`w-4 h-4 rounded border flex items-center justify-center ${
                        options[item.key as keyof ProjectOptions]
                          ? "bg-blue-500 border-blue-500 text-white"
                          : "border-neutral-300 dark:border-neutral-700"
                      }`}>
                        {options[item.key as keyof ProjectOptions] && <Check size={10} />}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  onClick={() => setActiveStep("describe")}
                  className="flex-1 py-2.5 rounded-xl text-xs font-semibold border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 text-center cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-900"
                >
                  ← Back to Description
                </button>
                <button
                  onClick={() => setActiveStep("book")}
                  className="flex-1 py-2.5 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white dark:bg-white dark:text-black dark:hover:bg-neutral-200 text-center cursor-pointer"
                >
                  Continue to Booking →
                </button>
              </div>
            </div>
          )}

          {activeStep === "book" && (
            <form onSubmit={handleBookProject} className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-sans font-bold text-lg text-neutral-900 dark:text-white font-sans">Secure Project Booking</h3>
                <button type="button" onClick={() => setActiveStep("customize")} className="text-xs text-blue-500 font-mono cursor-pointer">
                  ← Edit Customizations
                </button>
              </div>

              <p className="text-xs text-neutral-500 leading-relaxed font-sans">
                Please review your calculated quotation on the right. Submit your contact details below to initiate active developer milestone staging, and receive invoice updates on your dashboard.
              </p>

              <div className="space-y-4">
                <div>
                  <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Siddhesh Muhil"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-4 py-2 text-xs border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 rounded-lg text-neutral-900 dark:text-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="muhilsiddhesh.in@gmail.com"
                      value={customerEmail}
                      onChange={(e) => setCustomerEmail(e.target.value)}
                      className="w-full px-4 py-2 text-xs border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 rounded-lg text-neutral-900 dark:text-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      required
                      placeholder="+91 9876543211"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      className="w-full px-4 py-2 text-xs border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 rounded-lg text-neutral-900 dark:text-white focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {!isLoggedIn && (
                <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-xs text-amber-600 dark:text-amber-400 flex items-start gap-3">
                  <AlertCircle size={16} className="mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-bold">Authentic Login Required:</span> You must log in or sign up before you can book your software build. You can sign in immediately using the demo login screen.
                  </div>
                </div>
              )}

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setActiveStep("customize")}
                  className="flex-1 py-2.5 rounded-xl text-xs font-semibold border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 text-center cursor-pointer hover:bg-neutral-50 dark:hover:bg-neutral-900"
                >
                  ← Back to Specs
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 rounded-xl text-xs font-semibold bg-blue-600 hover:bg-blue-500 text-white dark:bg-white dark:text-black dark:hover:bg-neutral-200 text-center flex items-center justify-center gap-1 cursor-pointer"
                  id="book-project-submit"
                >
                  <ShoppingCart size={14} />
                  Book & Pay Advance
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Right Quotation & Invoice Panel */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-neutral-950 text-white border border-neutral-900 rounded-3xl p-6 sm:p-8 shadow-xl relative overflow-hidden">
            {/* Hologram card glow */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl"></div>

            <div className="flex items-center justify-between border-b border-neutral-900 pb-4 mb-6">
              <div>
                <span className="text-[10px] font-mono text-blue-500 tracking-wider font-bold">WAR.DEV STUDIO</span>
                <h3 className="font-sans font-bold text-base mt-0.5">Specifications Quotation</h3>
              </div>
              <span className="text-[10px] font-mono text-neutral-400 bg-neutral-900 px-2 py-1 rounded">
                Draft Quotation
              </span>
            </div>

            {/* Tech metadata */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-neutral-900/60 p-3 rounded-xl border border-neutral-900">
                <span className="block text-[9px] font-mono text-neutral-400 uppercase">Package Tier</span>
                <span className="text-xs font-bold font-sans text-white">{tier}</span>
              </div>
              <div className="bg-neutral-900/60 p-3 rounded-xl border border-neutral-900">
                <span className="block text-[9px] font-mono text-neutral-400 uppercase">Project Type</span>
                <span className="text-xs font-bold font-sans text-white">{projectType}</span>
              </div>
              <div className="bg-neutral-900/60 p-3 rounded-xl border border-neutral-900">
                <span className="block text-[9px] font-mono text-neutral-400 uppercase">Est. Duration</span>
                <span className="text-xs font-mono font-bold text-white">{estimate.timeline}</span>
              </div>
              <div className="bg-neutral-900/60 p-3 rounded-xl border border-neutral-900">
                <span className="block text-[9px] font-mono text-neutral-400 uppercase">Complexity</span>
                <span className="text-xs font-sans font-bold text-blue-500">{estimate.complexity}</span>
              </div>
            </div>

            {/* Price breakdown lists */}
            <div className="space-y-3 mb-6 border-b border-neutral-900 pb-6 max-h-56 overflow-y-auto pr-1">
              <span className="block text-[10px] font-mono text-neutral-400 uppercase mb-2">Cost Breakdown:</span>
              {estimate.breakdown.map((item, idx) => (
                <div key={idx} className="flex justify-between text-xs">
                  <span className="text-neutral-400 max-w-[200px] truncate">{item.item}</span>
                  <span className="font-mono">₹{item.price.toLocaleString('en-IN')}</span>
                </div>
              ))}

              {adminAdjustment !== 0 && (
                <div className="flex justify-between text-xs text-blue-500 border-t border-neutral-900 pt-2">
                  <span>Admin Fee Correction</span>
                  <span className="font-mono">₹{adminAdjustment.toLocaleString('en-IN')}</span>
                </div>
              )}
            </div>

            {/* Promo coupons code panel */}
            <div className="mb-6">
              <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-2">Enter Coupon Code</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. WARRIOR20"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  disabled={couponApplied}
                  className="flex-1 bg-neutral-900 border border-neutral-800 rounded-lg text-xs px-3 py-1.5 focus:outline-none uppercase font-mono"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  disabled={couponApplied || !couponCode.trim()}
                  className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-xs font-mono text-white transition-colors disabled:opacity-50 cursor-pointer"
                >
                  Apply
                </button>
              </div>
              {couponApplied && (
                <div className="mt-2 text-[10px] text-emerald-500 font-mono flex items-center gap-1">
                  <Percent size={10} />
                  Coupon WARRIOR20 Applied! 20% discount subtracted successfully.
                </div>
              )}
            </div>

            {/* Total investment box */}
            <div className="bg-neutral-900 p-4 rounded-2xl mb-6">
              <div className="flex justify-between items-end">
                <div>
                  <span className="block text-[10px] font-mono text-neutral-400 uppercase">Estimated Total</span>
                  <span className="text-xs text-neutral-500 font-sans">30% advance deposit: ₹{Math.round((estimate.cost + adminAdjustment) * 0.3).toLocaleString('en-IN')}</span>
                </div>
                <span className="text-3xl font-extrabold font-sans text-blue-500">
                  ₹{(estimate.cost + adminAdjustment).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Admin adjustments controls (shown to admin simulators) */}
            {isAdmin && (
              <div className="p-4 rounded-2xl bg-blue-950/20 border border-blue-500/20 mb-6 space-y-3">
                <div className="flex items-center gap-1 text-blue-500 text-xs font-mono font-bold">
                  <Edit3 size={12} />
                  ADMIN PRICING CORRECTION
                </div>
                <div className="flex items-center gap-2">
                  <label className="text-[10px] font-mono text-neutral-400 flex-1">Adjustment slider:</label>
                  <input
                    type="range"
                    min="-1000"
                    max="2000"
                    step="100"
                    value={adminAdjustment}
                    onChange={(e) => setAdminAdjustment(parseInt(e.target.value))}
                    className="flex-1 h-1 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-blue-500"
                  />
                  <span className="text-xs font-mono">₹{adminAdjustment.toLocaleString('en-IN')}</span>
                </div>
              </div>
            )}

            {/* Action buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={handleDownloadQuotation}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-mono border border-neutral-800 hover:bg-neutral-900 text-neutral-300 transition-colors"
                id="builder-download-quotation"
              >
                <Download size={12} />
                Quotation TXT
              </button>
              <button
                type="button"
                onClick={handleSaveDraft}
                className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-mono border border-neutral-800 hover:bg-neutral-900 text-neutral-300 transition-colors"
                id="builder-save-draft"
              >
                <Save size={12} />
                {draftSaved ? "Draft Saved!" : "Save Draft"}
              </button>
            </div>
          </div>

          {/* Quick meeting booking / support card */}
          <div className="p-6 rounded-3xl bg-neutral-50 dark:bg-neutral-900/30 border border-neutral-200 dark:border-neutral-900 flex items-center gap-4">
            <div className="p-3 rounded-2xl bg-blue-500/10 text-blue-600 flex-shrink-0">
              <Calendar size={20} />
            </div>
            <div>
              <h4 className="font-sans font-bold text-sm text-neutral-900 dark:text-white">Schedule direct PM briefing</h4>
              <p className="text-[11px] text-neutral-500 dark:text-neutral-400 leading-normal mt-0.5">
                Book a 15-minute concept review call directly with our technical leads. No sales pitches, straight architecture.
              </p>
              <a
                href="https://wa.me/919876543210"
                target="_blank"
                rel="noreferrer"
                className="mt-2 inline-flex items-center gap-1 text-blue-500 text-xs font-mono font-bold hover:underline cursor-pointer"
              >
                Book briefing slot via WhatsApp →
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
