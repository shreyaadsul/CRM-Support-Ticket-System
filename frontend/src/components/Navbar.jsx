import React from 'react';
import { Ticket, Plus, Activity, Menu } from 'lucide-react';

/**
 * Navbar Component (SaaS Header)
 * 
 * Requirements kept:
 * - CRM Ticket Hub title
 * - Customer Support Dashboard subtitle
 * - Backend Status Badge
 * - New Ticket Button trigger
 * - Hamburger toggle button for mobile sidebar navigation
 */
const Navbar = ({ onOpenCreateModal, onToggleSidebar }) => {
  return (
    <header className="navbar">
      <div className="brand">
        {/* Hamburger Menu Toggle (Visible on Mobile/Tablet) */}
        <button
          type="button"
          className="hamburger-btn"
          onClick={onToggleSidebar}
          aria-label="Open Navigation Sidebar"
        >
          <Menu size={20} />
        </button>

        <div className="brand-icon">
          <Ticket size={24} />
        </div>
        <div>
          <h1 className="brand-title">CRM Ticket Hub</h1>
          <span className="brand-subtitle">Customer Support Dashboard</span>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', flexWrap: 'wrap' }}>
        <div 
          style={{ 
            display: 'flex', 
            alignItems: 'center', 
            gap: '0.45rem', 
            fontSize: '0.8rem', 
            fontWeight: 600,
            color: '#059669',
            background: '#ECFDF5',
            padding: '0.35rem 0.8rem',
            borderRadius: '20px',
            border: '1px solid #A7F3D0'
          }}
        >
          <Activity size={14} />
          <span>Flask Backend API Live</span>
        </div>

        <button 
          className="btn-primary" 
          onClick={onOpenCreateModal}
          id="create-ticket-nav-btn"
        >
          <Plus size={18} />
          <span>New Ticket</span>
        </button>
      </div>
    </header>
  );
};

export default Navbar;
