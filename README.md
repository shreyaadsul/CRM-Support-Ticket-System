# CRM Support Ticket System

A full-stack Customer Relationship Management (CRM) platform built with a Python Flask backend and SQLite database (React frontend pending).

## Table of Contents
- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Features](#features)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Backend Setup](#backend-setup)
  - [Running the Server](#running-the-server)
- [API Documentation](#api-documentation)
- [Database Schema](#database-schema)
- [Environment Variables](#environment-variables)
- [License](#license)

---

## Overview
This CRM system provides a ticketing and customer support management backend. It allows creating tickets with auto-generated sequential ticket IDs (e.g. `TKT-001`), filtering and searching tickets, retrieving detailed ticket timelines with notes, and updating ticket status alongside internal staff notes.

---

## Tech Stack
- **Backend:** Python 3.x, Flask, Flask-SQLAlchemy, Flask-CORS
- **Database:** SQLite (`database.db`)
- **Frontend:** React (To be initialized in future steps)

---

## Project Structure
```
CRM/
├── backend/
│   ├── app.py           # Flask app factory, CORS & Blueprint initialization
│   ├── config.py        # App configuration & SQLAlchemy instance
│   ├── models.py        # Ticket & Note database models
│   ├── routes.py        # API Blueprint routes & business logic
│   ├── database.db      # SQLite database file
│   └── requirements.txt # Python package dependencies
├── frontend/            # (Frontend code setup pending)
├── .gitignore           # Git ignore rules for Python & React
├── requirements.txt     # Root dependencies
└── README.md            # Documentation
```

---

## Features
- [x] **Flask Application Factory & Modular Architecture**
- [x] **SQLAlchemy Database Models (`Ticket` & `Note`)**
- [x] **Create Support Ticket API (`POST /api/tickets`)**
  - Auto-generated sequential IDs (`TKT-001`, `TKT-002`, ...)
  - Request body field validation
- [x] **Get Support Tickets List (`GET /api/tickets`)**
  - Ordered by newest first
  - Multi-field search parameter (`search`)
  - Status filter parameter (`status`)
- [x] **Get Ticket Details (`GET /api/tickets/<ticket_id>`)**
  - Returns ticket metadata with attached notes ordered oldest first
- [x] **Update Ticket API (`PUT /api/tickets/<ticket_id>`)**
  - Status update validation (`Open`, `In Progress`, `Closed`)
  - Internal note appending
  - Automatic `updated_at` timestamp refresh
- [ ] **React Frontend Interface** *(Pending)*

---

## Getting Started

### Prerequisites
- Python 3.8+ (Python 3.14 recommended)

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
3. Install backend dependencies:
   ```bash
   pip install -r requirements.txt
   ```

### Running the Server
To launch the Flask development server:
```bash
python app.py
```
The API server will run at: `http://127.0.0.1:5000`

---

## API Documentation

### 1. Create Ticket
- **Endpoint:** `POST /api/tickets`
- **Request Body:**
  ```json
  {
    "customer_name": "John Doe",
    "customer_email": "john@example.com",
    "subject": "Login Issue",
    "description": "Unable to log in to account."
  }
  ```
- **Response (201 Created):**
  ```json
  {
    "success": true,
    "ticket_id": "TKT-001",
    "message": "Ticket created successfully."
  }
  ```

### 2. Get All Tickets
- **Endpoint:** `GET /api/tickets`
- **Query Parameters:**
  - `search` *(optional)*: Search across `ticket_id`, `customer_name`, `customer_email`, and `subject`.
  - `status` *(optional)*: Filter by status (`Open`, `In Progress`, `Closed`).
- **Response (200 OK):**
  ```json
  {
    "success": true,
    "count": 1,
    "tickets": [
      {
        "ticket_id": "TKT-001",
        "customer_name": "John Doe",
        "customer_email": "john@example.com",
        "subject": "Login Issue",
        "status": "Open",
        "created_at": "2026-07-25T07:08:16.792764"
      }
    ]
  }
  ```

### 3. Get Ticket Details
- **Endpoint:** `GET /api/tickets/<ticket_id>`
- **Response (200 OK):**
  ```json
  {
    "success": true,
    "ticket": {
      "ticket_id": "TKT-001",
      "customer_name": "John Doe",
      "customer_email": "john@example.com",
      "subject": "Login Issue",
      "description": "Unable to log in to account.",
      "status": "Open",
      "created_at": "2026-07-25T07:08:16.792764",
      "updated_at": "2026-07-25T07:08:16.792767",
      "notes": [
        {
          "id": 1,
          "note": "Customer contacted.",
          "created_at": "2026-07-25T08:01:37.284899"
        }
      ]
    }
  }
  ```

### 4. Update Ticket
- **Endpoint:** `PUT /api/tickets/<ticket_id>`
- **Request Body:**
  ```json
  {
    "status": "In Progress",
    "note": "Customer contacted. Waiting for confirmation."
  }
  ```
- **Response (200 OK):**
  ```json
  {
    "success": true,
    "message": "Ticket updated successfully."
  }
  ```

---

## Database Schema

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

## Environment Variables
Optional configuration variables (set in environment or `.env` file):
```env
FLASK_ENV=development
SECRET_KEY=dev-secret-key-change-in-production
DATABASE_URL=sqlite:///database.db
```

---

## License
MIT License
