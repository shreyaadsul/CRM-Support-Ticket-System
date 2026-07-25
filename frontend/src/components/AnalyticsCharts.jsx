import React, { useMemo } from 'react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  Tooltip, 
  Legend, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid 
} from 'recharts';

/**
 * AnalyticsCharts Component
 * 
 * Why updated:
 * Section 2: Real-time Analytics charts (Donut Chart & Line Chart).
 * Section ID: #analytics-section for sidebar smooth scrolling.
 */
const AnalyticsCharts = ({ tickets = [] }) => {
  const donutData = useMemo(() => {
    const openCount = tickets.filter(t => t.status?.toLowerCase() === 'open').length;
    const inProgressCount = tickets.filter(t => t.status?.toLowerCase() === 'in progress').length;
    const closedCount = tickets.filter(t => t.status?.toLowerCase() === 'closed').length;

    return [
      { name: 'Open', value: openCount, color: '#10B981' },
      { name: 'In Progress', value: inProgressCount, color: '#F59E0B' },
      { name: 'Closed', value: closedCount, color: '#3B82F6' },
    ];
  }, [tickets]);

  const lineData = useMemo(() => {
    if (!tickets.length) return [];

    const dateCounts = {};
    const sorted = [...tickets].sort((a, b) => new Date(a.created_at) - new Date(b.created_at));

    sorted.forEach((t) => {
      if (!t.created_at) return;
      try {
        const dateObj = new Date(t.created_at);
        const formattedDate = dateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
        dateCounts[formattedDate] = (dateCounts[formattedDate] || 0) + 1;
      } catch {
        // Fallback
      }
    });

    return Object.keys(dateCounts).map((date) => ({
      date,
      tickets: dateCounts[date],
    }));
  }, [tickets]);

  return (
    <section id="analytics-section" style={{ scrollMarginTop: '6rem', marginBottom: '2.5rem' }}>
      <div style={{ marginBottom: '1.25rem' }}>
        <h2 style={{ fontSize: '1.3rem', fontWeight: 800, color: 'var(--text-main)', letterSpacing: '-0.02em' }}>
          Analytics & Insights
        </h2>
        <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
          Real-time ticket status distribution and creation trends
        </p>
      </div>

      <div className="analytics-grid">
        {/* Chart 1: Donut Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">Tickets by Status</h3>
            <span className="chart-subtitle">Distribution across active statuses</span>
          </div>

          <div style={{ width: '100%', height: 260 }}>
            {tickets.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={donutData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {donutData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#FFFFFF', 
                      borderColor: '#E5E7EB', 
                      borderRadius: '10px',
                      boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
                      fontSize: '0.85rem'
                    }} 
                  />
                  <Legend verticalAlign="bottom" height={36} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                No ticket data available for distribution chart.
              </div>
            )}
          </div>
        </div>

        {/* Chart 2: Line Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <h3 className="chart-title">Tickets Over Time</h3>
            <span className="chart-subtitle">Volume of tickets created over time</span>
          </div>

          <div style={{ width: '100%', height: 260 }}>
            {lineData.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={lineData} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F1F5F9" />
                  <XAxis dataKey="date" stroke="#94A3B8" fontSize={12} tickLine={false} />
                  <YAxis stroke="#94A3B8" fontSize={12} tickLine={false} allowDecimals={false} />
                  <Tooltip 
                    contentStyle={{ 
                      backgroundColor: '#FFFFFF', 
                      borderColor: '#E5E7EB', 
                      borderRadius: '10px',
                      boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)',
                      fontSize: '0.85rem'
                    }} 
                  />
                  <Line 
                    type="monotone" 
                    dataKey="tickets" 
                    stroke="#4F46E5" 
                    strokeWidth={3} 
                    dot={{ fill: '#4F46E5', r: 4 }} 
                    activeDot={{ r: 6, stroke: '#EEF2FF', strokeWidth: 2 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            ) : (
              <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                No ticket trend data available.
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AnalyticsCharts;
