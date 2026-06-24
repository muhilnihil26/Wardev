import { useState, useRef, useEffect } from "react";
import { ProjectOrder, Invoice, ChatMessage, UPISettings, SupportTicket } from "../types";
import { CheckCircle, Clock, CreditCard, MessageSquare, HelpCircle, Send, Upload, QrCode, FileText, Check, ArrowRight, Download } from "lucide-react";
import { mockDatabase } from "../lib/mockDatabase";

interface CustomerDashboardProps {
  orders: ProjectOrder[];
  onUpdateOrder: (updated: ProjectOrder) => void;
  upiSettings: UPISettings;
}

export default function CustomerDashboard({
  orders,
  onUpdateOrder,
  upiSettings,
}: CustomerDashboardProps) {
  const [activeSubTab, setActiveSubTab] = useState<"projects" | "invoices" | "chat" | "tickets">("projects");
  const [selectedOrder, setSelectedOrder] = useState<ProjectOrder | null>(orders[0] || null);
  
  // Payment sheet modal
  const [selectedInvoice, setSelectedInvoice] = useState<Invoice | null>(null);
  const [utrNumber, setUtrNumber] = useState("");
  const [paymentScreenshot, setPaymentScreenshot] = useState("");
  const [paymentSubmitted, setPaymentSubmitted] = useState(false);

  // Chat message input
  const [chatInput, setChatInput] = useState("");

  // Support Tickets
  const [tickets, setTickets] = useState<SupportTicket[]>(() => mockDatabase.getTickets());
  const [newTicketSubject, setNewTicketSubject] = useState("");
  const [newTicketDesc, setNewTicketDesc] = useState("");
  const [showNewTicketForm, setShowNewTicketForm] = useState(false);

  // Sync selected order if orders list changes
  useEffect(() => {
    if (orders.length > 0 && !selectedOrder) {
      setSelectedOrder(orders[0]);
    } else if (selectedOrder) {
      const refreshed = orders.find(o => o.id === selectedOrder.id);
      if (refreshed) setSelectedOrder(refreshed);
    }
  }, [orders, selectedOrder]);

  const handleUploadScreenshot = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPaymentScreenshot(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedOrder || !selectedInvoice) return;

    // Update the invoice status inside selected order
    const updatedInvoices = selectedOrder.invoices.map((inv) =>
      inv.id === selectedInvoice.id ? { ...inv, status: "Sent" as const } : inv
    );

    const updatedOrder: ProjectOrder = {
      ...selectedOrder,
      status: "Pending Verification",
      paymentDetails: {
        screenshot: paymentScreenshot || "simulated_upload.png",
        utr: utrNumber,
        paymentMethod: "UPI Scan Pay",
        amountPaid: selectedInvoice.amount,
        paidAt: new Date().toISOString()
      },
      invoices: updatedInvoices
    };

    onUpdateOrder(updatedOrder);
    setPaymentSubmitted(true);
    setTimeout(() => {
      setPaymentSubmitted(false);
      setSelectedInvoice(null);
      setUtrNumber("");
      setPaymentScreenshot("");
    }, 2000);
  };

  const handleSendMessage = () => {
    if (!chatInput.trim() || !selectedOrder) return;

    const newMsg: ChatMessage = {
      id: Math.random().toString(36).substring(2, 9),
      sender: "customer",
      text: chatInput,
      timestamp: new Date().toISOString()
    };

    const updatedOrder: ProjectOrder = {
      ...selectedOrder,
      chat: [...selectedOrder.chat, newMsg]
    };

    onUpdateOrder(updatedOrder);
    setChatInput("");

    // Simulate an automatic smart admin follow-up responder in 1.5 seconds!
    setTimeout(() => {
      const autoMsg: ChatMessage = {
        id: Math.random().toString(36).substring(2, 9),
        sender: "admin",
        text: `Hey! Thanks for the update. Our lead developer has noted this and will address it shortly.`,
        timestamp: new Date().toISOString()
      };
      
      const refreshedOrder = mockDatabase.getOrders().find(o => o.id === selectedOrder.id);
      if (refreshedOrder) {
        const withResponse: ProjectOrder = {
          ...refreshedOrder,
          chat: [...refreshedOrder.chat, autoMsg]
        };
        onUpdateOrder(withResponse);
      }
    }, 1500);
  };

  const handleCreateTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTicketSubject.trim() || !newTicketDesc.trim()) return;

    const newTicket: SupportTicket = {
      id: `TCK-${Math.floor(100 + Math.random() * 900)}`,
      subject: newTicketSubject,
      description: newTicketDesc,
      status: "Open",
      createdAt: new Date().toISOString(),
      responses: []
    };

    const updated = [newTicket, ...tickets];
    setTickets(updated);
    mockDatabase.saveTickets(updated);
    
    setNewTicketSubject("");
    setNewTicketDesc("");
    setShowNewTicketForm(false);
  };

  const handleDownloadInvoice = (inv: Invoice) => {
    const text = `
WAR.DEV BY WARRIOR DEVELOPERS - PRO-FORMA INVOICE
======================================================
Invoice Reference: ${inv.id}
Issued Date: ${inv.issuedDate}
Due Date: ${inv.dueDate}
Status: ${inv.status}
======================================================
Description:
${inv.description}

TOTAL AMOUNT DUE: ₹${inv.amount.toLocaleString('en-IN')}
======================================================
Thank you for your business!
    `;
    const blob = new Blob([text], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `WarDev_Invoice_${inv.id}.txt`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 transition-colors duration-300">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-neutral-200 dark:border-neutral-900 pb-6 mb-8 gap-4">
        <div>
          <span className="text-[10px] font-mono uppercase text-neutral-400">War.Dev Client Portal</span>
          <h2 className="text-3xl font-sans font-extrabold text-neutral-950 dark:text-white mt-1">Customer Dashboard</h2>
        </div>

        {/* Dashboard sub tabs switcher */}
        <div className="flex bg-neutral-100 dark:bg-neutral-900/60 p-1.5 rounded-xl border border-neutral-200/50 dark:border-neutral-900/60">
          {[
            { id: "projects", label: "Projects", icon: Clock },
            { id: "invoices", label: "Invoices", icon: CreditCard },
            { id: "chat", label: "Live Chat", icon: MessageSquare },
            { id: "tickets", label: "Tickets", icon: HelpCircle },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSubTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium font-sans transition-all cursor-pointer ${
                  activeSubTab === tab.id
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

      {orders.length === 0 ? (
        <div className="text-center py-20 bg-white dark:bg-neutral-950 rounded-3xl border border-neutral-200 dark:border-neutral-900">
          <FileText size={48} className="mx-auto text-neutral-300 mb-4 animate-bounce" />
          <h3 className="font-sans font-bold text-lg text-neutral-900 dark:text-white">No active orders found</h3>
          <p className="text-xs text-neutral-500 max-w-sm mx-auto mt-2">
            You haven't booked any custom builds yet. Open our interactive AI Project Builder on the navbar to configure your specifications.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Sidebar selectors */}
          <div className="lg:col-span-3 space-y-4">
            <span className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest pl-2">Select Active Build</span>
            {orders.map((o) => (
              <button
                key={o.id}
                onClick={() => setSelectedOrder(o)}
                className={`w-full text-left p-4 rounded-2xl border transition-all ${
                  selectedOrder?.id === o.id
                    ? "border-blue-500 bg-blue-500/[0.02] dark:bg-blue-500/[0.04]"
                    : "border-neutral-200 dark:border-neutral-900 hover:border-neutral-300 dark:hover:border-neutral-800 bg-white dark:bg-neutral-950"
                }`}
              >
                <span className="block text-[9px] font-mono text-neutral-400 uppercase tracking-wider">{o.id}</span>
                <span className="block font-sans font-bold text-sm text-neutral-950 dark:text-white mt-1 truncate">{o.title}</span>
                <span className="inline-flex items-center gap-1.5 mt-2.5 text-[10px] font-mono text-neutral-500">
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    o.status === "Completed" ? "bg-emerald-500" : o.status === "Pending Verification" ? "bg-amber-500" : "bg-blue-500"
                  }`}></span>
                  {o.status}
                </span>
              </button>
            ))}
          </div>

          {/* Right Main sub-tab container */}
          <div className="lg:col-span-9 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 rounded-3xl p-6 sm:p-8 shadow-sm">
            {selectedOrder && (
              <>
                {/* 1. Projects Progress tab */}
                {activeSubTab === "projects" && (
                  <div className="space-y-8 animate-fade-in">
                    
                    {/* Payment received Banner showing status */}
                    {selectedOrder.status !== "Awaiting Advance" && (
                      <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 p-4 rounded-2xl flex items-center gap-3 text-xs">
                        <CheckCircle size={18} className="animate-pulse flex-shrink-0" />
                        <div>
                          <strong>✅ PAYMENT RECEIVED & RECONCILED:</strong> The advance deposit has been successfully verified. Staging environment spun, database synchronized, and developers allocated.
                        </div>
                      </div>
                    )}

                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-xs font-mono text-neutral-400">{selectedOrder.id}</span>
                        <h3 className="font-sans font-bold text-xl text-neutral-900 dark:text-white mt-1">{selectedOrder.title}</h3>
                        <p className="text-xs text-neutral-500 mt-2 font-sans">{selectedOrder.description}</p>
                      </div>
                      <span className="text-xs font-mono px-3 py-1 bg-blue-500/10 text-blue-500 border border-blue-500/20 rounded-full">
                        {selectedOrder.status}
                      </span>
                    </div>

                    <hr className="border-neutral-100 dark:border-neutral-900" />

                    {/* Highly Visual Apple Style Progress Tracker Timeline */}
                    <div>
                      <h4 className="text-xs font-mono uppercase text-neutral-400 mb-6">Interactive Milestone Timeline</h4>
                      <div className="relative">
                        {/* Connecting Line */}
                        <div className="absolute left-4 top-2 bottom-2 w-0.5 bg-neutral-200 dark:bg-neutral-800"></div>

                        {/* Staged Milestones */}
                        {[
                          { step: 1, label: "Concept Scoped & Approved", desc: "Specifications parsed and analyzed by Vaster AI core system design protocols.", complete: true },
                          { step: 2, label: "Mobilization Deposit Verified (Rupees)", desc: "Verify initial 30% pro-forma advance payment received.", complete: selectedOrder.status !== "Awaiting Advance" && selectedOrder.status !== "Draft" },
                          { step: 3, label: "Server-side & API Core Assembly", desc: "Compiling full-stack Express schemas, database models, and Gemini API logic.", complete: selectedOrder.status === "In Progress" || selectedOrder.status === "Testing" || selectedOrder.status === "Completed" },
                          { step: 4, label: "Responsive UI & Staging Deployment", desc: "Publishing responsive layouts onto private high-fidelity web sandbox preview.", complete: selectedOrder.status === "Testing" || selectedOrder.status === "Completed" },
                          { step: 5, label: "Commercial Handover & Release", desc: "Pen testing completed. Transition files, export invoice, and source code transfer.", complete: selectedOrder.status === "Completed" }
                        ].map((m) => (
                          <div key={m.step} className="relative flex gap-6 mb-8 last:mb-0">
                            <div className={`w-8 h-8 rounded-full border flex items-center justify-center z-10 font-mono text-xs ${
                              m.complete
                                ? "bg-blue-500 text-white border-blue-500 shadow-sm"
                                : "bg-white dark:bg-neutral-950 text-neutral-400 border-neutral-200 dark:border-neutral-800"
                            }`}>
                              {m.complete ? <Check size={14} /> : m.step}
                            </div>
                            <div className="flex-1">
                              <h5 className={`font-sans font-bold text-sm ${m.complete ? "text-neutral-900 dark:text-white" : "text-neutral-400"}`}>
                                {m.label}
                              </h5>
                              <p className="text-xs text-neutral-500 dark:text-neutral-400 leading-normal mt-1">
                                {m.desc}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Download Proposal Panel */}
                    <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900/40 border border-neutral-100 dark:border-neutral-900/60 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                      <div>
                        <h4 className="font-sans font-bold text-sm text-neutral-950 dark:text-white">AI-Generated Architectural Proposal</h4>
                        <p className="text-xs text-neutral-500 mt-1">
                          Our Gemini AI has compiled a tailored technical proposal highlighting architecture choices, DB schema rules, and sprint timelines.
                        </p>
                      </div>
                      <button
                        onClick={async () => {
                          try {
                            const res = await fetch("/api/gemini/proposal", {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({ order: selectedOrder })
                            });
                            if (res.ok) {
                              const data = await res.json();
                              const blob = new Blob([data.proposal], { type: "text/markdown" });
                              const url = URL.createObjectURL(blob);
                              const link = document.createElement("a");
                              link.href = url;
                              link.download = `WarDev_Technical_Proposal_${selectedOrder.id}.md`;
                              link.click();
                            }
                          } catch (err) {
                            alert("Proposal generator endpoint error, fallback.");
                          }
                        }}
                        className="flex items-center gap-1.5 px-4 py-2 bg-neutral-900 hover:bg-neutral-800 text-white text-xs font-mono rounded-xl border border-neutral-800"
                      >
                        <Download size={12} />
                        Get MD Proposal
                      </button>
                    </div>
                  </div>
                )}

                {/* 2. Invoices & Payments tab */}
                {activeSubTab === "invoices" && (
                  <div className="space-y-6">
                    <h3 className="font-sans font-bold text-lg text-neutral-900 dark:text-white">Invoices & Payment Gateways</h3>
                    <p className="text-xs text-neutral-500">
                      Standard payment breakdown of mobilizations deposit, sprint milestones, and final handovers. Check active invoice sheet below to complete transfer securely.
                    </p>

                    <div className="space-y-4">
                      {selectedOrder.invoices.map((inv) => (
                        <div key={inv.id} className="p-5 rounded-2xl border border-neutral-100 dark:border-neutral-900 bg-white dark:bg-neutral-950/40 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                          <div className="flex items-start gap-3">
                            <div className="p-3 bg-neutral-100 dark:bg-neutral-900 rounded-xl text-neutral-600">
                              <FileText size={18} />
                            </div>
                            <div>
                              <span className="text-[10px] font-mono text-neutral-400 block uppercase">{inv.id}</span>
                              <span className="font-sans font-bold text-sm text-neutral-900 dark:text-white block mt-0.5">{inv.description}</span>
                              <span className="text-[10px] font-mono text-neutral-500 mt-1 block">Due: {inv.dueDate}</span>
                            </div>
                          </div>

                          <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                            <div>
                              <span className="block text-[10px] font-mono text-neutral-400 text-right uppercase">Amount</span>
                              <span className="text-base font-extrabold font-sans text-blue-500">₹{inv.amount.toLocaleString('en-IN')}</span>
                            </div>

                            <div className="flex items-center gap-2">
                              {inv.status === "Paid" ? (
                                <span className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 text-xs font-mono rounded-full">
                                  <Check size={12} /> Paid
                                </span>
                              ) : inv.status === "Sent" ? (
                                <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-500/10 text-amber-500 border border-amber-500/20 text-xs font-mono rounded-full">
                                  Pending Review
                                </span>
                              ) : (
                                <button
                                  onClick={() => { setSelectedInvoice(inv); }}
                                  className="px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-mono font-medium hover:bg-blue-505"
                                >
                                  Process Pay
                                </button>
                              )}
                              <button
                                onClick={() => handleDownloadInvoice(inv)}
                                className="p-2 border border-neutral-200 dark:border-neutral-800 rounded-xl text-neutral-600 dark:text-neutral-400 hover:bg-neutral-50"
                                title="Download invoice TXT"
                              >
                                <Download size={14} />
                              </button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Pay modal sheet */}
                    {selectedInvoice && (
                      <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4">
                        <div className="relative w-full max-w-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 p-6 sm:p-8 rounded-3xl shadow-2xl">
                          <button
                            onClick={() => setSelectedInvoice(null)}
                            className="absolute top-6 right-6 text-neutral-400 hover:text-black dark:hover:text-white"
                          >
                            ✕
                          </button>

                          <h3 className="font-sans font-extrabold text-xl text-neutral-950 dark:text-white">UPI Pay Gateway Portal</h3>
                          <p className="text-xs text-neutral-500 mt-1 font-sans">Invoice Ref: {selectedInvoice.id} • Payable Amount: ₹{selectedInvoice.amount.toLocaleString('en-IN')}</p>

                          <hr className="my-5 border-neutral-100 dark:border-neutral-900" />

                          {paymentSubmitted ? (
                            <div className="text-center py-8 space-y-3">
                              <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center justify-center mx-auto text-xl">
                                ✓
                              </div>
                              <h4 className="font-sans font-bold text-neutral-900 dark:text-white text-sm">Payment Screenshot Submitted!</h4>
                              <p className="text-xs text-neutral-500 max-w-xs mx-auto">
                                Our admin verification desk has been alerted. This deposit will be reconciled on your timeline shortly.
                              </p>
                            </div>
                          ) : (
                            <form onSubmit={handlePaymentSubmit} className="space-y-4">
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-3">
                                  <span className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest">Option 1: Scan UPI QR</span>
                                  <div className="bg-neutral-100 dark:bg-neutral-900 p-2 rounded-2xl w-fit mx-auto border border-neutral-200 dark:border-neutral-800">
                                    <img
                                      src={upiSettings.qrCodeUrl}
                                      alt="UPI Payment QR Code"
                                      className="w-36 h-36 rounded-lg"
                                      referrerPolicy="no-referrer"
                                    />
                                  </div>
                                  <div className="text-center">
                                    <span className="text-[10px] text-neutral-400 block">UPI ID:</span>
                                    <span className="text-xs font-mono font-bold text-neutral-900 dark:text-white">{upiSettings.upiId}</span>
                                  </div>
                                </div>

                                <div className="space-y-4 border-l border-neutral-100 dark:border-neutral-900 pl-4">
                                  <span className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest">Option 2: Bank Transfer</span>
                                  <div className="space-y-1 text-xs">
                                    <p className="text-neutral-500">Beneficiary Name:</p>
                                    <p className="font-sans font-bold text-neutral-900 dark:text-white text-xs">{upiSettings.bankAccountName}</p>
                                    <p className="text-neutral-500 mt-2">Account Number:</p>
                                    <p className="font-mono text-neutral-900 dark:text-white font-bold">{upiSettings.bankAccountNumber}</p>
                                    <p className="text-neutral-500 mt-2">IFSC Code:</p>
                                    <p className="font-mono text-blue-500 font-bold">{upiSettings.bankIFSC}</p>
                                  </div>
                                </div>
                              </div>

                              <hr className="border-neutral-100 dark:border-neutral-900" />

                              <div className="space-y-3">
                                <span className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest">Submit Transaction Reference</span>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                  <div>
                                    <label className="block text-[10px] text-neutral-400 mb-1 font-mono">UTR / Transaction Number</label>
                                    <input
                                      type="text"
                                      required
                                      placeholder="12-digit UPI UTR"
                                      value={utrNumber}
                                      onChange={(e) => setUtrNumber(e.target.value)}
                                      className="w-full px-3 py-1.5 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 rounded-lg text-xs"
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-[10px] text-neutral-400 mb-1 font-mono">Upload Transfer Receipt</label>
                                    <input
                                      type="file"
                                      accept="image/*"
                                      onChange={handleUploadScreenshot}
                                      className="w-full text-[10px] text-neutral-500 file:mr-2 file:py-1 file:px-2 file:rounded-lg file:border file:border-neutral-200 file:bg-white file:text-neutral-700"
                                    />
                                  </div>
                                </div>
                              </div>

                              <button
                                type="submit"
                                className="w-full py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-medium mt-4 cursor-pointer"
                              >
                                Submit for Verification
                              </button>
                            </form>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* 3. Live Client Chat tab */}
                {activeSubTab === "chat" && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center border-b border-neutral-100 dark:border-neutral-900 pb-3">
                      <h3 className="font-sans font-bold text-lg text-neutral-900 dark:text-white font-sans">Active Chat with Project Manager</h3>
                      <span className="text-[10px] font-mono text-neutral-400 bg-neutral-100 dark:bg-neutral-900 px-2 py-1 rounded">
                        Live Response Active
                      </span>
                    </div>

                    {/* Chat box */}
                    <div className="h-96 overflow-y-auto border border-neutral-100 dark:border-neutral-900 bg-neutral-50 dark:bg-neutral-950 p-4 rounded-2xl space-y-3">
                      {selectedOrder.chat.length === 0 ? (
                        <div className="text-center py-20 text-neutral-400 text-xs">
                          No messages yet. Type below to consult our engineers.
                        </div>
                      ) : (
                        selectedOrder.chat.map((msg) => (
                          <div
                            key={msg.id}
                            className={`flex ${msg.sender === "customer" ? "justify-end" : "justify-start"}`}
                          >
                            <div className={`p-3.5 rounded-2xl max-w-[80%] text-xs font-sans ${
                              msg.sender === "customer"
                                ? "bg-blue-600 text-white rounded-br-none"
                                : msg.sender === "admin"
                                ? "bg-white dark:bg-neutral-900 text-neutral-950 dark:text-white rounded-bl-none border border-neutral-200 dark:border-neutral-800"
                                : "bg-neutral-100 dark:bg-neutral-900/60 text-neutral-800 dark:text-neutral-200 rounded-bl-none italic"
                            }`}>
                              <span className="block text-[9px] font-mono text-neutral-400 mb-1 uppercase font-semibold">
                                {msg.sender === "customer" ? "You" : msg.sender === "admin" ? "PM Admin" : "System Assistant"}
                              </span>
                              <p className="leading-relaxed whitespace-pre-line">{msg.text}</p>
                              <span className="block text-[8px] font-mono text-neutral-400 text-right mt-1">
                                {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </span>
                            </div>
                          </div>
                        ))
                      )}
                    </div>

                    {/* Send input */}
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Ask for updates, submit files description, or propose tweaks..."
                        value={chatInput}
                        onChange={(e) => setChatInput(e.target.value)}
                        onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                        className="flex-1 px-4 py-2 text-xs border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 rounded-lg text-neutral-900 dark:text-white focus:outline-none"
                      />
                      <button
                        onClick={handleSendMessage}
                        disabled={!chatInput.trim()}
                        className="p-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg transition-colors disabled:opacity-50 cursor-pointer"
                      >
                        <Send size={16} />
                      </button>
                    </div>
                  </div>
                )}

                {/* 4. Support Tickets tab */}
                {activeSubTab === "tickets" && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-center">
                      <h3 className="font-sans font-bold text-lg text-neutral-900 dark:text-white">Customer Support Tickets</h3>
                      <button
                        onClick={() => setShowNewTicketForm(!showNewTicketForm)}
                        className="px-3 py-1.5 bg-blue-600 hover:bg-blue-505 text-white rounded-xl text-xs font-mono font-medium"
                      >
                        {showNewTicketForm ? "Cancel Ticket" : "File Ticket"}
                      </button>
                    </div>

                    {showNewTicketForm && (
                      <form onSubmit={handleCreateTicket} className="p-5 rounded-2xl border border-blue-500/20 bg-blue-500/[0.01] space-y-4">
                        <div>
                          <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">Subject</label>
                          <input
                            type="text"
                            required
                            placeholder="e.g., Assistance linking DNS mapping with Vercel"
                            value={newTicketSubject}
                            onChange={(e) => setNewTicketSubject(e.target.value)}
                            className="w-full px-3 py-1.5 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 rounded-lg text-xs"
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono uppercase text-neutral-400 mb-1">Detailed Description</label>
                          <textarea
                            required
                            placeholder="State your operational issues or bugs..."
                            value={newTicketDesc}
                            onChange={(e) => setNewTicketDesc(e.target.value)}
                            className="w-full h-24 px-3 py-1.5 border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 rounded-lg text-xs"
                          ></textarea>
                        </div>
                        <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-mono font-medium">
                          Submit Support Ticket
                        </button>
                      </form>
                    )}

                    <div className="space-y-4">
                      {tickets.map((t) => (
                        <div key={t.id} className="p-5 rounded-2xl border border-neutral-100 dark:border-neutral-900 bg-white dark:bg-neutral-950/40">
                          <div className="flex justify-between items-start">
                            <div>
                              <span className="text-[9px] font-mono text-neutral-400">{t.id} • {new Date(t.createdAt).toLocaleDateString()}</span>
                              <h4 className="font-sans font-bold text-sm text-neutral-900 dark:text-white mt-1">{t.subject}</h4>
                              <p className="text-xs text-neutral-500 mt-1">{t.description}</p>
                            </div>
                            <span className={`text-[10px] font-mono px-2.5 py-1 rounded-full border ${
                              t.status === "Closed"
                                ? "bg-neutral-100 dark:bg-neutral-900 text-neutral-500"
                                : "bg-blue-500/10 text-blue-500 border-blue-500/20"
                            }`}>
                              {t.status}
                            </span>
                          </div>

                          {/* Responses log */}
                          {t.responses.length > 0 && (
                            <div className="mt-4 pt-4 border-t border-neutral-100 dark:border-neutral-900 space-y-3">
                              {t.responses.map((resp) => (
                                <div key={resp.id} className="p-3 bg-neutral-50 dark:bg-neutral-900 rounded-xl text-xs">
                                  <span className="font-bold text-blue-500">{resp.sender === "admin" ? "Staff" : "You"}:</span>
                                  <p className="mt-1 text-neutral-600 dark:text-neutral-400 leading-normal">{resp.text}</p>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
