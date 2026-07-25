import React from 'react';
import { Routes, Route } from 'react-router-dom';
import DashboardPage from './pages/DashboardPage';
import TicketDetailsPage from './pages/TicketDetailsPage';

/**
 * App Component
 * 
 * Why updated:
 * Configures client-side routing using React Router.
 * Routes:
 * - `/` -> DashboardPage (220px Sidebar Layout, KPI cards, Analytics, Search & Data Table)
 * - `/tickets/:ticketId` -> TicketDetailsPage (Dedicated Ticket Details Page)
 */
function App() {
  return (
    <Routes>
      <Route path="/" element={<DashboardPage />} />
      <Route path="/tickets/:ticketId" element={<TicketDetailsPage />} />
    </Routes>
  );
}

export default App;
