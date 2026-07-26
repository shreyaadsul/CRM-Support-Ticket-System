# CRM Support Ticket System - Full Stack Enterprise SaaS

A full-stack Customer Relationship Management (CRM) platform built with a **Python Flask** REST API, **SQLite** database, and a modern **React (Vite)** Light Mode Enterprise SaaS dashboard inspired by Stripe, Linear, HubSpot, Zendesk, and Intercom.

---

## 📋 Table of Contents
- [Overview](#overview)
- [Live Deployment](#live-deployment)
- [Tech Stack](#tech-stack)
- [Project Architecture](#project-architecture)
- [Features](#features)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Frontend Setup](#frontend-setup)
- [Deployment Details](#deployment-details)
- [API Documentation](#api-documentation)
- [Frontend Routes](#frontend-routes)
- [Database Schema](#database-schema)
- [License](#license)

---

## 🚀 Overview
The CRM Support Ticket System provides an end-to-end customer support ticketing workflow.
- **Backend**: Exposes clean RESTful APIs for creating tickets with auto-generated sequential IDs (e.g. `TKT-001`), searching, filtering by status, fetching detailed ticket timelines, and updating ticket status alongside internal staff notes.
- **Frontend**: Offers a responsive 220px Left Sidebar layout, dynamic KPI overview cards, interactive Recharts analytics (Donut & Line charts), a real-time data table, modal creation dialogs, and a dedicated ticket details page powered by React Router.

---

## 🌐 Live Deployment

- **Frontend Application**: Deployed on **Vercel**
- **Backend REST API**: Deployed on **Render** — [`https://crm-support-ticket-system.onrender.com`](https://crm-support-ticket-system.onrender.com)

> ⚡ **Note on Initial Load Time**: The backend service is hosted on **Render's Free Tier**. If the application has been idle, the server automatically spins down to conserve resources. As a result, the initial request or page load may take **30 to 60 seconds** for the backend to wake up. Once active, all subsequent requests respond immediately.

---

## 🛠️ Tech Stack

### Backend
- **Core**: Python 3.x, Flask, Flask-SQLAlchemy, Flask-CORS, Gunicorn
- **Database**: SQLite (`database.db`)
- **Hosting**: Render

### Frontend
- **Framework & Tooling**: React 19 (Vite)
- **HTTP Client**: Axios
- **Routing**: React Router DOM (`react-router-dom`)
- **Analytics & Charts**: Recharts
- **Icons**: Lucide React (`lucide-react`)
- **Styling**: Modern Vanilla CSS with CSS custom properties (variables), responsive flex/grid layouts, and 18px border radius design tokens.
- **Hosting**: Vercel

---

## 📁 Project Architecture

```
CRM/
├── backend/
│   ├── app.py           # Flask application factory & CORS configuration
│   ├── config.py        # Environment configuration & SQLAlchemy binding
│   ├── models.py        # Ticket & Note database models
│   ├── routes.py        # Flask Blueprint API endpoints
│   ├── database.db      # SQLite database file
│   ├── Procfile         # Gunicorn process deployment descriptor for Render
│   └── requirements.txt # Python package dependencies
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Sidebar.jsx          # Fixed 220px Left Navigation Sidebar
│   │   │   ├── Navbar.jsx           # Top header with status badge & action button
│   │   │   ├── KpiCards.jsx         # Dynamic KPI metrics summary cards
│   │   │   ├── AnalyticsCharts.jsx  # Recharts Donut & Line charts
│   │   │   ├── SearchFilter.jsx     # Horizontal search & status dropdown toolbar
│   │   │   ├── TicketList.jsx       # Professional SaaS Data Table
│   │   │   ├── TicketForm.jsx       # Modal dialog for creating support tickets
│   │   │   └── TicketDetails.jsx    # Presentational modal details
│   │   ├── pages/
│   │   │   ├── DashboardPage.jsx    # Main Dashboard Page (Route `/`)
│   │   │   └── TicketDetailsPage.jsx# Dedicated Ticket Details Page (Route `/tickets/:ticketId`)
│   │   ├── services/
│   │   │   └── api.js              # Axios service mapped to Render REST endpoints
│   │   ├── App.jsx                  # React Router routes setup
│   │   ├── main.jsx                 # Entry point with BrowserRouter wrapper
│   │   └── index.css                # Light Mode SaaS CSS design system
│   ├── package.json
│   ├── vercel.json              # Vercel SPA rewrite configuration
│   └── vite.config.js
└── README.md
```

---

## ✨ Features

- [x] **Sequential Ticket ID Generation**: Generates sequential IDs (`TKT-001`, `TKT-002`, ...).
- [x] **Multi-Field Search & Status Filtering**: Real-time server-side search across ID, customer name, email, and subject.
- [x] **Dynamic KPI Metrics Cards**: Real-time counts for Total, Open, In Progress, and Closed tickets.
- [x] **Interactive Analytics**:
  - **Donut Chart**: Ticket distribution by status.
  - **Line Chart**: Ticket creation trend over time.
- [x] **Professional SaaS Support Tickets Table**: Sticky header, row hover states, ID pills, and action buttons.
- [x] **Dedicated Details Page (`/tickets/:ticketId`)**: Complete ticket timeline, problem description, customer contact info, and internal notes log.
- [x] **Status Update & Internal Notes**: Update ticket status (`Open`, `In Progress`, `Closed`) and append staff comments.
- [x] **Responsive Enterprise Layout**: 220px fixed left sidebar on desktop, collapsible mobile drawer, and light theme.

---

## ⚙️ Getting Started

### Prerequisites
- **Node.js** (v18+) & **npm**
- **Python 3.8+**

---

### Backend Setup
1. Navigate to the `backend/` directory:
   ```bash
   cd backend
   ```
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On macOS/Linux:
   source venv/bin/activate
   ```
3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Start the Flask dev server:
   ```bash
   python app.py
   ```
   *The Flask API will run on `http://127.0.0.1:5000`*

---

### Frontend Setup
1. Open a new terminal and navigate to the `frontend/` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite dev server:
   ```bash
   npm run dev
   ```
   *The React App will run on `http://localhost:5173`*

---

## 🚀 Deployment Details

### Backend (Render)
- Deployed as a **Python Web Service** on [Render](https://render.com/).
- Start Command: `gunicorn app:app`
- API Root: `https://crm-support-ticket-system.onrender.com/api`

### Frontend (Vercel)
- Deployed as a **Single Page Application (SPA)** on [Vercel](https://vercel.com/).
- Framework Preset: **Vite**
- Client-side routing supported via `vercel.json` rewrites.

---

## 📡 API Documentation

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/tickets` | Create a new support ticket |
| `GET` | `/api/tickets` | Fetch all tickets (supports `?search=` and `?status=`) |
| `GET` | `/api/tickets/<ticket_id>` | Fetch ticket details with internal notes |
| `PUT` | `/api/tickets/<ticket_id>` | Update ticket status and/or add internal note |

---

## 🗺️ Frontend Routes

| Route | Component | Description |
| :--- | :--- | :--- |
| `/` | `DashboardPage.jsx` | Full Enterprise Dashboard view |
| `/tickets/:ticketId` | `TicketDetailsPage.jsx` | Dedicated Ticket Details & Management Page |

---

## 🗄️ Database Schema

### `tickets` Table
- `id` (Integer, Primary Key)
- `ticket_id` (String(50), Unique, Indexed)
- `customer_name` (String(100))
- `customer_email` (String(120))
- `subject` (String(200))
- `description` (Text)
- `status` (String(20), Default: `'Open'`)
- `created_at` (DateTime, Default: `UTC Now`)
- `updated_at` (DateTime, Default: `UTC Now`, Auto-update)

### `notes` Table
- `id` (Integer, Primary Key)
- `ticket_id` (Integer, Foreign Key -> `tickets.id`)
- `note` (Text)
- `created_at` (DateTime, Default: `UTC Now`)

---

## 📜 License
MIT License
