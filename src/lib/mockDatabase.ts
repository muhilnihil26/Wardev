import { ProjectOrder, UPISettings, SupportTicket } from "../types";

const ORDERS_KEY = "war-dev-orders";
const UPI_KEY = "war-dev-upi";
const TICKETS_KEY = "war-dev-tickets";
const CURRENT_USER_KEY = "war-dev-user";

const defaultUpi: UPISettings = {
  upiId: "warrior.dev@oksbi",
  phoneNumber: "+919876543210",
  qrCodeUrl: "https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=upi://pay?pa=warrior.dev@oksbi%26pn=Warrior%20Developers%26am=0%26cu=INR",
  bankAccountName: "Warrior Developers PVT LTD",
  bankAccountNumber: "98765432109876",
  bankIFSC: "SBIN0001234"
};

const initialOrders: ProjectOrder[] = [
  {
    id: "WD-8291",
    title: "E-Commerce Footwear Store",
    description: "Sleek online retail platform with custom catalog, cart, stripe gateway, and a glowing aesthetic reminiscent of Nike.",
    projectType: "Website",
    tier: "Standard",
    options: {
      pages: 8,
      authRequired: true,
      adminDashboard: true,
      databaseRequired: true,
      paymentGateway: true,
      aiFeatures: false,
      notifications: true,
      chatSystem: false,
      multiLanguage: false,
      darkMode: true,
      apiIntegrations: true,
      hostingMaintenance: true
    },
    estimate: {
      cost: 2400,
      timeline: "3-4 weeks",
      complexity: "Medium",
      recommendedPackage: "Standard",
      breakdown: [
        { item: "Base Website React Layouts", price: 1200 },
        { item: "8 Interactive Storefront Pages", price: 640 },
        { item: "Stripe & UPI payment setup", price: 400 },
        { item: "PostgreSQL Database Catalog schema", price: 160 }
      ]
    },
    status: "In Progress",
    customer: {
      name: "Siddhesh Muhil",
      email: "muhilsiddhesh.in@gmail.com",
      phone: "+919876543211"
    },
    invoices: [
      {
        id: "INV-101",
        amount: 720, // 30% advance
        status: "Paid",
        description: "30% Development Advance Deposit",
        dueDate: "2026-06-30",
        issuedDate: "2026-06-24"
      },
      {
        id: "INV-102",
        amount: 1680,
        status: "Sent",
        description: "Remaining milestone project delivery",
        dueDate: "2026-07-20",
        issuedDate: "2026-06-24"
      }
    ],
    chat: [
      { id: "1", sender: "admin", text: "Hello Siddhesh, we have received your advance payment. The database architecture is finalized!", timestamp: "2026-06-24T10:15:00Z" }
    ],
    createdAt: "2026-06-24T07:00:00Z"
  }
];

const initialTickets: SupportTicket[] = [
  {
    id: "TCK-540",
    subject: "Domain mapping assistance",
    description: "I need help linking my GoDaddy custom domain to the Vercel hosting platform.",
    status: "Open",
    createdAt: "2026-06-24T08:30:00Z",
    responses: []
  }
];

export const mockDatabase = {
  getOrders: (): ProjectOrder[] => {
    const saved = localStorage.getItem(ORDERS_KEY);
    if (!saved) {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(initialOrders));
      return initialOrders;
    }
    return JSON.parse(saved);
  },

  saveOrders: (orders: ProjectOrder[]) => {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  },

  addOrder: (order: ProjectOrder) => {
    const orders = mockDatabase.getOrders();
    orders.unshift(order);
    mockDatabase.saveOrders(orders);
  },

  updateOrder: (updatedOrder: ProjectOrder) => {
    const orders = mockDatabase.getOrders();
    const index = orders.findIndex((o) => o.id === updatedOrder.id);
    if (index !== -1) {
      orders[index] = updatedOrder;
      mockDatabase.saveOrders(orders);
    }
  },

  getUpiSettings: (): UPISettings => {
    const saved = localStorage.getItem(UPI_KEY);
    if (!saved) {
      localStorage.setItem(UPI_KEY, JSON.stringify(defaultUpi));
      return defaultUpi;
    }
    return JSON.parse(saved);
  },

  saveUpiSettings: (settings: UPISettings) => {
    localStorage.setItem(UPI_KEY, JSON.stringify(settings));
  },

  getTickets: (): SupportTicket[] => {
    const saved = localStorage.getItem(TICKETS_KEY);
    if (!saved) {
      localStorage.setItem(TICKETS_KEY, JSON.stringify(initialTickets));
      return initialTickets;
    }
    return JSON.parse(saved);
  },

  saveTickets: (tickets: SupportTicket[]) => {
    localStorage.setItem(TICKETS_KEY, JSON.stringify(tickets));
  },

  getLogs: (): any[] => {
    const saved = localStorage.getItem("war-dev-logs");
    if (!saved) {
      const defaultLogs = [
        { id: "1", user: "System", action: "War.Dev sandbox environment initialized successfully", timestamp: new Date().toISOString() }
      ];
      localStorage.setItem("war-dev-logs", JSON.stringify(defaultLogs));
      return defaultLogs;
    }
    return JSON.parse(saved);
  },

  addLog: (user: string, action: string) => {
    const logs = mockDatabase.getLogs();
    logs.unshift({
      id: Math.random().toString(36).substring(2, 9),
      user,
      action,
      timestamp: new Date().toISOString()
    });
    localStorage.setItem("war-dev-logs", JSON.stringify(logs.slice(0, 100))); // Limit to 100 logs
  },

  getCurrentUser: () => {
    const saved = localStorage.getItem(CURRENT_USER_KEY);
    if (!saved) {
      const defaultUser = { name: "Guest User", email: "guest@example.com", phone: "+919876543201", isLoggedIn: false, method: "" };
      localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(defaultUser));
      return defaultUser;
    }
    return JSON.parse(saved);
  },

  saveCurrentUser: (user: any) => {
    localStorage.setItem(CURRENT_USER_KEY, JSON.stringify(user));
  }
};
