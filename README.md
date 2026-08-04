# SmartEats Web Platform 🍔 🚀

> **SmartEats** is a modern, AI-powered food delivery platform built for speed, reliability, and an exceptional user experience. This repository contains the **Frontend Web Application** powered by Next.js 15, React 19, and Tailwind CSS.

![SmartEats Web Dashboard](https://via.placeholder.com/1200x600?text=SmartEats+Platform+Dashboard)

## 🌟 Key Features

### For Customers
- **AI-Powered Natural Language Search**: Say exactly what you want ("Spicy vegan food under $15") and our AI assistant will find it for you using semantic search.
- **Real-Time Order Tracking**: Watch your order progress from the kitchen to your doorstep with live map updates and push notifications.
- **Personalized Recommendations**: Get smart food recommendations based on your past orders and dietary preferences.
- **Seamless Checkout**: Lightning-fast cart management and secure payment processing.

### For Restaurant Owners
- **Live Order Management**: Accept, prepare, and hand off orders with an intuitive, real-time dashboard.
- **Analytics & Insights**: View detailed sales metrics and customer trends.
- **Menu Customization**: Easily manage categories, items, modifiers, and dynamic pricing.

### For Delivery Drivers
- **Smart Routing**: Optimized delivery routes powered by Mapbox integration.
- **Real-Time Status**: Instantly accept deliveries and update statuses on the go.

## 🛠️ Tech Stack

This frontend is designed for performance, modularity, and rapid iteration:

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **UI Library**: [React 19](https://react.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) + [shadcn/ui](https://ui.shadcn.com/)
- **State Management**: [Zustand](https://zustand-demo.pmnd.rs/) (Client State) + [TanStack Query](https://tanstack.com/query/latest) (Server State & Caching)
- **Forms & Validation**: React Hook Form + Zod
- **API Communication**: Axios (with global interceptors for JWT auth)
- **Icons**: Lucide React

## 🏗️ Architecture & Project Structure

The project follows a **Feature-Sliced Design (FSD)** inspired architecture. Instead of organizing files by type (e.g., all components together, all hooks together), files are grouped by *feature* (e.g., Auth, Orders, AI-Assistant). This ensures the codebase remains highly maintainable as it scales.

```
src/
├── app/              # Next.js 15 App Router pages & layouts
├── features/         # Feature-based modules (The core logic)
│   ├── ai-assistant/ # AI Chatbot & semantic search
│   ├── auth/         # Login, Register, JWT handling
│   ├── cart/         # Shopping cart state & UI
│   ├── orders/       # Order tracking & management
│   └── restaurants/  # Restaurant discovery & menus
├── components/       # Shared UI components (shadcn/ui)
├── lib/              # Core utilities (Axios client, utils)
└── store/            # Global Zustand stores (if outside features)
```

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) (v20+) and [pnpm](https://pnpm.io/) installed.

### 1. Clone & Install

```bash
git clone https://github.com/your-username/smarteats.git
cd smarteats/Web\ FrontEnd
pnpm install
```

### 2. Environment Variables

Create a `.env` file based on the `.env.example`:

```bash
cp .env.example .env
```

If you are running the **SmartEats Backend Microservices** locally, the defaults will automatically route API requests to `localhost:3001` - `3006`. If you are deploying to production, replace these with your AWS EKS ingress endpoints.

### 3. Run the Development Server

```bash
pnpm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The page will auto-update as you edit the files.

## 🔗 Backend Integration

This frontend interfaces with a highly scalable, distributed backend consisting of 7 distinct microservices (Auth, Users, Restaurants, Orders, Delivery, AI, Notifications) orchestrated via Kubernetes (AWS EKS) and communicating via Apache Kafka.

All API calls are automatically proxied through the Next.js development server (configured in `next.config.ts`) to avoid CORS issues during local development.

---

*Built with ❤️ for a smarter dining experience.*
