import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchTickets } from '../services/api';
import { Ticket, AlertCircle, ArrowRight, Calendar } from 'lucide-react';

/**
 * TicketList Component (SaaS Data Table)
 * 
 * Why updated:
 * Connected View Details actions to client-side routing `/tickets/:ticketId` using `useNavigate()`.
 * Renders full ticket data table with sticky header, row hover effects, ID pills, and status badges.
 */
const TicketList = ({ 
  searchTerm = '', 
  selectedStatus = '', 
  refreshTrigger, 
  onTicketsLoaded 
}) => {
  const navigate = useNavigate();
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadTickets = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await fetchTickets(searchTerm, selectedStatus);
      if (data.success) {
        const list = data.tickets || [];
        setTickets(list);
        if (onTicketsLoaded) {
          onTicketsLoaded(list);
        }
      } else {
        setError(data.message || 'Failed to fetch tickets.');
      }
    } catch (err) {
      console.error('Error fetching tickets:', err);
      const serverMsg = err.response?.data?.message || 'Unable to connect to Flask backend. Please ensure the server is running on port 5000.';
      setError(serverMsg);
    } finally {
      setLoading(false);
    }
  }, [searchTerm, selectedStatus, onTicketsLoaded]);

  useEffect(() => {
    loadTickets();
  }, [loadTickets, refreshTrigger]);

  const formatDate = (isoString) => {
    if (!isoString) return 'N/A';
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    } catch {
      return isoString;
    }
  };

  const getStatusClass = (statusStr) => {
    switch (statusStr?.toLowerCase()) {
      case 'in progress':
        return 'in-progress';
      case 'closed':
        return 'closed';
      case 'open':
      default:
        return 'open';
    }
  };

  return (
    <section id="tickets-section" style={{ scrollMarginTop: '6rem' }}>
      {/* Section Subheader */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-main)' }}>
            Support Tickets
          </h2>
          <span 
            style={{ 
              background: 'var(--primary-light)', 
              color: 'var(--primary)', 
              padding: '0.15rem 0.65rem', 
              borderRadius: '12px',
              fontSize: '0.8rem',
              fontWeight: 700
            }}
          >
            {tickets.length} {tickets.length === 1 ? 'Ticket' : 'Tickets'}
          </span>
        </div>
      </div>

      {/* 1. Error Banner */}
      {error && (
        <div className="alert alert-error" style={{ marginBottom: '1.25rem' }}>
          <AlertCircle size={20} />
          <div style={{ flex: 1 }}>
            <strong>Backend Error: </strong>
            <span>{error}</span>
          </div>
          <button 
            className="btn-secondary" 
            onClick={loadTickets}
            style={{ padding: '0.25rem 0.6rem', fontSize: '0.78rem' }}
          >
            Retry
          </button>
        </div>
      )}

      {/* 2. Loading State */}
      {loading && (
        <div className="table-container" style={{ padding: '2rem' }}>
          <div className="skeleton" style={{ height: '40px', marginBottom: '1rem' }} />
          <div className="skeleton" style={{ height: '40px', marginBottom: '1rem' }} />
          <div className="skeleton" style={{ height: '40px', marginBottom: '1rem' }} />
          <div className="skeleton" style={{ height: '40px' }} />
        </div>
      )}

      {/* 3. Empty State */}
      {!loading && !error && tickets.length === 0 && (
        <div className="empty-state">
          <Ticket className="empty-icon" />
          <h3 style={{ fontSize: '1.1rem', fontWeight: 700, marginBottom: '0.5rem', color: 'var(--text-main)' }}>
            No Support Tickets Found
          </h3>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', maxWidth: '440px', margin: '0 auto' }}>
            {searchTerm || selectedStatus
              ? `No tickets found matching "${searchTerm || selectedStatus}". Try clearing or adjusting your search filters.`
              : 'There are currently no support tickets in the system. Click "+ New Ticket" above to create one.'}
          </p>
        </div>
      )}

      {/* 4. Professional SaaS Support Tickets Table */}
      {!loading && !error && tickets.length > 0 && (
        <div className="table-container">
          <table className="crm-table">
            <thead>
              <tr>
                <th>Ticket ID</th>
                <th>Customer</th>
                <th>Subject</th>
                <th>Status</th>
                <th>Created Date</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket) => (
                <tr key={ticket.ticket_id} style={{ cursor: 'pointer' }} onClick={() => navigate(`/tickets/${ticket.ticket_id}`)}>
                  {/* Ticket ID */}
                  <td>
                    <span className="ticket-id-pill">{ticket.ticket_id}</span>
                  </td>

                  {/* Customer */}
                  <td>
                    <div style={{ fontWeight: 600, color: 'var(--text-main)' }}>
                      {ticket.customer_name}
                    </div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)' }}>
                      {ticket.customer_email}
                    </div>
                  </td>

                  {/* Subject */}
                  <td style={{ fontWeight: 600, color: 'var(--text-main)', maxWidth: '300px' }}>
                    {ticket.subject}
                  </td>

                  {/* Status Badge */}
                  <td>
                    <span className={`status-badge ${getStatusClass(ticket.status)}`}>
                      <span className="status-dot" />
                      {ticket.status}
                    </span>
                  </td>

                  {/* Created Date */}
                  <td style={{ color: 'var(--text-secondary)', fontSize: '0.84rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Calendar size={14} style={{ color: 'var(--text-dim)' }} />
                      <span>{formatDate(ticket.created_at)}</span>
                    </div>
                  </td>

                  {/* Actions */}
                  <td style={{ textAlign: 'right' }}>
                    <button
                      type="button"
                      className="btn-secondary"
                      onClick={(e) => {
                        e.stopPropagation();
                        navigate(`/tickets/${ticket.ticket_id}`);
                      }}
                      style={{ padding: '0.4rem 0.8rem', fontSize: '0.8rem', borderRadius: '8px' }}
                    >
                      <span>View Details</span>
                      <ArrowRight size={14} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default TicketList;
