import { useState, useEffect } from "react";
import { ProjectOrder, Invoice, ChatMessage, UPISettings, SupportTicket } from "../types";
import { Shield, Sparkles, DollarSign, Activity, FileText, Check, X, Mail, Edit3, Settings, TrendingUp, BarChart4, ListCollapse } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from "recharts";
import { mockDatabase } from "../lib/mockDatabase";

interface AdminDashboardProps {
  orders: ProjectOrder[];
  onUpdateOrder: (updated: ProjectOrder) => void;
  upiSettings: UPISettings;
  onUpdateUpiSettings: (settings: UPISettings) => void;
}

export default function AdminDashboard({
  orders,
  onUpdateOrder,
  upiSettings,
  onUpdateUpiSettings,
}: AdminDashboardProps) {
  const [adminTab, setAdminTab] = useState<"analytics" | "orders" | "upi" | "logs">("analytics");
  const [selectedOrder, setSelectedOrder] = useState<ProjectOrder | null>(orders[0] || null);
  
  // UPI configuration inputs
  const [inputUpiId, setInputUpiId] = useState(upiSettings.upiId);
  const [inputUpiPhone, setInputUpiPhone] = useState(upiSettings.phoneNumber);
  const [inputBankName, setInputBankName] = useState(upiSettings.bankAccountName);
  const [inputBankAcc, setInputBankAcc] = useState(upiSettings.bankAccountNumber);
  const [inputBankIFSC, setInputBankIFSC] = useState(upiSettings.bankIFSC);
  const [upiSaved, setUpiSaved] = useState(false);

  // New Invoice form inputs
  const [invoiceAmount, setInvoiceAmount] = useState("");
  const [invoiceDesc, setInvoiceDesc] = useState("");
  const [showInvoiceForm, setShowInvoiceForm] = useState(false);

  // Simulated email composing
  const [emailSubject, setEmailSubject] = useState("");
  const [emailBody, setEmailBody] = useState("");
  const [emailSending, setEmailSending] = useState(false);
  const [emailSent, setEmailSent] = useState(false);

  // Activity logs and Simulated Emails
  const [systemLogs, setSystemLogs] = useState<any[]>([]);
  const [simulatedEmails, setSimulatedEmails] = useState<any[]>([]);

  // Refresh logs and outbox
  const refreshLogsAndEmails = async () => {
    try {
      const logsRes = await fetch("/api/logs");
      const emailsRes = await fetch("/api/emails");
      if (logsRes.ok) setSystemLogs(await logsRes.json());
      if (emailsRes.ok) setSimulatedEmails(await emailsRes.json());
    } catch (err) {
      console.warn("Failed to fetch logs or outbox from server");
    }
  };

  useEffect(() => {
    refreshLogsAndEmails();
  }, [orders, adminTab]);

  // Sync selected order
  useEffect(() => {
    if (orders.length > 0 && !selectedOrder) {
      setSelectedOrder(orders[0]);
    } else if (selectedOrder) {
      const refreshed = orders.find(o => o.id === selectedOrder.id);
      if (refreshed) setSelectedOrder(refreshed);
    }
  }, [orders, selectedOrder]);

  const handleUpdateStatus = async (status: ProjectOrder["status"]) => {
    if (!selectedOrder) return;
    const updated: ProjectOrder = {
      ...selectedOrder,
      status
    };
    onUpdateOrder(updated);

    // Send status update simulated email
    try {
      await fetch("/api/notify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "status_update",
          order: updated,
          customMessage: `Your build progress has moved into the "${status}" phase.`
        })
      });
      refreshLogsAndEmails();
    } catch (err) {
      console.error(err);
    }
  };

  const handleVerifyPayment = async () => {
    if (!selectedOrder) return;

    // Set invoices that were sent to paid
    const updatedInvoices = selectedOrder.invoices.map(inv =>
      inv.status === "Sent" ? { ...inv, status: "Paid" as const } : inv
    );

    const updated: ProjectOrder = {
      ...selectedOrder,
      status: "In Progress",
      invoices: updatedInvoices
    };

    onUpdateOrder(updated);

    // Trigger payment confirmation email
    try {
      await fetch("/api/notify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ type: "payment_confirmation", order: updated })
      });
      refreshLogsAndEmails();
    } catch (err) {
      console.error(err);
    }
  };

  const handleAddInvoice = () => {
    if (!selectedOrder || !invoiceAmount || !invoiceDesc) return;

    const newInv: Invoice = {
      id: `INV-${Math.floor(100 + Math.random() * 900)}`,
      amount: parseInt(invoiceAmount),
      status: "Draft",
      description: invoiceDesc,
      dueDate: new Date(Date.now() + 14 * 24 * 3600 * 1000).toISOString().split("T")[0],
      issuedDate: new Date().toISOString().split("T")[0]
    };

    const updated: ProjectOrder = {
      ...selectedOrder,
      invoices: [...selectedOrder.invoices, newInv]
    };

    onUpdateOrder(updated);
    setInvoiceAmount("");
    setInvoiceDesc("");
    setShowInvoiceForm(false);
  };

  const handleSaveUpiConfig = async (e: React.FormEvent) => {
    e.preventDefault();
    const updated: UPISettings = {
      upiId: inputUpiId,
      phoneNumber: inputUpiPhone,
      bankAccountName: inputBankName,
      bankAccountNumber: inputBankAcc,
      bankIFSC: inputBankIFSC,
      qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=${encodeURIComponent(inputUpiId)}%26pn=${encodeURIComponent(inputBankName)}`
    };

    try {
      const res = await fetch("/api/upi-settings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updated)
      });
      if (res.ok) {
        onUpdateUpiSettings(updated);
        setUpiSaved(true);
        setTimeout(() => setUpiSaved(false), 3000);
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Compose simulated custom email to client
  const handleSendCustomEmail = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder || !emailSubject || !emailBody) return;
    setEmailSending(true);

    try {
      await fetch("/api/notify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "status_update",
          order: selectedOrder,
          customMessage: `${emailSubject}\n\n${emailBody}`
        })
      });
      setEmailSent(true);
      refreshLogsAndEmails();
      setTimeout(() => {
        setEmailSent(false);
        setEmailSubject("");
        setEmailBody("");
        setEmailSending(false);
      }, 2000);
    } catch (err) {
      setEmailSending(false);
    }
  };

  // Recharts structured mock metrics data
  const chartData = orders.map(o => ({
    name: o.id,
    cost: o.estimate.cost,
    advance: Math.round(o.estimate.cost * 0.3)
  }));

  const totalCalculatedRevenue = orders.reduce((sum, o) => {
    // Only count paid or active sprint projects
    if (o.status !== "Cancelled" && o.status !== "Draft") {
      return sum + o.estimate.cost;
    }
    return sum;
  }, 0);

  const activeSprintCount = orders.filter(o => o.status === "In Progress" || o.status === "Testing").length;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-colors duration-300">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-neutral-200 dark:border-neutral-900 pb-6 mb-8 gap-4">
        <div>
          <span className="text-[10px] font-mono uppercase text-blue-500 font-bold flex items-center gap-1">
            <Shield size={12} className="animate-pulse" />
            War.Dev Core Admin Console
          </span>
          <h2 className="text-3xl font-sans font-extrabold text-neutral-950 dark:text-white mt-1">Warrior Control Center</h2>
        </div>

        {/* Admin Section Tabs switcher */}
        <div className="flex bg-neutral-100 dark:bg-neutral-900/60 p-1.5 rounded-xl border border-neutral-200/50 dark:border-neutral-900/60">
          {[
            { id: "analytics", label: "Analytics", icon: TrendingUp },
            { id: "orders", label: "Manage Orders", icon: ListCollapse },
            { id: "upi", label: "UPI & Bank Details", icon: Settings },
            { id: "logs", label: "Mail Outbox & Logs", icon: Activity },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setAdminTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium font-sans transition-all cursor-pointer ${
                  adminTab === tab.id
                    ? "bg-white dark:bg-neutral-950 text-blue-500 shadow-sm font-semibold"
                    : "text-neutral-500 hover:text-neutral-900 dark:hover:text-neutral-200"
                }`}
              >
                <Icon size={14} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* 1. Analytics Dashboard */}
      {adminTab === "analytics" && (
        <div className="space-y-8 animate-fade-in">
          {/* Top Bento metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 rounded-3xl p-6 shadow-sm">
              <span className="block text-[10px] font-mono text-neutral-400 uppercase">Gross Booking Revenue</span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-3xl font-extrabold font-sans text-neutral-950 dark:text-white">₹{totalCalculatedRevenue.toLocaleString('en-IN')}</span>
                <span className="text-xs text-emerald-500 font-mono">+12.4%</span>
              </div>
              <p className="text-[10px] text-neutral-500 mt-2">Aggregated active estimates value</p>
            </div>

            <div className="bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 rounded-3xl p-6 shadow-sm">
              <span className="block text-[10px] font-mono text-neutral-400 uppercase">Active Sprints</span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-3xl font-extrabold font-sans text-neutral-950 dark:text-white">{activeSprintCount} Builds</span>
              </div>
              <p className="text-[10px] text-neutral-500 mt-2">Currently in active server compiling</p>
            </div>

            <div className="bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 rounded-3xl p-6 shadow-sm">
              <span className="block text-[10px] font-mono text-neutral-400 uppercase">Reconciled Deposits</span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-3xl font-extrabold font-sans text-neutral-950 dark:text-white">
                  ₹{orders.reduce((sum, o) => {
                    const paidInvoices = o.invoices.filter(i => i.status === "Paid").reduce((s, i) => s + i.amount, 0);
                    return sum + paidInvoices;
                  }, 0).toLocaleString('en-IN')}
                </span>
              </div>
              <p className="text-[10px] text-neutral-500 mt-2">Reconciled and cleared payments</p>
            </div>

            <div className="bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 rounded-3xl p-6 shadow-sm">
              <span className="block text-[10px] font-mono text-neutral-400 uppercase">Conversion Conversion</span>
              <div className="flex items-baseline gap-2 mt-2">
                <span className="text-3xl font-extrabold font-sans text-neutral-950 dark:text-white">92.1%</span>
              </div>
              <p className="text-[10px] text-neutral-500 mt-2">AI estimation to checkout ratio</p>
            </div>
          </div>

          {/* Recharts Analytics graphs */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 rounded-3xl p-6 shadow-sm space-y-4">
              <h3 className="font-sans font-bold text-sm text-neutral-900 dark:text-white flex items-center gap-2">
                <BarChart4 size={16} /> Projected vs Cleared Revenue
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorCost" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" stroke="#888" fontSize={10} tickLine={false} />
                    <YAxis stroke="#888" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ background: "#000", color: "#fff", border: "none", borderRadius: "8px" }} />
                    <Area type="monotone" dataKey="cost" stroke="#3b82f6" fillOpacity={1} fill="url(#colorCost)" />
                    <Area type="monotone" dataKey="advance" stroke="#f59e0b" fillOpacity={0} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div className="bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 rounded-3xl p-6 shadow-sm space-y-4">
              <h3 className="font-sans font-bold text-sm text-neutral-900 dark:text-white flex items-center gap-2">
                <BarChart4 size={16} /> Pricing Sprints Breakdown
              </h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} />
                    <XAxis dataKey="name" stroke="#888" fontSize={10} tickLine={false} />
                    <YAxis stroke="#888" fontSize={10} tickLine={false} axisLine={false} />
                    <Tooltip contentStyle={{ background: "#000", color: "#fff", border: "none", borderRadius: "8px" }} />
                    <Bar dataKey="cost" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={30} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Orders Manager */}
      {adminTab === "orders" && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in">
          {/* Order list */}
          <div className="lg:col-span-4 space-y-4 max-h-[80vh] overflow-y-auto pr-1">
            <span className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest pl-1">All Booked Sprints</span>
            {orders.map(o => (
              <button
                key={o.id}
                onClick={() => setSelectedOrder(o)}
                className={`w-full text-left p-4 rounded-2xl border transition-all ${
                  selectedOrder?.id === o.id
                    ? "border-blue-500 bg-blue-500/[0.02]"
                    : "border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-950"
                }`}
              >
                <div className="flex justify-between text-[10px] font-mono text-neutral-400 uppercase">
                  <span>{o.id}</span>
                  <span>₹{o.estimate.cost.toLocaleString('en-IN')}</span>
                </div>
                <span className="block font-sans font-bold text-sm text-neutral-950 dark:text-white mt-1 truncate">{o.title}</span>
                <span className="block text-[10px] text-neutral-500 truncate">{o.customer.name} ({o.customer.email})</span>
                <span className={`inline-block px-2.5 py-0.5 rounded text-[9px] font-mono mt-2.5 ${
                  o.status === "Pending Verification" ? "bg-amber-500/20 text-amber-500" : "bg-neutral-100 dark:bg-neutral-900 text-neutral-400"
                }`}>
                  {o.status}
                </span>
              </button>
            ))}
          </div>

          {/* Operations terminal */}
          <div className="lg:col-span-8 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 rounded-3xl p-6 sm:p-8 shadow-sm">
            {selectedOrder ? (
              <div className="space-y-6">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <span className="text-xs font-mono text-blue-500">{selectedOrder.id} • CLIENT BOOKING TERM</span>
                    <h3 className="font-sans font-bold text-xl text-neutral-950 dark:text-white mt-0.5">{selectedOrder.title}</h3>
                  </div>

                  <div className="flex items-center gap-2">
                    <label className="text-[10px] font-mono text-neutral-400">STATUS:</label>
                    <select
                      value={selectedOrder.status}
                      onChange={(e) => handleUpdateStatus(e.target.value as any)}
                      className="text-xs font-mono px-3 py-1.5 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 rounded-lg text-neutral-950 dark:text-white"
                    >
                      <option value="Awaiting Advance">Awaiting Advance</option>
                      <option value="Pending Verification">Pending Verification</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Testing">Testing</option>
                      <option value="Completed">Completed</option>
                      <option value="Cancelled">Cancelled</option>
                    </select>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-100 dark:border-neutral-900/60 grid grid-cols-2 gap-4 text-xs font-mono">
                  <div>
                    <span className="text-neutral-400 block uppercase text-[10px]">Customer name:</span>
                    <span className="font-sans font-bold text-neutral-950 dark:text-white">{selectedOrder.customer.name}</span>
                  </div>
                  <div>
                    <span className="text-neutral-400 block uppercase text-[10px]">Email Contact:</span>
                    <span className="text-neutral-800 dark:text-neutral-200">{selectedOrder.customer.email}</span>
                  </div>
                  <div>
                    <span className="text-neutral-400 block uppercase text-[10px]">Phone contact:</span>
                    <span>{selectedOrder.customer.phone}</span>
                  </div>
                  <div>
                    <span className="text-neutral-400 block uppercase text-[10px]">Calculated Cost:</span>
                    <span className="text-blue-500 font-sans font-bold text-sm">₹{selectedOrder.estimate.cost.toLocaleString('en-IN')}</span>
                  </div>
                </div>

                <hr className="border-neutral-100 dark:border-neutral-900" />

                {/* Approve transactions panel if pending */}
                {selectedOrder.status === "Pending Verification" && selectedOrder.paymentDetails && (
                  <div className="p-5 rounded-2xl border border-amber-500/20 bg-amber-500/[0.01] space-y-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2.5 bg-amber-500/10 text-amber-500 rounded-xl">
                        <DollarSign size={18} />
                      </div>
                      <div>
                        <h4 className="font-sans font-bold text-sm text-neutral-950 dark:text-white">Transaction Awaiting Verification</h4>
                        <p className="text-xs text-neutral-500 mt-1">
                          Client submitted UTR payment receipt for invoice milestone reconciliation.
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                      <div>
                        <span className="text-neutral-400 block font-mono uppercase text-[9px]">UTR Reference Number</span>
                        <span className="font-mono font-bold text-blue-500 text-sm mt-0.5 block">{selectedOrder.paymentDetails.utr}</span>
                      </div>
                      <div>
                        <span className="text-neutral-400 block font-mono uppercase text-[9px]">Calculated Amount Paid</span>
                        <span className="font-sans font-bold mt-0.5 block">₹{selectedOrder.paymentDetails.amountPaid.toLocaleString('en-IN')}</span>
                      </div>
                    </div>

                    {selectedOrder.paymentDetails.screenshot && selectedOrder.paymentDetails.screenshot.startsWith("data:image") && (
                      <div>
                        <span className="text-neutral-400 block font-mono uppercase text-[9px] mb-2">Screenshot Receipt</span>
                        <img
                          src={selectedOrder.paymentDetails.screenshot}
                          alt="UTR payment receipt"
                          className="max-h-40 rounded-xl border border-neutral-200 dark:border-neutral-800"
                        />
                      </div>
                    )}

                    <div className="flex gap-3">
                      <button
                        onClick={handleVerifyPayment}
                        className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg text-xs font-mono flex items-center gap-1 cursor-pointer"
                      >
                        <Check size={12} /> Verify & Approve Transaction
                      </button>
                      <button
                        onClick={() => handleUpdateStatus("Awaiting Advance")}
                        className="px-4 py-2 border border-blue-500/20 text-blue-500 rounded-lg text-xs font-mono hover:bg-blue-500/5"
                      >
                        Reject Receipt
                      </button>
                    </div>
                  </div>
                )}

                {/* Generate New Invoice sheet */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <h4 className="text-xs font-mono uppercase text-neutral-400">Associated Billing Invoices</h4>
                    <button
                      onClick={() => setShowInvoiceForm(!showInvoiceForm)}
                      className="text-xs text-rose-500 font-mono"
                    >
                      {showInvoiceForm ? "Cancel" : "+ Issue Milestone Invoice"}
                    </button>
                  </div>

                  {showInvoiceForm && (
                    <div className="p-4 rounded-2xl border border-neutral-100 dark:border-neutral-900 bg-neutral-50 dark:bg-neutral-900/40 space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-[9px] text-neutral-400 uppercase font-mono mb-1">Invoice amount ($)</label>
                          <input
                            type="number"
                            placeholder="e.g. 500"
                            value={invoiceAmount}
                            onChange={(e) => setInvoiceAmount(e.target.value)}
                            className="w-full px-3 py-1.5 border border-neutral-200 dark:border-neutral-800 rounded-lg text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[9px] text-neutral-400 uppercase font-mono mb-1">Due Description</label>
                          <input
                            type="text"
                            placeholder="e.g. Design blueprint release milestone"
                            value={invoiceDesc}
                            onChange={(e) => setInvoiceDesc(e.target.value)}
                            className="w-full px-3 py-1.5 border border-neutral-200 dark:border-neutral-800 rounded-lg text-xs"
                          />
                        </div>
                      </div>
                      <button
                        onClick={handleAddInvoice}
                        className="px-4 py-1.5 rounded-lg bg-rose-600 text-white text-xs font-mono font-medium"
                      >
                        Deploy Pro-Forma Invoice
                      </button>
                    </div>
                  )}

                  <div className="space-y-2">
                    {selectedOrder.invoices.map(inv => (
                      <div key={inv.id} className="flex justify-between items-center text-xs p-3 rounded-xl border border-neutral-100 dark:border-neutral-900 bg-neutral-50/50 dark:bg-neutral-900/20">
                        <div>
                          <span className="font-bold text-neutral-800 dark:text-neutral-200">{inv.description}</span>
                          <span className="text-[10px] text-neutral-400 block font-mono">{inv.id} • Issued: {inv.issuedDate}</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-mono font-bold">₹{inv.amount.toLocaleString('en-IN')}</span>
                          <span className={`px-2 py-0.5 rounded text-[9px] font-mono ${
                            inv.status === "Paid" ? "bg-emerald-500/10 text-emerald-500" : "bg-neutral-100 text-neutral-400"
                          }`}>
                            {inv.status}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <hr className="border-neutral-100 dark:border-neutral-900" />

                {/* Email Outbox Composer */}
                <form onSubmit={handleSendCustomEmail} className="space-y-4">
                  <h4 className="text-xs font-mono uppercase text-neutral-400 flex items-center gap-1.5">
                    <Mail size={12} /> Dispatch Status Update Mail Notification
                  </h4>
                  <div>
                    <label className="block text-[9px] text-neutral-400 uppercase font-mono mb-1">Email Subject Line</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. War.Dev: Staging deployment setup successful!"
                      value={emailSubject}
                      onChange={(e) => setEmailSubject(e.target.value)}
                      className="w-full px-4 py-1.5 border border-neutral-200 dark:border-neutral-800 rounded-lg text-xs focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[9px] text-neutral-400 uppercase font-mono mb-1">Email Message Body</label>
                    <textarea
                      required
                      placeholder="Detailed sprint update message..."
                      value={emailBody}
                      onChange={(e) => setEmailBody(e.target.value)}
                      className="w-full h-24 px-4 py-2 border border-neutral-200 dark:border-neutral-800 rounded-lg text-xs focus:outline-none"
                    ></textarea>
                  </div>
                  <button
                    type="submit"
                    disabled={emailSending}
                    className="px-4 py-2 rounded-xl bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-mono font-bold border border-neutral-800 transition-colors cursor-pointer"
                  >
                    {emailSent ? "Email Sent (Simulated)!" : emailSending ? "Sending..." : "Dispatch Simulated Email"}
                  </button>
                </form>
              </div>
            ) : (
              <div className="text-center py-20 text-neutral-400">
                Select an order on the left list to view operations console.
              </div>
            )}
          </div>
        </div>
      )}

      {/* 3. UPI Setup */}
      {adminTab === "upi" && (
        <div className="max-w-2xl mx-auto bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 rounded-3xl p-6 sm:p-8 shadow-sm animate-fade-in">
          <div className="flex items-center gap-2 mb-4">
            <Settings size={20} className="text-blue-500" />
            <h3 className="font-sans font-bold text-lg text-neutral-900 dark:text-white">UPI Gateway Configurations</h3>
          </div>

          <p className="text-xs text-neutral-500 leading-normal mb-6">
            Modify the target payment destination parameters instantly without compiling code. Updates are globally synchronized onto client checkout invoice sheets dynamically.
          </p>

          <form onSubmit={handleSaveUpiConfig} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Beneficiary UPI ID</label>
                <input
                  type="text"
                  required
                  value={inputUpiId}
                  onChange={(e) => setInputUpiId(e.target.value)}
                  className="w-full px-4 py-2 text-xs border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 rounded-lg text-neutral-950 dark:text-white"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Phone Number for Verification</label>
                <input
                  type="text"
                  required
                  value={inputUpiPhone}
                  onChange={(e) => setInputUpiPhone(e.target.value)}
                  className="w-full px-4 py-2 text-xs border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 rounded-lg text-neutral-950 dark:text-white"
                />
              </div>
            </div>

            <hr className="border-neutral-100 dark:border-neutral-900" />

            <div className="space-y-4">
              <span className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest">Bank Account details</span>
              <div>
                <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Beneficiary Bank Name</label>
                <input
                  type="text"
                  required
                  value={inputBankName}
                  onChange={(e) => setInputBankName(e.target.value)}
                  className="w-full px-4 py-2 text-xs border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 rounded-lg text-neutral-950 dark:text-white"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Account Number</label>
                  <input
                    type="text"
                    required
                    value={inputBankAcc}
                    onChange={(e) => setInputBankAcc(e.target.value)}
                    className="w-full px-4 py-2 text-xs border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 rounded-lg text-neutral-950 dark:text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Bank IFSC Code</label>
                  <input
                    type="text"
                    required
                    value={inputBankIFSC}
                    onChange={(e) => setInputBankIFSC(e.target.value)}
                    className="w-full px-4 py-2 text-xs border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 rounded-lg text-neutral-950 dark:text-white font-mono"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-medium rounded-xl mt-4 cursor-pointer"
            >
              {upiSaved ? "Gateway Parameters Persisted!" : "Save Configuration Parameters"}
            </button>
          </form>
        </div>
      )}

      {/* 4. Simulated Emails & Logs */}
      {adminTab === "logs" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 animate-fade-in">
          {/* Simulated Email Outbox */}
          <div className="bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="font-sans font-bold text-sm text-neutral-900 dark:text-white flex items-center gap-2">
              <Mail size={16} /> Simulated Email Server Outbox
            </h3>
            <p className="text-[10px] text-neutral-500 leading-normal">
              Below is the active simulated SMTP outbox capture. Displays emails pushed to <strong>muhilsiddhesh.in@gmail.com</strong> and clients.
            </p>

            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
              {simulatedEmails.length === 0 ? (
                <div className="text-center py-20 text-neutral-400 text-xs">
                  SMTP logs empty. Trigger a booking to spawn outbox events.
                </div>
              ) : (
                simulatedEmails.map(mail => (
                  <div key={mail.id} className="p-4 rounded-xl border border-neutral-100 dark:border-neutral-900 bg-neutral-50/50 dark:bg-neutral-900/20 space-y-2 text-xs">
                    <div className="flex justify-between items-center text-[10px] font-mono text-neutral-400">
                      <span>Ref: {mail.id}</span>
                      <span>{new Date(mail.timestamp).toLocaleTimeString()}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 font-mono">TO:</span> <span className="font-bold text-neutral-800 dark:text-neutral-200">{mail.to}</span>
                    </div>
                    <div>
                      <span className="text-neutral-500 font-mono">SUBJECT:</span> <span className="font-sans font-semibold text-blue-500">{mail.subject}</span>
                    </div>
                    <div className="p-3 bg-white dark:bg-neutral-950 rounded-lg border border-neutral-100 dark:border-neutral-900 font-mono text-[10px] text-neutral-600 dark:text-neutral-400 max-h-36 overflow-y-auto whitespace-pre-line" dangerouslySetInnerHTML={{ __html: mail.body }}>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>

          {/* Activity Logs Console */}
          <div className="bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 rounded-3xl p-6 shadow-sm space-y-4">
            <h3 className="font-sans font-bold text-sm text-neutral-900 dark:text-white flex items-center gap-2">
              <Activity size={16} /> Admin Activity Logs Console
            </h3>
            <p className="text-[10px] text-neutral-500 leading-normal">
              Running audit log of all manual or system state transitions occurring in this session.
            </p>

            <div className="bg-black text-lime-400 font-mono text-[10px] p-4 rounded-2xl h-[55vh] overflow-y-auto space-y-2.5 border border-neutral-800">
              {systemLogs.map(log => (
                <div key={log.id} className="leading-relaxed">
                  <span className="text-neutral-500">[{new Date(log.timestamp).toLocaleTimeString()}]</span>{" "}
                  <span className="text-blue-500 font-bold">{log.user}:</span>{" "}
                  <span>{log.action}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
