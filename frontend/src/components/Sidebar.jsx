import React from 'react';
import { 
  LayoutDashboard, 
  BarChart3, 
  Ticket, 
  Settings, 
  X, 
  ShieldCheck,
  UserCheck
} from 'lucide-react';

/**
 * Sidebar Component
 * 
 * Why created:
 * Provides an Enterprise SaaS Left Navigation Sidebar (220px fixed on desktop).
 * Supports smooth scrolling to sections (#dashboard-section, #analytics-section, #tickets-section, #settings-section),
 * active state highlighting, mobile drawer overlay toggle, and bottom user avatar profile badge.
 */
const Sidebar = ({ activeSection, setActiveSection, isOpen, onClose }) => {
  const navItems = [
    { id: 'dashboard-section', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'analytics-section', label: 'Analytics', icon: BarChart3 },
    { id: 'tickets-section', label: 'Tickets', icon: Ticket },
    { id: 'settings-section', label: 'Settings', icon: Settings },
  ];

  const handleNavClick = (sectionId) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (onClose) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile Drawer Overlay Backdrop */}
      {isOpen && (
        <div 
          className="sidebar-backdrop"
          onClick={onClose}
        />
      )}

      <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
        {/* Top App Logo Header in Sidebar */}
        <div className="sidebar-header">
          <div className="brand" style={{ gap: '0.65rem' }}>
            <div 
              style={{
                width: '36px',
                height: '36px',
                borderRadius: '10px',
                background: 'linear-gradient(135deg, #4F46E5, #6366F1)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF'
              }}
            >
              <Ticket size={20} />
            </div>
            <div>
              <div style={{ fontSize: '1.05rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: '1.2' }}>
                CRM Hub
              </div>
              <div style={{ fontSize: '0.72rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                Support Suite
              </div>
            </div>
          </div>

          {/* Close button for Mobile */}
          <button 
            type="button" 
            className="mobile-close-btn"
            onClick={onClose}
            aria-label="Close sidebar navigation"
          >
            <X size={18} />
          </button>
        </div>

        {/* Navigation Menu Links */}
        <nav className="sidebar-nav">
          <div className="nav-group-title">Navigation</div>
          {navItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                className={`nav-item ${isActive ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                <IconComponent size={18} className="nav-icon" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer - User Profile & Version */}
        <div className="sidebar-footer">
          <div className="user-profile">
            <div className="avatar">
              <UserCheck size={18} />
            </div>
            <div className="user-info">
              <div className="user-name">Alex Morgan</div>
              <div className="user-role">Senior Support Lead</div>
            </div>
          </div>

          <div className="version-badge">
            <ShieldCheck size={13} />
            <span>v2.4.0 Enterprise</span>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
