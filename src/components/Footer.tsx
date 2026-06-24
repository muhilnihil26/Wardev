import { Terminal, Shield, Sparkles, Heart } from "lucide-react";

interface FooterProps {
  onNavigate: (section: "hero" | "services" | "portfolio" | "pricing" | "builder" | "dashboard" | "admin" | "faq" | "contact") => void;
}

export default function Footer({ onNavigate }: FooterProps) {
  return (
    <footer className="bg-neutral-950 text-white border-t border-neutral-900 py-16 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          {/* Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center gap-2">
              <Terminal size={22} className="text-blue-500" />
              <span className="font-sans font-extrabold text-xl tracking-tight">War.Dev</span>
            </div>
            <p className="text-xs text-neutral-500 leading-relaxed font-sans">
              Elite design and high-end server architectures engineered by Warrior Developers. Speed and style uncompromised.
            </p>
            <div className="text-[10px] text-neutral-600 space-y-1">
              <p>Email: build@war.dev</p>
              <p>Developer Logs Desk: +91 98765 43210</p>
            </div>
          </div>

          {/* Sprints Menu */}
          <div>
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-blue-500 font-bold mb-4">Core Sections</h4>
            <ul className="space-y-2.5 text-xs text-neutral-400 font-sans">
              <li>
                <button onClick={() => onNavigate("hero")} className="hover:text-white transition-colors cursor-pointer">
                  Hero Launchpad
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("services")} className="hover:text-white transition-colors cursor-pointer">
                  Developer Sprints
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("portfolio")} className="hover:text-white transition-colors cursor-pointer">
                  Masterpiece Portfolio
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("builder")} className="hover:text-white transition-colors cursor-pointer">
                  AI Requirement Builder
                </button>
              </li>
            </ul>
          </div>

          {/* Quick Support Admin */}
          <div>
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-blue-500 font-bold mb-4">Client Portals</h4>
            <ul className="space-y-2.5 text-xs text-neutral-400 font-sans">
              <li>
                <button onClick={() => onNavigate("dashboard")} className="hover:text-white transition-colors cursor-pointer">
                  Client Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("admin")} className="hover:text-white transition-colors cursor-pointer">
                  Admin Console
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("faq")} className="hover:text-white transition-colors cursor-pointer">
                  Logistics FAQ
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate("contact")} className="hover:text-white transition-colors cursor-pointer">
                  Direct PM Briefing
                </button>
              </li>
            </ul>
          </div>

          {/* Secure disclaimer terms */}
          <div className="space-y-3">
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-neutral-400 mb-4">Bulletproof Terms</h4>
            <div className="flex gap-2 items-start text-[10px] text-neutral-500 leading-relaxed font-sans">
              <Shield size={16} className="text-blue-500 flex-shrink-0 mt-0.5" />
              <p>
                All project estimates calculations generated via Gemini AI are subject to direct technical lead validation before final staging mobilization contracts are executed.
              </p>
            </div>
            <div className="text-[9px] text-neutral-600 font-mono">
              © {new Date().getFullYear()} War.Dev. Engineered by Warrior Developers. All rights reserved.
            </div>
          </div>
        </div>

        <hr className="my-10 border-neutral-900" />

        <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-mono text-neutral-500">
          <div className="flex items-center gap-1.5">
            <Sparkles size={11} className="text-cyan-500" />
            Built Beyond Limits in India
          </div>
          <div className="flex items-center gap-1">
            Made with <Heart size={10} className="text-blue-500 animate-pulse" /> for elite tech founders.
          </div>
        </div>
      </div>
    </footer>
  );
}
