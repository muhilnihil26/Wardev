import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

// Initialize Gemini API
const geminiApiKey = process.env.GEMINI_API_KEY;
let ai: GoogleGenAI | null = null;

if (geminiApiKey) {
  ai = new GoogleGenAI({
    apiKey: geminiApiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
} else {
  console.warn("GEMINI_API_KEY environment variable is not defined. AI features will fallback to offline mock responses.");
}

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Memory store for email simulation, UPI config, and activity logs
  const emailOutbox: any[] = [];
  const activityLogs: any[] = [
    { id: "1", action: "Server booted and ready", timestamp: new Date().toISOString(), user: "System" }
  ];
  let upiSettings = {
    upiId: "warrior.dev@oksbi",
    phoneNumber: "+919876543210",
    qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=warrior.dev@oksbi%26pn=Warrior%20Developers%26am=0%26cu=INR",
    bankAccountName: "Warrior Developers PVT LTD",
    bankAccountNumber: "98765432109876",
    bankIFSC: "SBIN0001234"
  };

  // Helper to add activity log
  const logActivity = (action: string, user: string = "System") => {
    activityLogs.unshift({
      id: Math.random().toString(36).substring(2, 9),
      action,
      timestamp: new Date().toISOString(),
      user
    });
  };

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", aiEnabled: !!ai });
  });

  // GET UPI configuration
  app.get("/api/upi-settings", (req, res) => {
    res.json(upiSettings);
  });

  // POST update UPI configuration (Admin only)
  app.post("/api/upi-settings", (req, res) => {
    const { upiId, phoneNumber, bankAccountName, bankAccountNumber, bankIFSC } = req.body;
    upiSettings = {
      ...upiSettings,
      upiId: upiId || upiSettings.upiId,
      phoneNumber: phoneNumber || upiSettings.phoneNumber,
      bankAccountName: bankAccountName || upiSettings.bankAccountName,
      bankAccountNumber: bankAccountNumber || upiSettings.bankAccountNumber,
      bankIFSC: bankIFSC || upiSettings.bankIFSC,
      qrCodeUrl: `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=${encodeURIComponent(upiId || upiSettings.upiId)}%26pn=${encodeURIComponent(bankAccountName || upiSettings.bankAccountName)}`
    };
    logActivity("Updated UPI and Bank details", "Admin");
    res.json({ success: true, settings: upiSettings });
  });

  // GET Simulated Email Outbox
  app.get("/api/emails", (req, res) => {
    res.json(emailOutbox);
  });

  // GET Activity Logs
  app.get("/api/logs", (req, res) => {
    res.json(activityLogs);
  });

  // POST send email notification (Simulated)
  app.post("/api/notify-email", (req, res) => {
    const { type, order, customMessage } = req.body;
    const timestamp = new Date().toISOString();

    if (type === "new_order") {
      // 1. Send to muhilsiddhesh.in@gmail.com
      const adminEmail = {
        id: Math.random().toString(36).substring(2, 9),
        to: "muhilsiddhesh.in@gmail.com",
        subject: `🔥 New Project Order Placed: ${order.title} (${order.projectType})`,
        body: `
          <h3>New Project Order Received</h3>
          <p><strong>Customer Name:</strong> ${order.customer.name}</p>
          <p><strong>Email:</strong> ${order.customer.email}</p>
          <p><strong>Phone:</strong> ${order.customer.phone}</p>
          <p><strong>Project Type:</strong> ${order.projectType}</p>
          <p><strong>Package Tier:</strong> ${order.tier}</p>
          <p><strong>Estimated Cost:</strong> $${order.estimate.cost}</p>
          <p><strong>Timeline:</strong> ${order.estimate.timeline}</p>
          <p><strong>Selected Features:</strong></p>
          <ul>
            ${Object.entries(order.options)
              .filter(([_, val]) => val === true)
              .map(([key]) => `<li>${key}</li>`)
              .join("")}
          </ul>
          <p><strong>Date & Time:</strong> ${timestamp}</p>
        `,
        timestamp
      };

      // 2. Send confirmation to Customer
      const customerEmail = {
        id: Math.random().toString(36).substring(2, 9),
        to: order.customer.email,
        subject: `🚀 Confirmation: Your War.Dev project has been initiated!`,
        body: `
          <h3>Hello ${order.customer.name},</h3>
          <p>Thank you for booking your project with <strong>War.Dev</strong>. We are excited to collaborate and build beyond limits!</p>
          <p><strong>Project Title:</strong> ${order.title}</p>
          <p><strong>Selected Tier:</strong> ${order.tier} (${order.projectType})</p>
          <p><strong>Price Estimate:</strong> $${order.estimate.cost}</p>
          <p><strong>Estimated Duration:</strong> ${order.estimate.timeline}</p>
          <hr />
          <p>To begin development, please log in to your dashboard to complete the advance payment of 30%.</p>
          <p>Sincerely,<br/><strong>Warrior Developers Team</strong></p>
        `,
        timestamp
      };

      emailOutbox.unshift(adminEmail, customerEmail);
      logActivity(`Simulated order email notifications for "${order.title}"`, "System");
      res.json({ success: true, message: "Emails simulated successfully" });
    } else if (type === "status_update") {
      const customerEmail = {
        id: Math.random().toString(36).substring(2, 9),
        to: order.customer.email,
        subject: `🔄 War.Dev Project Status Update: ${order.title}`,
        body: `
          <h3>Hello ${order.customer.name},</h3>
          <p>The status of your project "<strong>${order.title}</strong>" has been updated to <strong>${order.status}</strong>.</p>
          <p>${customMessage || "Our team is actively working on the next milestones."}</p>
          <p>Please check your customer dashboard for details, invoices, and progress tracking.</p>
          <br/>
          <p>Regards,<br/><strong>Warrior Developers Admin</strong></p>
        `,
        timestamp
      };
      emailOutbox.unshift(customerEmail);
      logActivity(`Status update email sent to ${order.customer.email}`, "Admin");
      res.json({ success: true });
    } else if (type === "payment_confirmation") {
      const customerEmail = {
        id: Math.random().toString(36).substring(2, 9),
        to: order.customer.email,
        subject: `✅ Payment Confirmed - War.Dev`,
        body: `
          <h3>Payment Verified!</h3>
          <p>Dear ${order.customer.name},</p>
          <p>We have verified your payment transaction. Your project is on track and transitioning into active development.</p>
          <p><strong>Details:</strong></p>
          <ul>
            <li>Project: ${order.title}</li>
            <li>UTR Reference: ${order.paymentDetails?.utr || "N/A"}</li>
            <li>Method: ${order.paymentDetails?.paymentMethod || "UPI"}</li>
          </ul>
          <p>Thank you for your business.</p>
        `,
        timestamp
      };
      emailOutbox.unshift(customerEmail);
      logActivity(`Payment confirmation email sent to ${order.customer.email}`, "Admin");
      res.json({ success: true });
    } else {
      res.status(400).json({ error: "Invalid notification type" });
    }
  });

  // POST Estimate price using Gemini API
  app.post("/api/gemini/estimate", async (req, res) => {
    const { description, projectType, options, couponCode } = req.body;

    if (!ai) {
      // Offline fallback estimator
      const baseCosts: Record<string, number> = {
        "Website": 1200,
        "Android App": 2500,
        "iOS App": 2800,
        "Desktop Software": 3000,
        "SaaS Platform": 4000,
        "Web + App Combo": 5500,
        "Custom Solution": 3500
      };

      const baseCost = baseCosts[projectType] || 2000;
      let extraCosts = 0;
      const breakdown = [{ item: `Base ${projectType} development`, price: baseCost }];

      if (options.authRequired) {
        extraCosts += 400;
        breakdown.push({ item: "Login & Signup authentication setup", price: 400 });
      }
      if (options.adminDashboard) {
        extraCosts += 800;
        breakdown.push({ item: "Custom Admin Panel & Metrics dashboard", price: 800 });
      }
      if (options.databaseRequired) {
        extraCosts += 500;
        breakdown.push({ item: "PostgreSQL Database design & configuration", price: 500 });
      }
      if (options.paymentGateway) {
        extraCosts += 600;
        breakdown.push({ item: "Secure Stripe & Razorpay gateway integrations", price: 600 });
      }
      if (options.aiFeatures) {
        extraCosts += 1200;
        breakdown.push({ item: "Gemini / AI Assistant & Natural Language processing", price: 1200 });
      }
      if (options.apiIntegrations) {
        extraCosts += 500;
        breakdown.push({ item: "Third-party REST API bindings", price: 500 });
      }
      if (options.chatSystem) {
        extraCosts += 600;
        breakdown.push({ item: "Real-time Live Chat & Support tickets system", price: 600 });
      }
      if (options.hostingMaintenance) {
        extraCosts += 300;
        breakdown.push({ item: "1-Year Hosting, SSL & Server Maintenance", price: 300 });
      }

      // Add pages charge
      const pagesCost = (options.pages || 5) * 80;
      breakdown.push({ item: `User Interfaces/Pages design & development (${options.pages || 5} pages)`, price: pagesCost });

      let total = baseCost + extraCosts + pagesCost;

      // Apply coupon code if active
      let discount = 0;
      if (couponCode && couponCode.toUpperCase() === "WARRIOR20") {
        discount = total * 0.2;
        total = total * 0.8;
      }

      const timeline = total < 3000 ? "2-3 weeks" : total < 6000 ? "4-6 weeks" : "8-12 weeks";
      const complexity = total < 3000 ? "Medium" : total < 6000 ? "High" : "Very High";
      const recommendedPackage = total < 2500 ? "Basic" : total < 5000 ? "Standard" : total < 8000 ? "Premium" : "Enterprise";

      return res.json({
        cost: Math.round(total),
        timeline,
        complexity,
        recommendedPackage,
        breakdown,
        discount
      });
    }

    try {
      const prompt = `
        You are the Chief Estimator at War.Dev, an ultra-premium software agency.
        Calculate a production-grade development estimate based on the following:
        
        Project Description: "${description}"
        Project Type: "${projectType}"
        Custom Customization Options (True/False):
        - Pages/Screens needed: ${options.pages}
        - Authentication/Login: ${options.authRequired}
        - Admin Dashboard: ${options.adminDashboard}
        - Database Integration: ${options.databaseRequired}
        - Payment Gateway: ${options.paymentGateway}
        - AI Features: ${options.aiFeatures}
        - Real-time chat: ${options.chatSystem}
        - API Integrations: ${options.apiIntegrations}
        - Hosting & Maintenance: ${options.hostingMaintenance}
        - Multi-language support: ${options.multiLanguage}
        - Dark Mode support: ${options.darkMode}
        - Notifications: ${options.notifications}

        Make sure costs are professional, realistic, and matches high-end standards.
        Return your answer STRICTLY as a JSON matching this exact structure:
        {
          "cost": number (in USD, total calculated price),
          "timeline": string (e.g. "3-4 weeks", "6-8 weeks"),
          "complexity": string (Must be one of: "Low", "Medium", "High", "Very High"),
          "recommendedPackage": string (Must be one of: "Basic", "Standard", "Premium", "Enterprise"),
          "breakdown": [
            { "item": "Base architecture set up", "price": 1200 },
            { "item": "Feature 1...", "price": 400 }
          ]
        }
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              cost: { type: Type.INTEGER },
              timeline: { type: Type.STRING },
              complexity: { type: Type.STRING },
              recommendedPackage: { type: Type.STRING },
              breakdown: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    item: { type: Type.STRING },
                    price: { type: Type.INTEGER }
                  },
                  required: ["item", "price"]
                }
              }
            },
            required: ["cost", "timeline", "complexity", "recommendedPackage", "breakdown"]
          }
        }
      });

      const parsed = JSON.parse(response.text?.trim() || "{}");
      res.json(parsed);
    } catch (error) {
      console.error("Gemini estimation error, falling back:", error);
      res.status(500).json({ error: "Estimation error" });
    }
  });

  // POST Chat response using Gemini API
  app.post("/api/gemini/chat", async (req, res) => {
    const { messages } = req.body;

    if (!ai) {
      // Offline fallback assistant
      const lastMsg = messages[messages.length - 1]?.text?.toLowerCase() || "";
      let reply = "I would be happy to help you build that! Could you tell me more about your core business goals and if you require any specific payment or database setup?";
      
      if (lastMsg.includes("shop") || lastMsg.includes("shopping") || lastMsg.includes("e-commerce")) {
        reply = "An e-commerce platform is a great choice! For that, we recommend integrating: \n1. **Payment Gateway** (Razorpay or Stripe for UPI & Cards)\n2. **Database** (PostgreSQL for transaction safety)\n3. **Admin Dashboard** (to track inventory and sales)\n\nShould we configure a multi-vendor portal or a single-merchant storefront?";
      } else if (lastMsg.includes("app") || lastMsg.includes("android") || lastMsg.includes("ios")) {
        reply = "Developing native or cross-platform apps is our specialty. To provide the best estimation, should this mobile app run offline or require deep social login and notification architectures?";
      } else if (lastMsg.includes("hello") || lastMsg.includes("hi")) {
        reply = "Welcome to **War.Dev**! I am your AI Project Advisor. What breakthrough software can we build for you today? Tell me your idea, and I will assist you with architecture, cost, and timelines!";
      } else if (lastMsg.includes("price") || lastMsg.includes("cost") || lastMsg.includes("how much")) {
        reply = "You can customize your features in our **AI Project Builder** on the main screen to see a live cost estimation! If you describe your app here, I can also suggest a package (Basic, Standard, Premium, or Enterprise) that perfectly fits.";
      }

      return res.json({ text: reply });
    }

    try {
      // Formulate conversation history
      const formattedContents = messages.map((m: any) => ({
        role: m.sender === "customer" ? "user" : "model",
        parts: [{ text: m.text }]
      }));

      // Add System Instructions as a context header
      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: formattedContents,
        config: {
          systemInstruction: `
            You are the Lead Digital Architect and Project Advisor at War.Dev by Warrior Developers.
            Your role is to guide clients who visit the software agency website.
            Greet them warmly, act incredibly professional (inspired by Stripe and Apple documentation),
            ask brilliant follow-up questions to drill down on their software requirements, suggest specific high-value features,
            and explain the recommended technologies (such as React, Node.js, Express, PostgreSQL, UPI, Razorpay, or custom AI agents).
            
            Always match their energy, speak clearly, and encourage them to use the interactive AI Project Builder on the website to get precise invoice estimates and book projects instantly.
          `
        }
      });

      res.json({ text: response.text });
    } catch (error) {
      console.error("Gemini chat error:", error);
      res.status(500).json({ error: "AI Chat integration error" });
    }
  });

  // POST Generate rich project proposal
  app.post("/api/gemini/proposal", async (req, res) => {
    const { order } = req.body;

    if (!ai) {
      // Offline fallback proposal
      const proposalMarkdown = `
# WAR.DEV | TECHNICAL DEVELOPMENT PROPOSAL
**PROJECT ID:** ${order.id}
**CLIENT NAME:** ${order.customer.name}
**ESTIMATED INVESTMENT:** $${order.estimate.cost}
**ESTIMATED TIMELINE:** ${order.estimate.timeline}

---

## 1. Executive Summary
We are thrilled to propose a comprehensive roadmap for building **"${order.title}"** as a custom **${order.projectType}** solution. Under our elite **${order.tier} Package**, Warrior Developers will design and launch a world-class application focused on stellar aesthetics, seamless responsive layouts, and robust security.

## 2. Technical Stack Recommendation
To support ${order.title}, we recommend the following modern architecture:
- **Frontend Core:** React + Vite + TypeScript (Styled with premium Tailwind CSS)
- **Backend Services:** Node.js Express API layer with high concurrency throughput
- **Durable Storage:** PostgreSQL database with secure row-level protection
- **Authentication:** Role-Based Access Controls with secure JWT tokens
- **Integrations:** ${order.options.paymentGateway ? "Razorpay, Stripe & UPI payments" : "Standard API integration"}
- **AI Services:** ${order.options.aiFeatures ? "Gemini LLM smart prompt processing & natural-language integrations" : "Traditional algorithmic indexing"}

## 3. Recommended Development Phases & Milestones
- **Phase 1: High-fidelity Figma design & Prototyping** (20% timeline)
- **Phase 2: Database architecture & Core API endpoints** (30% timeline)
- **Phase 3: Client dashboard, state integration, and Payments** (30% timeline)
- **Phase 4: Staging deploy, Pen testing, and Launch** (20% timeline)

## 4. Operational Commitment
Warrior Developers provides a full 1-Year Hosting, SSL support, and 24/7 server monitoring to keep your platform lightning-fast and uninterrupted.
      `;
      return res.json({ proposal: proposalMarkdown });
    }

    try {
      const prompt = `
        You are the Chief Technology Officer at War.Dev.
        Generate a comprehensive, premium, Vercel/Linear style Technical and Commercial Development Proposal in Markdown format.
        
        Use the following project order specifications:
        - Project ID: ${order.id}
        - Project Title: ${order.title}
        - Description: "${order.description}"
        - Project Type: ${order.projectType}
        - Package Tier: ${order.tier}
        - Total Estimated Cost: $${order.estimate.cost}
        - Timeline: ${order.estimate.timeline}
        - Selected Options: ${JSON.stringify(order.options)}

        Format your markdown beautifully with section headers:
        - Executive Summary
        - Custom Architectural Blueprint & Recommended Tech Stack (React, Node, Express, PostgreSQL, UPI QR details)
        - Milestone Roadmap (matching the timeline)
        - Exclusions & Inclusions (mention hosting, chat systems, payments etc.)
        - Pricing Structure (Breakdown of advance payment, milestone-based releases, and upkeep)
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt
      });

      res.json({ proposal: response.text });
    } catch (error) {
      console.error("Gemini proposal error:", error);
      res.status(500).json({ error: "Failed to generate proposal" });
    }
  });


  // POST Vaster AI Compiler & Deployer
  app.post("/api/vaster/compile", async (req, res) => {
    const { prompt, platform, subdomain, githubRepo } = req.body;
    const timestamp = new Date().toISOString();

    if (!ai) {
      // Offline fallback Vaster compilation suite
      const appCodeFallback = `import React, { useState } from 'react';
import { Sparkles, ArrowRight, Code, Shield, CheckCircle, Database, Server, Github } from 'lucide-react';

export default function VasterGeneratedApp() {
  const [items, setItems] = useState([
    { id: '1', name: 'Premium Inventory Asset', status: 'Active', load: '12%' },
    { id: '2', name: 'Automated Microservice Worker', status: 'Active', load: '45%' },
    { id: '3', name: 'Relational Database Sync', status: 'Idle', load: '0%' }
  ]);
  const [text, setText] = useState('');

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;
    setItems([...items, { id: Date.now().toString(), name: text, status: 'Active', load: '1%' }]);
    setText('');
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 p-6 sm:p-12 font-sans selection:bg-blue-500/30 selection:text-blue-400">
      <div className="max-w-4xl mx-auto space-y-8 animate-fade-in">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shadow-lg shadow-blue-500/10">
              <Sparkles size={20} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-white">Vaster Generated Platform</h1>
              <p className="text-xs text-slate-400 font-mono">Deploy ID: vst-${Math.floor(1000 + Math.random() * 9000)}</p>
            </div>
          </div>
          <span className="px-2.5 py-1 rounded-full text-[10px] font-mono bg-blue-500/10 text-blue-400 border border-blue-500/20 uppercase font-semibold">
            🟢 Sandbox Live
          </span>
        </div>

        {/* Feature Overview */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="text-blue-400 font-mono text-xs uppercase tracking-wider font-semibold">User Requirement</div>
            <p className="text-sm text-slate-300 italic">"${prompt || "Custom workspace configuration"}"</p>
          </div>
          <div className="p-5 rounded-2xl bg-slate-900 border border-slate-800 space-y-2">
            <div className="text-blue-400 font-mono text-xs uppercase tracking-wider font-semibold">Environment Bindings</div>
            <p className="text-xs text-slate-400 font-mono leading-relaxed">
              • Subdomain: <span className="text-blue-400 underline">${subdomain || "sandbox"}.vaster.host</span><br />
              • Repository: <span className="text-blue-400 underline">github.com/${githubRepo || "vaster-app"}</span><br />
              • DB Service: PostgreSQL 16 Cluster
            </p>
          </div>
        </div>

        {/* Interactive Workspace App */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 shadow-xl space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-base text-white">Active Core Services Management</h3>
            <span className="text-xs text-slate-400 font-mono">Interactive Live Sandbox</span>
          </div>

          <form onSubmit={handleAdd} className="flex gap-2">
            <input
              type="text"
              required
              placeholder="Inject new microservice or data model parameter..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              className="flex-1 px-4 py-2 text-xs border border-slate-800 bg-slate-950 rounded-lg text-white focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
            <button type="submit" className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-mono rounded-lg transition-colors">
              Deploy Component
            </button>
          </form>

          <div className="space-y-2.5">
            {items.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3.5 rounded-xl border border-slate-800 bg-slate-950 text-xs">
                <div className="flex items-center gap-2.5">
                  <div className="w-2 h-2 rounded-full bg-blue-500 animate-ping"></div>
                  <span className="font-medium text-slate-200">{item.name}</span>
                </div>
                <div className="flex items-center gap-4 font-mono text-slate-400">
                  <span>Load: {item.load}</span>
                  <span className="px-2 py-0.5 rounded bg-slate-900 text-slate-300 border border-slate-800">{item.status}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Info Banner */}
        <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10 text-xs text-slate-400 leading-relaxed flex items-start gap-3">
          <Shield size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
          <div>
            <strong>Vaster Security Statement:</strong> This deployment bundle was compiled using full secure code-containment policies. Staging databases, reverse proxies, and automated GitHub actions are secured via environment isolation.
          </div>
        </div>
      </div>
    </div>
  );
};`;

      const databaseSqlFallback = `-- Vaster Auto-Compiled Schema for: ${prompt || "General Workspace"}
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE system_nodes (
  id VARCHAR(50) PRIMARY KEY,
  node_name VARCHAR(100) NOT NULL,
  status VARCHAR(20) DEFAULT 'Active',
  current_load VARCHAR(10) DEFAULT '0%',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed Initial Nodes
INSERT INTO system_nodes (id, node_name, status, current_load) VALUES
('1', 'Premium Inventory Asset', 'Active', '12%'),
('2', 'Automated Microservice Worker', 'Active', '45%'),
('3', 'Relational Database Sync', 'Idle', '0%');`;

      const deploymentConfigFallback = `# Vaster Hosting Serverless Deployment Configuration
version: '3.8'
services:
  app:
    image: node:20-alpine
    container_name: vaster-${subdomain || "sandbox"}-app
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
      - DATABASE_URL=postgresql://vaster_user:vaster_secure_pass@db:5432/vaster_db
    restart: always
    depends_on:
      - db
  db:
    image: postgres:16-alpine
    container_name: vaster-${subdomain || "sandbox"}-db
    environment:
      - POSTGRES_USER=vaster_user
      - POSTGRES_PASSWORD=vaster_secure_pass
      - POSTGRES_DB=vaster_db
    volumes:
      - pgdata:/var/lib/postgresql/data
    ports:
      - "5432:5432"

volumes:
  pgdata:`;

      const readmeMarkdownFallback = `# Vaster Compiled Environment Documentation: ${subdomain || "sandbox"}
Congratulations! Your platform has been compiled, scaffolded, and spawned using the **Vaster AI Model Core 3.5**.

## Staged Infrastructure Specifications
- **Hosting URL:** [https://${subdomain || "sandbox"}.vaster.host](https://${subdomain || "sandbox"}.vaster.host) (Fully SSL Protected)
- **GitHub Repository:** [https://github.com/${githubRepo || "vaster-app"}](https://github.com/${githubRepo || "vaster-app"})
- **Database Backend:** Scalable PostgreSQL 16 Database
- **SSL Certificate Authority:** Automated Let's Encrypt Wildcard Renewal

## Project Architecture Overview
Vaster generated a modular single-page React client styled with utility-first Tailwind classes, backed by a production-ready Docker Compose environment and preconfigured SQL structures.

## Getting Started Locally
1. Clone your newly bound repository:
   \`\`\`bash
   git clone https://github.com/${githubRepo || "vaster-app"}.git
   \`\`\`
2. Boot your full database and app clusters:
   \`\`\`bash
   docker-compose up --build -d
   \`\`\`
3. Query database status:
   \`\`\`sql
   SELECT * FROM system_nodes;
   \`\`\``;

      return res.json({
        appCode: appCodeFallback,
        databaseSql: databaseSqlFallback,
        deploymentConfig: deploymentConfigFallback,
        readmeMarkdown: readmeMarkdownFallback
      });
    }

    try {
      const promptQuery = `
        You are the ultimate AI software engineering model named "Vaster" (created and hosted exclusively by Warrior Developers).
        Your specialization is creating full-featured, gorgeous, modern web platforms and app frontends using React, Tailwind CSS, and Lucide Icons.
        
        The user prompted you to build: "${prompt}"
        The platform selected is: "${platform}"
        The custom hosting subdomain is: "${subdomain}.vaster.host"
        The sync GitHub Repository target is: "github.com/${githubRepo}"

        Generate:
        1. A single file React component ("appCode") representing a fully designed, beautiful, high-fidelity responsive mockup of their exact requested system. Use gorgeous typography, plenty of Tailwind classes, professional interactive elements (state changes, list adding, status toggling, filters, tabs etc.), and complete layout spacing. Do not write a simple Hello World. It must look incredibly premium and match the user prompt exactly.
        2. A set of SQL database commands ("databaseSql") creating appropriate PostgreSQL relational tables, keys, triggers, indexes, and initial mock data seeds for this system.
        3. A Docker Compose and serverless cloud configuration file ("deploymentConfig") for deploying this workspace.
        4. A comprehensive, elite README document ("readmeMarkdown") with markdown formatting explaining the system specifications, API structures, hosting coordinates, and guide on how to configure and deploy.

        Do not include markdown tags inside the json properties. Escape all quotes inside code appropriately.
        Return your answer STRICTLY as a JSON matching this exact structure:
        {
          "appCode": "string (raw code of complete React component, exporting default function, importing React and lucide-react)",
          "databaseSql": "string (raw SQL statements)",
          "deploymentConfig": "string (raw docker compose or serverless yml)",
          "readmeMarkdown": "string (raw markdown documentation of compiled platform)"
        }
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: promptQuery,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              appCode: { type: Type.STRING },
              databaseSql: { type: Type.STRING },
              deploymentConfig: { type: Type.STRING },
              readmeMarkdown: { type: Type.STRING }
            },
            required: ["appCode", "databaseSql", "deploymentConfig", "readmeMarkdown"]
          }
        }
      });

      const parsed = JSON.parse(response.text?.trim() || "{}");
      res.json(parsed);
    } catch (error) {
      console.error("Vaster compiler API error, returning offline backups:", error);
      res.status(500).json({ error: "Failed to compile using Vaster core" });
    }
  });


  // Serve static assets / Vite middleware
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
