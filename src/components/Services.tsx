import { Laptop, Smartphone, Monitor, Cpu, Layers, ShoppingBag, Terminal, Sparkles } from "lucide-react";

interface ServicesProps {
  onSelectService: (serviceType: string) => void;
}

export default function Services({ onSelectService }: ServicesProps) {
  const services = [
    {
      title: "Website Development",
      description: "Hyper-optimized marketing sites, custom portfolios, and heavy-duty web portals utilizing modern server-rendering framework setups.",
      startingPrice: 100000,
      timeline: "2-3 weeks",
      icon: Laptop,
      color: "from-blue-500 to-cyan-500",
      features: ["Custom Interactive React Engine", "Full SEO Auditing & Analytics", "Apple-style Typography Pairing"]
    },
    {
      title: "Mobile App Development",
      description: "Tactile, responsive native iOS and Android mobile platforms designed with high performance frames and smooth custom animations.",
      startingPrice: 200000,
      timeline: "4-6 weeks",
      icon: Smartphone,
      color: "from-blue-500 to-indigo-500",
      features: ["Native Swift & Kotlin standards", "Real-time Push Notifications", "Offline SQLite State Engine"]
    },
    {
      title: "Desktop Software Development",
      description: "High-concurrency standalone operating systems software compiled cleanly for macOS, Windows, and Linux environments.",
      startingPrice: 240000,
      timeline: "6-8 weeks",
      icon: Monitor,
      color: "from-emerald-500 to-teal-500",
      features: ["Multi-thread system performance", "Low-latency C++ / Electron runtimes", "Hardware integrations"]
    },
    {
      title: "AI Solutions",
      description: "Smart automation models, natural language conversational chat interfaces, data predictive indexers, and custom Gemini API systems.",
      startingPrice: 280000,
      timeline: "4-6 weeks",
      icon: Cpu,
      color: "from-violet-500 to-purple-500",
      features: ["Gemini LLM Prompt engineering", "Semantic database vector embedding", "Automated business processing"]
    },
    {
      title: "SaaS Platforms",
      description: "Robust multi-tenant subscription dashboards with secure client portals, tier management, automated invoicing, and stripe integrations.",
      startingPrice: 320000,
      timeline: "8-12 weeks",
      icon: Layers,
      color: "from-amber-500 to-orange-500",
      features: ["Row-level database separation", "Flexible recurring subscription tiers", "Full Admin Activity Analytics"]
    },
    {
      title: "E-Commerce Stores",
      description: "Conversion-centric digital retail storefronts featuring custom inventory managers, cart sync engines, and dynamic checkout routing.",
      startingPrice: 160000,
      timeline: "3-4 weeks",
      icon: ShoppingBag,
      color: "from-cyan-500 to-blue-500",
      features: ["Sub-second product catalog filter", "Stripe, Razorpay, & UPI payments", "Order processing notifications"]
    },
    {
      title: "Custom Software",
      description: "Bespoke, uncompromised technology blueprints developed from absolute scratch to resolve complex operational constraints.",
      startingPrice: 220000,
      timeline: "Flexible",
      icon: Terminal,
      color: "from-blue-500 to-cyan-500",
      features: ["Tailored technology choice", "Unbounded customization rules", "Priority engineering sprint logs"]
    }
  ];

  return (
    <section id="services-section" className="py-20 bg-neutral-50 dark:bg-neutral-900/40 border-y border-neutral-200 dark:border-neutral-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl sm:text-4xl font-sans font-bold text-neutral-950 dark:text-white tracking-tight">
            Our Development Sprints
          </h2>
          <p className="mt-4 text-sm sm:text-base text-neutral-600 dark:text-neutral-400">
            We focus strictly on the details. No cookie-cutter templates. Every product we compile is uniquely designed and built to outlive market trends.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={index}
                className="group relative flex flex-col justify-between p-8 rounded-3xl bg-white dark:bg-neutral-950 border border-neutral-200/80 dark:border-neutral-900/80 hover:border-blue-500/30 hover:shadow-xl hover:shadow-neutral-500/5 dark:hover:shadow-none transition-all duration-300"
              >
                <div>
                  {/* Icon Badge */}
                  <div className="inline-flex p-3 rounded-2xl bg-neutral-100 dark:bg-neutral-900 text-blue-600 group-hover:scale-110 transition-transform">
                    <IconComponent size={24} />
                  </div>

                  <h3 className="mt-6 text-xl font-sans font-bold text-neutral-900 dark:text-white">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Pricing and Timeline metadata */}
                  <div className="mt-6 flex items-center justify-between py-2 border-y border-neutral-100 dark:border-neutral-900/60">
                    <div>
                      <span className="block text-[10px] font-mono text-neutral-400 uppercase">Starting From</span>
                      <span className="text-sm font-sans font-extrabold text-neutral-950 dark:text-white">
                        ₹{service.startingPrice.toLocaleString('en-IN')}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="block text-[10px] font-mono text-neutral-400 uppercase">Est. Delivery</span>
                      <span className="text-xs font-mono text-neutral-900 dark:text-neutral-200">
                        {service.timeline}
                      </span>
                    </div>
                  </div>

                  {/* Core checklist items */}
                  <ul className="mt-6 space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-[11px] text-neutral-600 dark:text-neutral-400">
                        <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-4 border-t border-neutral-100 dark:border-neutral-900/60">
                  <button
                    onClick={() => onSelectService(service.title)}
                    className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-mono font-medium border border-neutral-200 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-all cursor-pointer"
                  >
                    <Sparkles size={12} className="text-blue-500" />
                    Configure in Builder
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
