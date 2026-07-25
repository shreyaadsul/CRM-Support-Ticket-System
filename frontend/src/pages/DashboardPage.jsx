import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Navbar from '../components/Navbar';
import KpiCards from '../components/KpiCards';
import AnalyticsCharts from '../components/AnalyticsCharts';
import SearchFilter from '../components/SearchFilter';
import TicketList from '../components/TicketList';
import TicketForm from '../components/TicketForm';
import { CheckCircle2, Server, ShieldCheck, Database } from 'lucide-react';

/**
 * DashboardPage Component
 * 
 * Why created:
 * Top-level dashboard page rendered at route `/`.
 * Contains the 220px Sidebar, Navbar header, KPI Overview cards, Analytics charts,
 * Search toolbar, Support tickets SaaS data table, and Create Ticket modal dialog.
 */
const DashboardPage = () => {
  // 1. Sidebar Active Section State & Mobile Drawer Open State
  const [activeSection, setActiveSection] = useState('dashboard-section');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // 2. All Tickets array state for KPI cards & Analytics charts computation
  const [allTickets, setAllTickets] = useState([]);

  // 3. Modals State
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  // 4. Notification Toast State
  const [lastCreatedId, setLastCreatedId] = useState(null);

  // 5. Auto-refresh Trigger State for TicketList
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  // 6. Search & Filter States
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');

  // Sidebar Handlers
  const handleToggleSidebar = () => setIsSidebarOpen((prev) => !prev);
  const handleCloseSidebar = () => setIsSidebarOpen(false);

  // Modal Handlers
  const handleOpenCreateModal = () => setIsCreateModalOpen(true);
  const handleCloseCreateModal = () => setIsCreateModalOpen(false);

  // Search & Filter Handlers
  const handleClearFilters = () => {
    setSearchTerm('');
    setSelectedStatus('');
  };

  const handleRefreshList = () => {
    setRefreshTrigger((prev) => prev + 1);
  };

  const handleTicketCreated = (newTicketId) => {
    setLastCreatedId(newTicketId);
    setRefreshTrigger((prev) => prev + 1);
  };

  // IntersectionObserver to sync active nav item with scrolling position
  useEffect(() => {
    const sections = ['dashboard-section', 'analytics-section', 'tickets-section', 'settings-section'];
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="app-layout">
      {/* 1. Left Sidebar Navigation (220px fixed) */}
      <Sidebar 
        activeSection={activeSection}
        setActiveSection={setActiveSection}
        isOpen={isSidebarOpen}
        onClose={handleCloseSidebar}
      />

      {/* 2. Main Content Container */}
      <div className="main-content">
        {/* Header Navbar */}
        <Navbar 
          onOpenCreateModal={handleOpenCreateModal}
          onToggleSidebar={handleToggleSidebar}
        />

        {/* Notification Toast when Ticket Created */}
        {lastCreatedId && (
          <div 
            className="alert alert-success" 
            style={{ 
              marginBottom: '1.5rem', 
              justifyContent: 'space-between',
              animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <CheckCircle2 size={20} />
              <span>
                Success! Support Ticket <strong style={{ color: 'var(--text-main)' }}>{lastCreatedId}</strong> created successfully.
              </span>
            </div>
            <button 
              onClick={() => setLastCreatedId(null)}
              style={{ background: 'transparent', border: 'none', color: 'inherit', cursor: 'pointer', fontSize: '0.8rem', textDecoration: 'underline' }}
            >
              Dismiss
            </button>
          </div>
        )}

        {/* Section 1: Dashboard Overview (KPI Cards) */}
        <KpiCards tickets={allTickets} />

        {/* Section 2: Real-Time Analytics Charts */}
        <AnalyticsCharts tickets={allTickets} />

        {/* Section 3 & 4: Search Toolbar & Support Tickets Data Table */}
        <main>
          <SearchFilter 
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
            selectedStatus={selectedStatus}
            setSelectedStatus={setSelectedStatus}
            onClearFilters={handleClearFilters}
            onRefresh={handleRefreshList}
          />

          <TicketList 
            searchTerm={searchTerm}
            selectedStatus={selectedStatus}
            refreshTrigger={refreshTrigger}
            onTicketsLoaded={setAllTickets}
          />
        </main>

        {/* Section 5: Settings Section (System Info) */}
        <section id="settings-section" style={{ scrollMarginTop: '6rem', marginTop: '3rem' }}>
          <div style={{ marginBottom: '1.25rem' }}>
            <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em' }}>
              CRM Settings & Environment
            </h2>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              Backend architecture details and active API endpoints
            </p>
          </div>

          <div className="settings-card">
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                <div style={{ padding: '0.6rem', background: 'var(--primary-light)', borderRadius: '10px', color: 'var(--primary)' }}>
                  <Server size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>Flask Backend Server</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Python 3 + SQLAlchemy</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                <div style={{ padding: '0.6rem', background: '#ECFDF5', borderRadius: '10px', color: '#10B981' }}>
                  <Database size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>SQLite Database</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}><code>database.db</code> (Persistent)</div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                <div style={{ padding: '0.6rem', background: '#EFF6FF', borderRadius: '10px', color: '#3B82F6' }}>
                  <ShieldCheck size={20} />
                </div>
                <div>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700, color: 'var(--text-main)' }}>REST API Host</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}><code>http://127.0.0.1:5000/api</code></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* Create Ticket Form Modal */}
      <TicketForm 
        isOpen={isCreateModalOpen}
        onClose={handleCloseCreateModal}
        onTicketCreated={handleTicketCreated}
      />
    </div>
  );
};

export default DashboardPage;
