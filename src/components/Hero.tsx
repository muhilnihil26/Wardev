import { ArrowRight, Sparkles, Code, Smartphone, Cpu, ShieldCheck } from "lucide-react";

interface HeroProps {
  onStartBuilder: () => void;
  onExplorePortfolio: () => void;
}

export default function Hero({ onStartBuilder, onExplorePortfolio }: HeroProps) {
  return (
    <div className="relative overflow-hidden pt-16 pb-24 sm:pt-20 sm:pb-32 dark:bg-neutral-950 transition-colors duration-300">
      {/* Decorative cosmic glow for dark mode */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[350px] bg-blue-500/10 dark:bg-blue-500/20 rounded-full blur-[120px] dark:opacity-30"></div>
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[250px] bg-cyan-500/10 dark:bg-cyan-500/10 rounded-full blur-[100px] dark:opacity-20"></div>
        
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:14px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Warrior developers badge */}
        <div className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-mono font-semibold bg-blue-500/10 text-blue-500 border border-blue-500/20 mb-8 tracking-wider uppercase animate-fade-in">
          <Sparkles size={12} className="animate-spin" style={{ animationDuration: "3s" }} />
          Warrior Developers Present
        </div>

        {/* Primary Headline */}
        <h1 className="text-4xl sm:text-6xl lg:text-7xl font-sans font-extrabold tracking-tight text-neutral-950 dark:text-white leading-none max-w-5xl mx-auto">
          War.Dev <br className="sm:hidden" />
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-neutral-950 via-blue-600 to-cyan-500 dark:from-white dark:via-neutral-100 dark:to-neutral-400">
            Build Beyond Limits
          </span>
        </h1>

        {/* Supporting description */}
        <p className="mt-6 text-lg sm:text-xl text-neutral-600 dark:text-neutral-400 max-w-3xl mx-auto leading-relaxed font-sans">
          The elite product engineering studio. We combine world-class design with high-end tech stacks to craft websites, mobile apps, and custom AI systems that define industry standards.
        </p>

        {/* Dynamic CTA */}
        <div className="mt-10 flex flex-col sm:flex-row justify-center items-center gap-4">
          <button
            onClick={onStartBuilder}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 dark:bg-white dark:text-black dark:hover:bg-neutral-200 shadow-lg shadow-blue-500/10 dark:shadow-none hover:-translate-y-0.5 active:translate-y-0 transition-all cursor-pointer"
            id="hero-cta-builder"
          >
            <Sparkles size={15} />
            Launch Vaster AI Studio
          </button>
          <button
            onClick={onExplorePortfolio}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-8 py-3.5 rounded-xl text-sm font-semibold border border-neutral-300 dark:border-neutral-800 text-neutral-800 dark:text-neutral-200 hover:bg-neutral-50 dark:hover:bg-neutral-900 transition-all cursor-pointer"
            id="hero-cta-portfolio"
          >
            Browse Masterpieces
            <ArrowRight size={14} />
          </button>
        </div>

        {/* Visual Bento Grid Highlight Features */}
        <div className="mt-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
          <div className="p-6 rounded-2xl border border-neutral-200/60 dark:border-neutral-900/60 bg-white/40 dark:bg-neutral-950/40 backdrop-blur-sm hover:border-blue-500/20 hover:bg-blue-500/[0.01] transition-all group duration-300">
            <div className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
              <Code size={20} />
            </div>
            <h3 className="mt-4 font-sans font-bold text-base text-neutral-900 dark:text-white">Supreme Engineering</h3>
            <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
              We leverage clean TypeScript, compiled Express architectures, and highly optimized database modeling for unbeatable speeds.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-neutral-200/60 dark:border-neutral-900/60 bg-white/40 dark:bg-neutral-950/40 backdrop-blur-sm hover:border-blue-500/20 hover:bg-blue-500/[0.01] transition-all group duration-300">
            <div className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
              <Smartphone size={20} />
            </div>
            <h3 className="mt-4 font-sans font-bold text-base text-neutral-900 dark:text-white">Immersive Layouts</h3>
            <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Delivering high-end responsive experiences optimized for desktop precision and tactile fluid mobile touch.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-neutral-200/60 dark:border-neutral-900/60 bg-white/40 dark:bg-neutral-950/40 backdrop-blur-sm hover:border-blue-500/20 hover:bg-blue-500/[0.01] transition-all group duration-300">
            <div className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
              <Cpu size={20} />
            </div>
            <h3 className="mt-4 font-sans font-bold text-base text-neutral-900 dark:text-white">Vaster AI-Powered</h3>
            <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Automated smart requirement gathering, technical blueprint generation, and live interactive milestones mapping.
            </p>
          </div>

          <div className="p-6 rounded-2xl border border-neutral-200/60 dark:border-neutral-900/60 bg-white/40 dark:bg-neutral-950/40 backdrop-blur-sm hover:border-blue-500/20 hover:bg-blue-500/[0.01] transition-all group duration-300">
            <div className="w-10 h-10 rounded-xl bg-neutral-100 dark:bg-neutral-900 flex items-center justify-center text-blue-500 group-hover:scale-110 transition-transform">
              <ShieldCheck size={20} />
            </div>
            <h3 className="mt-4 font-sans font-bold text-base text-neutral-900 dark:text-white font-sans">Enterprise Security</h3>
            <p className="mt-2 text-xs text-neutral-500 dark:text-neutral-400 leading-relaxed">
              Zero-trust architecture, secure encrypted channels, and bulletproof payment gateways like UPI, Razorpay and Stripe.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
