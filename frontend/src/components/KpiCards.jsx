import React from 'react';
import { Ticket, Clock, PlayCircle, CheckCircle2 } from 'lucide-react';

/**
 * KpiCards Component
 * 
 * Why updated:
 * Section 1: Dashboard Overview KPI metrics cards.
 * Section ID: #dashboard-section for sidebar smooth scrolling.
 * Values are calculated dynamically from the tickets array fetched from backend.
 */
const KpiCards = ({ tickets = [] }) => {
  const totalCount = tickets.length;
  const openCount = tickets.filter(t => t.status?.toLowerCase() === 'open').length;
  const inProgressCount = tickets.filter(t => t.status?.toLowerCase() === 'in progress').length;
  const closedCount = tickets.filter(t => t.status?.toLowerCase() === 'closed').length;

  const kpis = [
    {
      id: 'total',
      title: 'Total Tickets',
      value: totalCount,
      caption: 'All Support Tickets',
      icon: Ticket,
      iconBg: '#EEF2FF',
      iconColor: '#4F46E5',
    },
    {
      id: 'open',
      title: 'Open Tickets',
      value: openCount,
      caption: 'Pending Resolution',
      icon: Clock,
      iconBg: '#ECFDF5',
      iconColor: '#10B981',
    },
    {
      id: 'in-progress',
      title: 'In Progress',
      value: inProgressCount,
      caption: 'Active Investigations',
      icon: PlayCircle,
      iconBg: '#FFFBEB',
      iconColor: '#F59E0B',
    },
    {
      id: 'closed',
      title: 'Closed Tickets',
      value: closedCount,
      caption: 'Resolved Issues',
      icon: CheckCircle2,
      iconBg: '#EFF6FF',
      iconColor: '#3B82F6',
    }
  ];

  return (
    <section id="dashboard-section" style={{ scrollMarginTop: '6rem', marginBottom: '2.25rem' }}>
      {/* Section Header */}
      <div style={{ marginBottom: '1.25rem' }}>
        <h2 style={{ fontSize: '1.4rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em' }}>
          Dashboard Overview
        </h2>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Summary of all support tickets
        </p>
      </div>

      {/* 4 KPI Cards Grid */}
      <div className="kpi-grid">
        {kpis.map((kpi) => {
          const IconComponent = kpi.icon;
          return (
            <div 
              key={kpi.id} 
              className="kpi-card"
              style={{ borderTop: `3px solid ${kpi.iconColor}` }}
            >
              <div className="kpi-header">
                <span className="kpi-title">{kpi.title}</span>
                <div 
                  className="kpi-icon-wrapper" 
                  style={{ background: kpi.iconBg, color: kpi.iconColor }}
                >
                  <IconComponent size={20} />
                </div>
              </div>

              <div>
                <div className="kpi-value">{kpi.value}</div>
                <div className="kpi-caption">{kpi.caption}</div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default KpiCards;
