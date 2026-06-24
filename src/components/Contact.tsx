import { useState } from "react";
import { Mail, Phone, MapPin, Send, CheckCircle, Sparkles } from "lucide-react";

export default function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !msg) return;

    try {
      // Trigger activity log or sim notification
      await fetch("/api/notify-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: "status_update",
          order: { id: "CONTACT", title: "General Consultation Inquiry", customer: { name, email, phone: "N/A" }, estimate: { cost: 0, timeline: "N/A" } },
          customMessage: `Client message received via general consultation contact form: "${msg}"`
        })
      });
    } catch (err) {
      console.warn("Contact log failed", err);
    }

    setSubmitted(true);
    setTimeout(() => {
      setName("");
      setEmail("");
      setMsg("");
      setSubmitted(false);
    }, 3000);
  };

  return (
    <section id="contact-section" className="py-20 bg-neutral-50 dark:bg-neutral-900/40 border-t border-neutral-200 dark:border-neutral-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Brief info */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="text-[10px] font-mono text-blue-500 tracking-wider uppercase font-bold">Direct Channels</span>
              <h2 className="mt-2 text-3xl font-sans font-extrabold text-neutral-950 dark:text-white tracking-tight">
                Architectural Consultation
              </h2>
              <p className="mt-4 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400 leading-relaxed font-sans">
                Prefer human dialogue? Fill in the brief parameters on the right to summon an elite sprint manager directly. No sales reps, straight systems engineers.
              </p>
            </div>

            <div className="space-y-4 pt-4">
              <div className="flex items-center gap-4 text-xs font-sans">
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 flex items-center justify-center text-blue-500">
                  <Mail size={16} />
                </div>
                <div>
                  <span className="block text-neutral-400 text-[10px] font-mono uppercase">Direct Inbox</span>
                  <span className="text-neutral-800 dark:text-neutral-200 font-semibold">build@war.dev</span>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs font-sans">
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 flex items-center justify-center text-blue-500">
                  <Phone size={16} />
                </div>
                <div>
                  <span className="block text-neutral-400 text-[10px] font-mono uppercase">Emergency Hotline</span>
                  <span className="text-neutral-800 dark:text-neutral-200 font-semibold">+91 98765 43210</span>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs font-sans">
                <div className="w-10 h-10 rounded-xl bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 flex items-center justify-center text-blue-500">
                  <MapPin size={16} />
                </div>
                <div>
                  <span className="block text-neutral-400 text-[10px] font-mono uppercase">Studio Coordinates</span>
                  <span className="text-neutral-800 dark:text-neutral-200 font-semibold">Tech Hub, Bangalore, India</span>
                </div>
              </div>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-7 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-900 rounded-3xl p-6 sm:p-8 shadow-sm">
            {submitted ? (
              <div className="text-center py-16 space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 flex items-center justify-center mx-auto">
                  <CheckCircle size={22} />
                </div>
                <h3 className="font-sans font-bold text-lg text-neutral-950 dark:text-white">Message Transmitted!</h3>
                <p className="text-xs text-neutral-500 max-w-sm mx-auto font-sans">
                  Your general consultation query was dispatched to our outbox. A technical lead will schedule a call shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Your Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Siddhesh"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-xs rounded-lg text-neutral-950 dark:text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Email Address</label>
                    <input
                      type="email"
                      required
                      placeholder="muhilsiddhesh.in@gmail.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-4 py-2 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-xs rounded-lg text-neutral-950 dark:text-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Propose Your Concepts / Queries</label>
                  <textarea
                    required
                    placeholder="Tell us about your active business bottlenecks, DNS links assistance, custom pricing tiers, or software ideas..."
                    value={msg}
                    onChange={(e) => setMsg(e.target.value)}
                    className="w-full h-36 px-4 py-2 border border-neutral-200 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900 text-xs rounded-lg text-neutral-950 dark:text-white focus:outline-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-medium rounded-xl flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Send size={12} />
                  Transmit Consultation Memo
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}
