import { useState } from "react";
import { ArrowUpRight, Sparkles, X, Code, Smartphone, Monitor, Database } from "lucide-react";

interface CaseStudy {
  id: string;
  title: string;
  category: "Website" | "App" | "Software" | "Case Study";
  client: string;
  image: string;
  tags: string[];
  challenge: string;
  solution: string;
  techStack: string[];
  outcome: string;
  description: string;
}

export default function Portfolio() {
  const [selectedCase, setSelectedCase] = useState<CaseStudy | null>(null);

  const projects: CaseStudy[] = [
    {
      id: "cs-1",
      title: "Zephyr SaaS Analytics Portal",
      category: "Case Study",
      client: "Zephyr Corp (San Francisco)",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80",
      tags: ["Next.js", "Express", "D3.js", "PostgreSQL"],
      description: "An elegant, high-throughput business metrics dashboard rendering complex server-side telemetry in real-time.",
      challenge: "Zephyr required an analytics suite that could aggregate over 5,000 live operations data points per second and display them in high-fidelity graphs without introducing browser lag.",
      solution: "We engineered a full-stack dashboard utilizing a Node.js caching tier and custom canvas-based charting libraries to optimize state rendering. Row-level locks in PostgreSQL ensured isolated multi-tenant records.",
      techStack: ["Next.js 14", "TypeScript", "Tailwind CSS", "Express API", "D3.js", "Redis Cache"],
      outcome: "Aggregated rendering delays decreased by 94%, with zero reports of browser freeze. Client successfully locked in ₹20 Crore in Series A funding using our prototype."
    },
    {
      id: "cs-2",
      title: "Atlas Fintech App",
      category: "App",
      client: "Atlas Payments Ltd (Mumbai)",
      image: "https://images.unsplash.com/photo-1563013544-824ae1d704d3?auto=format&fit=crop&w=800&q=80",
      tags: ["React Native", "Node.js", "UPI Pay", "Razorpay"],
      description: "Tactile mobile banking application with instant peer-to-peer UPI scanning payments and automatic expense analytics.",
      challenge: "Processing cross-app redirect links for UPI intent flows on both older Android and iOS devices created friction, leading to a 34% checkout dropoff.",
      solution: "We compiled a native intent routing engine which instantly triggers Google Pay, PhonePe, and Paytm. Also integrated an OCR-based bank card scanner on-device.",
      techStack: ["React Native", "TypeScript", "Node.js", "UPI Deep Integration", "Cloudinary SDK", "Express"],
      outcome: "Completed transaction speeds improved by 3.2 seconds on average. Checkout dropoffs plummeted from 34% to a record low of 2.1%."
    },
    {
      id: "cs-3",
      title: "Genesis Medical AI Indexer",
      category: "Software",
      client: "Genesis Health Network",
      image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80",
      tags: ["React Electron", "Gemini API", "Pinecone", "Express"],
      description: "AI-powered clinical notes organizer that categorizes records and generates structured ICD-10 medical billing logs.",
      challenge: "Doctors spent over 4 hours daily manually mapping medical prose to standard ICD-10 compliance formats, delaying reimbursement cycles.",
      solution: "We integrated a server-side Gemini 3.5 LLM pipeline. It parses unformatted clinical notes, extracts diagnosis tokens, and runs a semantic vector lookup to find exact ICD compliance codes.",
      techStack: ["React Desktop (Electron)", "TypeScript", "Node.js Server", "Gemini 3.5 Flash", "Pinecone Vector DB"],
      outcome: "Mapping time reduced from 4 hours to 8 seconds per file. Genesis billing departments reported a 28% increase in weekly insurance approvals."
    },
    {
      id: "cs-4",
      title: "Nova Fashion E-Commerce",
      category: "Website",
      client: "Nova Retail Group (Tokyo)",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80",
      tags: ["Vite React", "PostgreSQL", "Stripe API", "SEO Engine"],
      description: "Sub-second loading digital catalog featuring bespoke fluid scrolling grids and interactive fashion lookbooks.",
      challenge: "Slow initial load speeds on mobile web engines (over 4.5 seconds) were driving away organic mobile click traffic.",
      solution: "Implemented an aggressive CDN cache-control setup, custom lazy-loaded image pipelines, and optimized Postgres indexed catalog queries.",
      techStack: ["Vite React", "TypeScript", "Tailwind CSS", "Node.js", "PostgreSQL", "Stripe SDK", "AWS CloudFront"],
      outcome: "Initial mobile rendering time shrank to 0.7 seconds. Organic monthly checkout revenue rose by ₹1 Crore within the first quarter."
    }
  ];

  return (
    <section id="portfolio-section" className="py-20 bg-white dark:bg-neutral-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <h2 className="text-3xl sm:text-4xl font-sans font-bold text-neutral-950 dark:text-white tracking-tight">
              Elite Engineering Portfolio
            </h2>
            <p className="mt-4 text-sm text-neutral-600 dark:text-neutral-400">
              A curated showcase of live systems engineered by Warrior Developers. Tap on any card to explore the full technical case study and architectural solutions.
            </p>
          </div>
          <div className="mt-6 md:mt-0">
            <span className="text-xs font-mono px-3.5 py-1.5 rounded-full bg-neutral-100 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 text-neutral-700 dark:text-neutral-300">
              4 MASTERPIECES LIVE
            </span>
          </div>
        </div>

        {/* Project Grid */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedCase(project)}
              className="group cursor-pointer rounded-3xl border border-neutral-200 dark:border-neutral-900 overflow-hidden bg-neutral-50 dark:bg-neutral-900/20 hover:border-blue-500/20 hover:bg-neutral-50/50 dark:hover:bg-neutral-900/40 hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Image panel */}
                <div className="relative h-60 overflow-hidden bg-neutral-200 dark:bg-neutral-800">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/60 via-transparent to-transparent"></div>
                  
                  {/* Category Pill */}
                  <span className="absolute top-4 left-4 text-[10px] font-mono tracking-wider uppercase font-bold px-2.5 py-1 rounded-md bg-black/60 text-white backdrop-blur-md">
                    {project.category}
                  </span>

                  <span className="absolute bottom-4 right-4 p-2 rounded-full bg-white/10 text-white backdrop-blur-md hover:bg-white hover:text-black transition-all">
                    <ArrowUpRight size={16} />
                  </span>
                </div>

                <div className="p-8">
                  <span className="text-[10px] font-mono text-neutral-400 block uppercase tracking-wider">
                    {project.client}
                  </span>
                  <h3 className="mt-2 text-2xl font-sans font-bold text-neutral-900 dark:text-white leading-tight">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-400 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>
              </div>

              {/* Tags footer */}
              <div className="px-8 pb-8 flex flex-wrap gap-1.5">
                {project.tags.map((tag, idx) => (
                  <span
                    key={idx}
                    className="text-[9px] font-mono px-2 py-1 rounded bg-neutral-100 dark:bg-neutral-900 text-neutral-600 dark:text-neutral-400 border border-neutral-200 dark:border-neutral-800"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Case Study Modal */}
        {selectedCase && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-neutral-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="relative w-full max-w-4xl rounded-3xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-950 p-6 sm:p-10 shadow-2xl max-h-[90vh] overflow-y-auto">
              {/* Close btn */}
              <button
                onClick={() => setSelectedCase(null)}
                className="absolute top-6 right-6 p-2 rounded-full border border-neutral-200 dark:border-neutral-800 text-neutral-500 hover:text-neutral-950 dark:hover:text-white"
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-2 text-blue-500 text-xs font-mono uppercase tracking-wider">
                <Sparkles size={12} />
                Full Engineering Blueprint Case Study
              </div>

              <h3 className="mt-4 text-3xl font-sans font-extrabold text-neutral-950 dark:text-white leading-tight">
                {selectedCase.title}
              </h3>
              <p className="mt-1.5 text-xs font-mono text-neutral-400">
                Developed for: {selectedCase.client}
              </p>

              <hr className="my-6 border-neutral-100 dark:border-neutral-900" />

              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Details column */}
                <div className="md:col-span-2 space-y-6">
                  <div>
                    <h4 className="text-xs font-mono uppercase text-neutral-400 tracking-wider">The Operational Challenge</h4>
                    <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed font-sans">
                      {selectedCase.challenge}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono uppercase text-neutral-400 tracking-wider">Our Architectural Solution</h4>
                    <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed font-sans">
                      {selectedCase.solution}
                    </p>
                  </div>

                  <div>
                    <h4 className="text-xs font-mono uppercase text-neutral-400 tracking-wider">Project Outcome</h4>
                    <p className="mt-2 text-sm text-neutral-700 dark:text-neutral-300 leading-relaxed font-sans">
                      {selectedCase.outcome}
                    </p>
                  </div>
                </div>

                {/* Tech specifications sidebar */}
                <div className="p-6 rounded-2xl bg-neutral-50 dark:bg-neutral-900/50 border border-neutral-200 dark:border-neutral-900/80 h-fit space-y-4">
                  <div>
                    <span className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest">Category</span>
                    <span className="text-sm font-sans font-bold text-neutral-900 dark:text-white">{selectedCase.category}</span>
                  </div>

                  <div>
                    <span className="block text-[10px] font-mono text-neutral-400 uppercase tracking-widest">Technologies Stack</span>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {selectedCase.techStack.map((tech, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-black text-neutral-700 dark:text-neutral-300 border border-neutral-200 dark:border-neutral-800"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-neutral-200 dark:border-neutral-800">
                    <span className="text-[10px] text-neutral-400 block font-sans">
                      Want to build something similar? Configure your customized specifications inside our AI Project Builder in less than 60 seconds.
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
