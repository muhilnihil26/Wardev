import { useState, useRef, useEffect } from "react";
import { Sparkles, MessageSquare, X, Send, Bot, ArrowRight, CornerDownLeft } from "lucide-react";

interface ChatLogItem {
  id: string;
  sender: "user" | "assistant";
  text: string;
  timestamp: string;
}

export default function AIAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatLogItem[]>([
    {
      id: "welcome",
      sender: "assistant",
      text: "Hello! I am the War.Dev Product Assistant, powered by Gemini. Ask me anything about our software sprint processes, estimating budgets, database choices, or technology recommendations.",
      timestamp: new Date().toISOString()
    }
  ]);
  const [inputVal, setInputVal] = useState("");
  const [loading, setLoading] = useState(false);
  
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim() || loading) return;

    const userMsg: ChatLogItem = {
      id: Math.random().toString(36).substring(2, 9),
      sender: "user",
      text: textToSend,
      timestamp: new Date().toISOString()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputVal("");
    setLoading(true);

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: messages.map((m) => ({
            role: m.sender === "user" ? "user" : "model",
            text: m.text
          }))
        })
      });

      if (response.ok) {
        const data = await response.json();
        const assistantMsg: ChatLogItem = {
          id: Math.random().toString(36).substring(2, 9),
          sender: "assistant",
          text: data.reply,
          timestamp: new Date().toISOString()
        };
        setMessages((prev) => [...prev, assistantMsg]);
      } else {
        throw new Error("API error");
      }
    } catch (err) {
      console.warn("Failing back to offline smart mock responder", err);
      // Smart Fallback Response based on keyword matching
      let reply = "I am currently analyzing your spec. To deploy your staging environment and verify custom specifications, please make sure to launch our AI Project Builder on the home screen.";
      const lower = textToSend.toLowerCase();
      if (lower.includes("price") || lower.includes("cost") || lower.includes("budget") || lower.includes("rate")) {
        reply = "Our starter Websites begin at ₹1,00,000. SaaS platforms start at ₹3,20,000, and mobile app packages around ₹2,00,000. Enter your specific descriptors in the AI Project Builder for an automated breakdown!";
      } else if (lower.includes("security") || lower.includes("pay") || lower.includes("upi") || lower.includes("stripe")) {
        reply = "We secure payments through real dynamic UPI scanning and secure bank transfers, or Stripe API. Clients upload screenshot receipts and verification UTR references to approve mobilization advances instantly.";
      } else if (lower.includes("tech") || lower.includes("stack") || lower.includes("postgres") || lower.includes("react")) {
        reply = "We compile all platforms with high-end React/Vite/Next structures on frontends, robust compiled Node/Express API architectures, and bulletproof PostgreSQL schemas for ultimate speed.";
      }

      setTimeout(() => {
        const assistantMsg: ChatLogItem = {
          id: Math.random().toString(36).substring(2, 9),
          sender: "assistant",
          text: reply,
          timestamp: new Date().toISOString()
        };
        setMessages((prev) => [...prev, assistantMsg]);
      }, 800);
    } finally {
      setLoading(false);
    }
  };

  const handleSuggestClick = (prompt: string) => {
    handleSendMessage(prompt);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Sparkle Bubble Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 px-4 py-3.5 rounded-full bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-2xl hover:scale-105 hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer relative group"
          id="floating-ai-bubble"
        >
          {/* Radial ring pulser */}
          <span className="absolute inset-0 rounded-full bg-blue-500/30 animate-ping pointer-events-none opacity-50"></span>
          
          <Sparkles size={16} className="animate-spin" style={{ animationDuration: "5s" }} />
          <span className="text-xs font-semibold font-mono tracking-wider uppercase">Consult AI</span>
        </button>
      )}

      {/* Slide out chat drawer */}
      {isOpen && (
        <div className="w-[360px] sm:w-[400px] h-[520px] rounded-3xl border border-neutral-200 dark:border-neutral-900 bg-white dark:bg-neutral-950 shadow-2xl overflow-hidden flex flex-col justify-between animate-fade-in">
          {/* Header */}
          <div className="bg-neutral-950 text-white p-4 flex items-center justify-between border-b border-neutral-900">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center text-white">
                <Bot size={16} />
              </div>
              <div>
                <span className="text-[9px] font-mono text-blue-500 block leading-none font-bold uppercase">War.Dev Assistant</span>
                <h4 className="font-sans font-bold text-sm mt-0.5">Gemini Co-Architect</h4>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full border border-neutral-900 hover:bg-neutral-900 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              <X size={14} />
            </button>
          </div>

          {/* Message scroll viewport */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-neutral-50 dark:bg-neutral-950/40">
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`p-3 rounded-2xl max-w-[85%] text-xs font-sans ${
                    m.sender === "user"
                      ? "bg-blue-600 text-white rounded-br-none shadow-sm"
                      : "bg-white dark:bg-neutral-900 text-neutral-950 dark:text-neutral-100 rounded-bl-none border border-neutral-200 dark:border-neutral-900"
                  }`}
                >
                  <p className="leading-relaxed whitespace-pre-line">{m.text}</p>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="p-3 rounded-2xl bg-white dark:bg-neutral-900 text-neutral-950 dark:text-neutral-200 rounded-bl-none border border-neutral-200 dark:border-neutral-900 flex items-center gap-1.5 text-xs font-sans">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: "0ms" }}></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: "150ms" }}></span>
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-bounce" style={{ animationDelay: "300ms" }}></span>
                </div>
              </div>
            )}
            <div ref={bottomRef}></div>
          </div>

          {/* Suggesters prompts */}
          {messages.length === 1 && (
            <div className="px-4 py-2 border-t border-neutral-100 dark:border-neutral-900 bg-neutral-50 dark:bg-neutral-950/20 space-y-1.5">
              <span className="block text-[9px] font-mono text-neutral-400 uppercase tracking-widest">ASK RECOMMENDATIONS:</span>
              <div className="flex flex-col gap-1">
                {[
                  "What tech stack do you recommend for SaaS?",
                  "Explain dynamic UPI scanning verification.",
                  "How fast can you build a delivery app?"
                ].map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSuggestClick(prompt)}
                    className="flex items-center justify-between text-left p-1.5 rounded text-[10px] text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-900 transition-colors cursor-pointer"
                  >
                    <span>{prompt}</span>
                    <ArrowRight size={10} className="text-blue-500" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Bottom input */}
          <div className="p-3 border-t border-neutral-100 dark:border-neutral-900 flex gap-2 items-center bg-white dark:bg-neutral-950">
            <input
              type="text"
              placeholder="Ask anything about software or pricing..."
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSendMessage(inputVal)}
              className="flex-1 bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <button
              onClick={() => handleSendMessage(inputVal)}
              disabled={!inputVal.trim() || loading}
              className="p-2 bg-blue-600 hover:bg-blue-500 disabled:bg-neutral-300 text-white rounded-xl transition-colors cursor-pointer"
            >
              <Send size={14} />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
