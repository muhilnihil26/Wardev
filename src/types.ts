export type ProjectType =
  | "Website"
  | "Android App"
  | "iOS App"
  | "Desktop Software"
  | "SaaS Platform"
  | "Web + App Combo"
  | "Custom Solution";

export type PackageTier = "Basic" | "Standard" | "Premium" | "Enterprise";

export interface ProjectOptions {
  pages: number;
  authRequired: boolean;
  adminDashboard: boolean;
  databaseRequired: boolean;
  paymentGateway: boolean;
  aiFeatures: boolean;
  notifications: boolean;
  chatSystem: boolean;
  multiLanguage: boolean;
  darkMode: boolean;
  apiIntegrations: boolean;
  hostingMaintenance: boolean;
}

export interface PriceEstimate {
  cost: number;
  timeline: string; // e.g. "3-4 weeks"
  complexity: "Low" | "Medium" | "High" | "Very High";
  recommendedPackage: PackageTier;
  breakdown: { item: string; price: number }[];
}

export interface Invoice {
  id: string;
  amount: number;
  status: "Draft" | "Sent" | "Paid" | "Refunded";
  description: string;
  dueDate: string;
  issuedDate: string;
}

export interface ChatMessage {
  id: string;
  sender: "customer" | "admin" | "ai";
  text: string;
  timestamp: string;
}

export interface SupportTicket {
  id: string;
  subject: string;
  description: string;
  status: "Open" | "In Progress" | "Resolved" | "Closed";
  createdAt: string;
  responses: {
    id: string;
    sender: "customer" | "admin";
    text: string;
    timestamp: string;
  }[];
}

export interface ProjectOrder {
  id: string;
  title: string;
  description: string;
  projectType: ProjectType;
  tier: PackageTier;
  options: ProjectOptions;
  estimate: PriceEstimate;
  status: "Draft" | "Awaiting Advance" | "Pending Verification" | "In Progress" | "Testing" | "Completed" | "Cancelled";
  customer: {
    name: string;
    email: string;
    phone: string;
  };
  paymentDetails?: {
    screenshot?: string; // base64 or file name
    utr?: string;
    paymentMethod?: string;
    amountPaid?: number;
    paidAt?: string;
  };
  invoices: Invoice[];
  chat: ChatMessage[];
  createdAt: string;
  proposal?: string; // AI generated proposal markdown
  couponCode?: string;
  discountPercentage?: number;
}

export interface UPISettings {
  upiId: string;
  phoneNumber: string;
  qrCodeUrl: string; // standard QR image or placeholder
  bankAccountName: string;
  bankAccountNumber: string;
  bankIFSC: string;
}

export interface BlogItem {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  author: string;
}

export interface ActivityLog {
  id: string;
  action: string;
  timestamp: string;
  user: string;
}
