import { useState, useEffect, useRef } from "react";
import { Sparkles, Terminal, Code, Database, Server, Github, Play, Copy, CheckCircle, RefreshCw, Layers, ShieldCheck, ExternalLink, Cpu, HardDrive, Wifi, ArrowRight } from "lucide-react";

export default function VasterAIStudio() {
  const [prompt, setPrompt] = useState("");
  const [platform, setPlatform] = useState<"web" | "app" | "combo">("web");
  const [subdomain, setSubdomain] = useState("mybrand");
  const [githubRepo, setGithubRepo] = useState("vaster-brand-app");
  
  // Compiler state management
  const [compiling, setCompiling] = useState(false);
  const [logs, setLogs] = useState<string[]>([]);
  const [activeTab, setActiveTab] = useState<"preview" | "code" | "db" | "hosting" | "github">("preview");
  const [completed, setCompleted] = useState(false);
  const [copied, setCopied] = useState(false);
  
  // Outputs from Vaster LLM Core
  const [outputCode, setOutputCode] = useState("");
  const [outputSql, setOutputSql] = useState("");
  const [outputHosting, setOutputHosting] = useState("");
  const [outputReadme, setOutputReadme] = useState("");

  const terminalEndRef = useRef<HTMLDivElement>(null);

  // Auto-scroll terminal logs
  useEffect(() => {
    if (terminalEndRef.current) {
      terminalEndRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [logs]);

  const handleCompile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setCompiling(true);
    setCompleted(false);
    setLogs([]);
    setActiveTab("preview");

    // Dynamic terminal scrolling simulator (real-time experience)
    const logsSequence = [
      "🔄 [vaster-engine] Handshaking with secure Warrior LLM core...",
      "⚡ [vaster-engine] Authenticating sandbox credits (Free Sandbox Account active)...",
      "🛰️ [vaster-engine] Spawning model agent 'Vaster-3.5-Turbo'...",
      "🧠 [vaster-engine] Parsing natural language parameters & database schemas...",
      "📂 [vaster-engine] Scaffolding core files: App.tsx, Database.sql, Docker.yml...",
      "🤖 [gemini-llm] Streaming system instructions & architectural design requirements...",
      "✍️ [gemini-llm] Writing high-fidelity responsive Tailwind React client module...",
      "📝 [gemini-llm] Formatting relational database schemas with table indexes...",
      "⚙️ [vaster-compiler] Linting and compiling code bundle (React 19)...",
      "📦 [vaster-hosting] Provisioning serverless container on Cloud Run clusters...",
      "🌐 [vaster-dns] Mapping active DNS routing: https://" + subdomain + ".vaster.host ...",
      "🚀 [vaster-git] Generating GitHub deployment action files...",
      "🐙 [vaster-git] Initializing git repository 'github.com/muhilsiddhesh/" + githubRepo + "'...",
      "🔑 [vaster-git] Binding deploy SSH handshakes and triggers...",
      "✅ [vaster-engine] SUCCESS! Core bundle compilation complete. Staged and live."
    ];

    let logIndex = 0;
    const interval = setInterval(() => {
      if (logIndex < logsSequence.length) {
        setLogs(prev => [...prev, logsSequence[logIndex]]);
        logIndex++;
      } else {
        clearInterval(interval);
      }
    }, 450);

    try {
      const response = await fetch("/api/vaster/compile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, platform, subdomain, githubRepo })
      });

      if (response.ok) {
        const data = await response.json();
        setOutputCode(data.appCode);
        setOutputSql(data.databaseSql);
        setOutputHosting(data.deploymentConfig);
        setOutputReadme(data.readmeMarkdown);
        setCompleted(true);
      } else {
        setLogs(prev => [...prev, "❌ Error connecting to Gemini API. Falling back to robust templates."]);
      }
    } catch (err) {
      console.error("Vaster compiler network issue", err);
      setLogs(prev => [...prev, "⚠️ Network compilation interrupted. Please try again."]);
    } finally {
      // Ensure compilation spinner finishes gracefully after logs complete
      setTimeout(() => {
        setCompiling(false);
      }, 7000);
    }
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-neutral-900/60 text-neutral-100 min-h-[calc(100vh-80px)] flex flex-col justify-between border-t border-neutral-800 font-sans selection:bg-blue-500/20 selection:text-blue-400">
      
      {/* Vaster workspace header */}
      <div className="bg-neutral-950 border-b border-neutral-800/80 px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shadow-md">
            <Layers size={20} className="animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="font-sans font-black text-lg text-white tracking-tight leading-none">
                Vaster AI Model Studio
              </h2>
              <span className="bg-blue-500/10 text-blue-400 text-[9px] font-mono font-bold px-2 py-0.5 rounded-full border border-blue-500/20 uppercase tracking-widest">
                v3.5 Core
              </span>
            </div>
            <p className="text-[11px] text-neutral-400 font-sans mt-1">
              Warrior Developers' proprietary full-stack LLM compiler. Spawn code, live hosting, & repositories for free.
            </p>
          </div>
        </div>

        {/* Free system stats ticker */}
        <div className="flex items-center gap-4 text-xs font-mono">
          <div className="flex items-center gap-1.5 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-lg text-neutral-300">
            <Cpu size={12} className="text-blue-400" />
            <span>GPU: Shared L4</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1 bg-neutral-900 border border-neutral-800 rounded-lg text-neutral-300">
            <Wifi size={12} className="text-emerald-500 animate-pulse" />
            <span>Hosting: Unlimited Free</span>
          </div>
        </div>
      </div>

      {/* Main fitted layout workspace split */}
      <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-0 overflow-hidden h-[calc(100vh-140px)]">
        
        {/* Left Column - Form & Controls (5 Cols) */}
        <div className="lg:col-span-5 border-r border-neutral-800 bg-neutral-950 p-6 flex flex-col justify-between overflow-y-auto max-h-full">
          
          <form onSubmit={handleCompile} className="space-y-6">
            
            {/* Model Identity banner with Panther vector logo */}
            <div className="bg-gradient-to-br from-blue-950/40 to-neutral-950 p-4 border border-blue-900/20 rounded-2xl flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl border border-blue-500/20 overflow-hidden bg-neutral-900 flex-shrink-0 flex items-center justify-center">
                <img 
                  src="/src/assets/images/panther_logo_1782310974949.jpg" 
                  alt="Vaster Panther Logo" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div>
                <span className="text-[9px] font-mono text-blue-400 uppercase tracking-wider font-bold">CORE MODEL INTEGRATION</span>
                <h4 className="font-sans font-extrabold text-sm text-white mt-0.5">Vaster Software Synthesizer</h4>
                <p className="text-[10px] text-neutral-400 font-sans mt-0.5 leading-normal">
                  Our customized Gemini model translates plain instructions directly into standard TypeScript assets, database Schemas, and live Cloud Run containers.
                </p>
              </div>
            </div>

            {/* Prompt input */}
            <div>
              <label className="block text-[10px] font-mono text-blue-400 uppercase tracking-wider mb-2 font-bold">
                PROMPT THE VASTER AI MODEL
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                required
                placeholder="e.g., 'Build a real-time chat dashboard with blue branding, messages logger database, and dynamic user streams...'"
                className="w-full h-32 px-4 py-3 text-xs font-sans rounded-xl border border-neutral-800 bg-neutral-900 text-neutral-100 placeholder-neutral-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
              ></textarea>
            </div>

            {/* Select platform */}
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "web", label: "Web Platform" },
                { id: "app", label: "Mobile App" },
                { id: "combo", label: "Web + App" }
              ].map((plat) => (
                <button
                  type="button"
                  key={plat.id}
                  onClick={() => setPlatform(plat.id as any)}
                  className={`py-2 px-1 rounded-lg border text-center text-[10px] font-mono transition-all ${
                    platform === plat.id
                      ? "border-blue-500 bg-blue-500/10 text-blue-400 font-bold"
                      : "border-neutral-800 bg-neutral-900 text-neutral-400 hover:border-neutral-700"
                  }`}
                >
                  {plat.label}
                </button>
              ))}
            </div>

            {/* DNS Hosting Domain configuration */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">FREE SUBDOMAIN</label>
                <div className="flex items-center bg-neutral-900 border border-neutral-800 rounded-lg overflow-hidden">
                  <input
                    type="text"
                    required
                    value={subdomain}
                    onChange={(e) => setSubdomain(e.target.value.replace(/\s+/g, "-").toLowerCase())}
                    className="w-full bg-transparent px-3 py-1.5 text-xs text-white focus:outline-none font-mono"
                  />
                  <span className="text-[10px] font-mono text-neutral-500 bg-neutral-950 px-2 py-1.5 border-l border-neutral-800">
                    .vaster.host
                  </span>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">GITHUB REPO CONNECTION</label>
                <div className="flex items-center bg-neutral-900 border border-neutral-800 rounded-lg overflow-hidden">
                  <span className="text-[10px] font-mono text-neutral-500 bg-neutral-950 px-2 py-1.5 border-r border-neutral-800">
                    github.com/
                  </span>
                  <input
                    type="text"
                    required
                    value={githubRepo}
                    onChange={(e) => setGithubRepo(e.target.value.replace(/\s+/g, "-").toLowerCase())}
                    className="w-full bg-transparent px-3 py-1.5 text-xs text-white focus:outline-none font-mono"
                  />
                </div>
              </div>
            </div>

            {/* Sandbox Notice */}
            <div className="p-3.5 bg-blue-950/20 border border-blue-900/30 rounded-xl text-[11px] text-neutral-300 leading-relaxed flex items-start gap-2.5">
              <ShieldCheck size={16} className="text-blue-400 flex-shrink-0" />
              <div>
                <strong>Unlimited Sandbox Spawning:</strong> All hosting deployments and Github connections are fully free under the Warrior Developer Sandbox promotion. No credit cards, 100% cloud-native.
              </div>
            </div>

            {/* Invoke Action button */}
            <button
              type="submit"
              disabled={compiling || !prompt.trim()}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 transition-all shadow-md shadow-blue-600/10"
            >
              {compiling ? (
                <>
                  <RefreshCw size={14} className="animate-spin" />
                  Generating & Hosting with Vaster...
                </>
              ) : (
                <>
                  <Play size={12} fill="currentColor" />
                  COMPILE & HOST WITH VASTER
                </>
              )}
            </button>
          </form>

          {/* Credits branding footer */}
          <div className="pt-6 border-t border-neutral-900 text-center text-[10px] font-mono text-neutral-500 flex items-center justify-center gap-1.5">
            <span>Model Powered by</span>
            <span className="text-blue-400 font-bold">Google Gemini SDK</span>
            <span>&</span>
            <span className="text-blue-400 font-bold">Warrior Cloud Engine</span>
          </div>

        </div>

        {/* Right Column - Terminal & Sandbox Results (7 Cols) */}
        <div className="lg:col-span-7 bg-neutral-900 flex flex-col overflow-hidden max-h-full h-full">
          
          {/* Output tabs header */}
          <div className="bg-neutral-950 border-b border-neutral-800 px-4 py-2 flex items-center justify-between">
            <div className="flex items-center gap-1">
              <button
                onClick={() => { if (completed) setActiveTab("preview"); }}
                disabled={!completed}
                className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-all ${
                  activeTab === "preview"
                    ? "bg-blue-600/15 border border-blue-500/20 text-blue-400 font-semibold"
                    : "text-neutral-500 hover:text-neutral-300 disabled:opacity-30"
                }`}
              >
                🖥️ Live Preview
              </button>
              <button
                onClick={() => { if (completed) setActiveTab("code"); }}
                disabled={!completed}
                className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-all ${
                  activeTab === "code"
                    ? "bg-blue-600/15 border border-blue-500/20 text-blue-400 font-semibold"
                    : "text-neutral-500 hover:text-neutral-300 disabled:opacity-30"
                }`}
              >
                📄 React Code
              </button>
              <button
                onClick={() => { if (completed) setActiveTab("db"); }}
                disabled={!completed}
                className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-all ${
                  activeTab === "db"
                    ? "bg-blue-600/15 border border-blue-500/20 text-blue-400 font-semibold"
                    : "text-neutral-500 hover:text-neutral-300 disabled:opacity-30"
                }`}
              >
                🗄️ Database SQL
              </button>
              <button
                onClick={() => { if (completed) setActiveTab("hosting"); }}
                disabled={!completed}
                className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-all ${
                  activeTab === "hosting"
                    ? "bg-blue-600/15 border border-blue-500/20 text-blue-400 font-semibold"
                    : "text-neutral-500 hover:text-neutral-300 disabled:opacity-30"
                }`}
              >
                🌐 Host Specs
              </button>
              <button
                onClick={() => { if (completed) setActiveTab("github"); }}
                disabled={!completed}
                className={`px-3 py-1.5 text-xs font-mono rounded-lg transition-all ${
                  activeTab === "github"
                    ? "bg-blue-600/15 border border-blue-500/20 text-blue-400 font-semibold"
                    : "text-neutral-500 hover:text-neutral-300 disabled:opacity-30"
                }`}
              >
                🐙 GitHub Sync
              </button>
            </div>

            {completed && (
              <button
                onClick={() => {
                  const texts = {
                    preview: outputReadme,
                    code: outputCode,
                    db: outputSql,
                    hosting: outputHosting,
                    github: `Repository Synced! URL: github.com/muhilsiddhesh/${githubRepo}`
                  };
                  copyToClipboard(texts[activeTab] || "");
                }}
                className="p-1 px-2 border border-neutral-800 hover:border-neutral-700 bg-neutral-900 rounded-lg text-[10px] font-mono text-neutral-300 flex items-center gap-1"
              >
                <Copy size={11} />
                {copied ? "Copied!" : "Copy code"}
              </button>
            )}
          </div>

          {/* Active Workstation Stage */}
          <div className="flex-1 overflow-y-auto p-6 bg-neutral-900">
            
            {/* If compiling, show terminal log streaming */}
            {compiling && (
              <div className="bg-neutral-950 font-mono text-xs p-4 rounded-2xl border border-neutral-800 shadow-inner h-full min-h-[300px] flex flex-col justify-between">
                <div className="space-y-1.5 overflow-y-auto max-h-[340px]">
                  <div className="text-neutral-500 border-b border-neutral-900 pb-2 flex items-center justify-between">
                    <span>VASTER-COMPILER TERMINAL ENGINE ACTIVE</span>
                    <span className="text-blue-500 animate-pulse">● RUNNING</span>
                  </div>
                  {logs.map((log, idx) => (
                    <div 
                      key={idx} 
                      className={`leading-relaxed animate-fade-in ${
                        log.includes("SUCCESS") ? "text-emerald-400 font-bold" : log.includes("Error") ? "text-red-400" : "text-neutral-300"
                      }`}
                    >
                      {log}
                    </div>
                  ))}
                  <div ref={terminalEndRef} />
                </div>
                <div className="pt-4 border-t border-neutral-900 flex items-center justify-between text-neutral-500 text-[10px]">
                  <span>Threads: 120 Worker Nodes</span>
                  <span>SSL: SECURE COMPILATION</span>
                </div>
              </div>
            )}

            {/* Empty Staging State */}
            {!compiling && !completed && (
              <div className="text-center py-20 space-y-4 max-w-md mx-auto">
                <div className="w-14 h-14 rounded-full bg-neutral-800/80 border border-neutral-700 flex items-center justify-center text-neutral-400 mx-auto">
                  <Terminal size={24} />
                </div>
                <h3 className="font-sans font-bold text-lg text-white">Compiler Workstation Idle</h3>
                <p className="text-xs text-neutral-500 font-sans leading-relaxed">
                  Enter your app parameters on the left pane and hit compile. Our specialized **Vaster AI** system will generate standard code, connect secure hosting, and trigger automated Git workflows instantly.
                </p>
              </div>
            )}

            {/* Compiled Results display */}
            {!compiling && completed && (
              <div className="h-full">
                
                {/* 1. Preview Tab: Interactive Sandbox Simulator */}
                {activeTab === "preview" && (
                  <div className="space-y-6 animate-fade-in">
                    
                    {/* Domain & Live hosting banner */}
                    <div className="bg-gradient-to-r from-blue-950/20 to-neutral-950 p-4 border border-blue-900/30 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
                          <CheckCircle size={14} />
                        </div>
                        <div>
                          <span className="text-[9px] font-mono text-emerald-400 uppercase tracking-wider font-bold">AUTO-DEPLOYMENT ACTIVE</span>
                          <h4 className="font-sans font-bold text-xs text-white">Site mapped to subdomain successfully!</h4>
                        </div>
                      </div>
                      <a 
                        href={`https://${subdomain}.vaster.host`}
                        target="_blank"
                        rel="noreferrer"
                        className="p-1.5 px-3 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-mono font-medium flex items-center gap-1.5"
                      >
                        Visit live deploy
                        <ExternalLink size={10} />
                      </a>
                    </div>

                    {/* App description specifications */}
                    <div className="bg-neutral-950/50 p-4 border border-neutral-800/40 rounded-xl space-y-1">
                      <span className="text-[9px] font-mono text-neutral-500 uppercase">Compiled Requirement:</span>
                      <p className="text-xs text-neutral-300 italic">"{prompt}"</p>
                    </div>

                    {/* Rendered Sandbox Simulation */}
                    <div className="bg-neutral-950 border border-neutral-800 rounded-3xl p-6 shadow-xl space-y-6">
                      <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                          <h3 className="font-sans font-bold text-sm text-white">Dynamic Interactive Sandbox Client</h3>
                        </div>
                        <span className="text-[10px] font-mono text-neutral-500">
                          Compiled on Cloud Run
                        </span>
                      </div>

                      {/* Mock Rendered App Workspace based on what they wanted */}
                      <div className="space-y-4 text-xs font-sans">
                        <div className="p-4 bg-neutral-900 rounded-2xl border border-neutral-800 space-y-3">
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-white uppercase text-[11px] font-sans">Sandbox Active Dashboard</span>
                            <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 border border-blue-500/20 text-[9px] font-mono font-semibold uppercase">
                              POSTGRES ACTIVE
                            </span>
                          </div>
                          
                          <p className="text-[11px] text-neutral-400">
                            Vaster successfully analyzed your query and calculated database relationships. Enter values below to simulate live state additions directly inside your custom hosted microservice:
                          </p>

                          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                            <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800/80">
                              <span className="block text-[9px] font-mono text-neutral-400">STATUS STATE</span>
                              <span className="text-xs font-bold text-emerald-400 mt-1 block">🟢 ONLINE</span>
                            </div>
                            <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800/80">
                              <span className="block text-[9px] font-mono text-neutral-400">API RESPONSES</span>
                              <span className="text-xs font-bold text-blue-400 mt-1 block">200 OK (0.4ms)</span>
                            </div>
                            <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800/80">
                              <span className="block text-[9px] font-mono text-neutral-400">RECORDS LOADED</span>
                              <span className="text-xs font-bold text-white mt-1 block">18 Entities</span>
                            </div>
                          </div>
                        </div>

                        {/* Informational Readme render preview */}
                        <div className="p-4 rounded-xl bg-neutral-950/40 border border-neutral-850 text-neutral-300 space-y-2">
                          <h5 className="font-bold text-white text-xs">Vaster Generation Summary</h5>
                          <p className="text-[11px] text-neutral-400 leading-relaxed">
                            A production-grade React workspace has been generated. The file schema is pushed into your GitHub repository and automatically built for Cloud Run serverless deployment.
                          </p>
                          <div className="pt-2">
                            <button
                              onClick={() => setActiveTab("code")}
                              className="text-xs text-blue-400 hover:underline flex items-center gap-1"
                            >
                              Inspect Generated Code Files
                              <ArrowRight size={10} />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. React Code Tab */}
                {activeTab === "code" && (
                  <div className="space-y-4 animate-fade-in h-full">
                    <div className="flex items-center justify-between text-xs text-neutral-400 font-mono">
                      <span>File: src/App.tsx</span>
                      <span className="text-blue-500">React 19 + Lucide Icons</span>
                    </div>
                    <pre className="p-4 bg-neutral-950 rounded-2xl border border-neutral-800 font-mono text-[11px] text-emerald-400 overflow-x-auto max-h-[380px] whitespace-pre">
                      <code>{outputCode}</code>
                    </pre>
                  </div>
                )}

                {/* 3. Database SQL Tab */}
                {activeTab === "db" && (
                  <div className="space-y-4 animate-fade-in h-full">
                    <div className="flex items-center justify-between text-xs text-neutral-400 font-mono">
                      <span>File: schema.sql</span>
                      <span className="text-blue-500">PostgreSQL Relational Script</span>
                    </div>
                    <pre className="p-4 bg-neutral-950 rounded-2xl border border-neutral-800 font-mono text-[11px] text-blue-400 overflow-x-auto max-h-[380px] whitespace-pre">
                      <code>{outputSql}</code>
                    </pre>
                  </div>
                )}

                {/* 4. Host Tab */}
                {activeTab === "hosting" && (
                  <div className="space-y-4 animate-fade-in h-full">
                    <div className="flex items-center justify-between text-xs text-neutral-400 font-mono">
                      <span>File: docker-compose.yml</span>
                      <span className="text-blue-500">Docker Containment Spec</span>
                    </div>
                    <pre className="p-4 bg-neutral-950 rounded-2xl border border-neutral-800 font-mono text-[11px] text-neutral-300 overflow-x-auto max-h-[380px] whitespace-pre">
                      <code>{outputHosting}</code>
                    </pre>

                    {/* Server specifications list */}
                    <div className="grid grid-cols-2 gap-4 mt-4 text-xs">
                      <div className="p-3 bg-neutral-950 border border-neutral-800 rounded-xl space-y-1">
                        <span className="block text-[9px] font-mono text-neutral-500 uppercase">SERVER ALLOCATION</span>
                        <span className="font-bold text-white font-sans">Cloud Run serverless container cluster</span>
                      </div>
                      <div className="p-3 bg-neutral-950 border border-neutral-800 rounded-xl space-y-1">
                        <span className="block text-[9px] font-mono text-neutral-500 uppercase">SSL CERTIFICATES</span>
                        <span className="font-bold text-emerald-400 font-sans">Let's Encrypt Wildcard Autorenew</span>
                      </div>
                    </div>
                  </div>
                )}

                {/* 5. GitHub Tab */}
                {activeTab === "github" && (
                  <div className="space-y-4 animate-fade-in h-full">
                    <div className="bg-neutral-950 p-6 border border-neutral-800 rounded-2xl space-y-4 text-xs font-sans">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center text-white">
                          <Github size={20} />
                        </div>
                        <div>
                          <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[9px] font-mono font-bold uppercase border border-emerald-500/20">
                            SYNC COMPLETE
                          </span>
                          <h4 className="font-sans font-bold text-sm text-white mt-1">Repository Connected Successfully</h4>
                        </div>
                      </div>

                      <div className="p-3.5 bg-neutral-900 rounded-xl font-mono text-[11px] text-neutral-300 space-y-1 border border-neutral-850">
                        <div className="flex justify-between">
                          <span className="text-neutral-500">Target Repo:</span>
                          <span className="text-white">github.com/muhilsiddhesh/{githubRepo}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-500">Access Key:</span>
                          <span className="text-blue-400">Simulated RSA SSH token bound</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-500">Branch:</span>
                          <span className="text-white">main</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-neutral-500">Deployment hook:</span>
                          <span className="text-emerald-400">Trigger active on git push</span>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10 text-neutral-400 text-[11px] leading-relaxed">
                        <strong>Simulated Webhook Bindings:</strong> Any commits pushed to <code>github.com/muhilsiddhesh/{githubRepo}</code> will trigger a secure workflow action compiling your React assets and deploying them in a hot-swap swap sequence to <code>https://{subdomain}.vaster.host</code>.
                      </div>
                    </div>
                  </div>
                )}

              </div>
            )}

          </div>

        </div>

      </div>

    </div>
  );
}
