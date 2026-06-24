import { useState } from "react";
import { ChevronDown, HelpCircle } from "lucide-react";

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: "How does the AI Project Builder compute estimates?",
      a: "Our custom server-side Gemini 3.5 analyzer parses your natural language requirements. It extracts critical technical specs (such as database structure, admin dashboard, auth requirements, and payment gateways), weighs them against our base software package engineering rates, and generates an exact commercial quotation breakdown and delivery timeline."
    },
    {
      q: "Is the UPI Scan QR code real?",
      a: "Yes! The UPI Scan QR code is generated dynamically using an active merchant URL protocol. When customers trigger a transaction, the app renders the merchant ID configured in the Admin Dashboard. Customers can scan the QR code using any UPI-compatible application (Google Pay, PhonePe, Paytm) to complete deposits."
    },
    {
      q: "How does the 30% advance deposit milestone operate?",
      a: "Once you launch and custom configure your project specifications, you proceed to the securing booking page. A 30% pro-forma advance invoice is compiled. Submitting the transfer reference (UTR) verifies the allocation and triggers our engineers to spin up your private staging repository."
    },
    {
      q: "Can I request code modifications during active sprints?",
      a: "Absolutely. You can open the client chat portal inside your Customer Dashboard to communicate specifications updates directly to our product managers, who can adapt features or deploy additional milestone invoices."
    },
    {
      q: "Who are Warrior Developers?",
      a: "Warrior Developers is an elite, zero-compromise product engineering studio specializing in high-concurrency Node/React web portals, desktop software compiled on clean Rust/Electron frameworks, and production-ready server-side AI integrations."
    }
  ];

  return (
    <section id="faq-section" className="py-20 bg-white dark:bg-neutral-950 border-t border-neutral-200 dark:border-neutral-900 transition-colors duration-300">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-sans font-bold text-neutral-950 dark:text-white tracking-tight">
            Frequently Answered Logistics
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-neutral-500 dark:text-neutral-400">
            Everything you need to know about our automated estimation workflow, payments reconciliation, and elite team delivery.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <div
              key={idx}
              className="border border-neutral-100 dark:border-neutral-900/60 bg-neutral-50/40 dark:bg-neutral-950/20 rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
                className="w-full flex items-center justify-between p-5 text-left transition-colors hover:bg-neutral-50 dark:hover:bg-neutral-900/20"
              >
                <span className="font-sans font-semibold text-sm text-neutral-900 dark:text-white flex items-center gap-2.5">
                  <HelpCircle size={15} className="text-blue-500" />
                  {faq.q}
                </span>
                <ChevronDown
                  size={16}
                  className={`text-neutral-400 transition-transform duration-300 ${openIndex === idx ? "rotate-180" : ""}`}
                />
              </button>

              <div
                className={`transition-all duration-300 overflow-hidden ${
                  openIndex === idx ? "max-h-56 border-t border-neutral-100 dark:border-neutral-900/40" : "max-h-0"
                }`}
              >
                <p className="p-5 text-xs text-neutral-600 dark:text-neutral-400 leading-relaxed font-sans">
                  {faq.a}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
