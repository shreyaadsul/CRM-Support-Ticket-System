import React from 'react';
import { User, Mail, Calendar, ArrowRight } from 'lucide-react';

/**
 * TicketCard Component
 * 
 * Why it was created:
 * Reusable child component to render an individual CRM ticket card in the ticket grid.
 * Displays key ticket details including Ticket ID, Subject, Customer Name, Email,
 * Status Badge, Created Timestamp, and a "View Details" action trigger.
 * 
 * Props:
 * - ticket (object): Ticket object containing ticket_id, customer_name, customer_email, subject, status, created_at
 * - onViewDetails (function): Placeholder callback for viewing ticket details (wired in Step 5)
 */
const TicketCard = ({ ticket, onViewDetails }) => {
  const {
    ticket_id,
    customer_name,
    customer_email,
    subject,
    status,
    created_at
  } = ticket;

  /**
   * Helper function to format ISO date string into human-readable format.
   */
  const formatDate = (isoString) => {
    if (!isoString) return 'N/A';
    try {
      const date = new Date(isoString);
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    } catch {
      return isoString;
    }
  };

  /**
   * Normalizes status string for CSS class mapping (e.g. "In Progress" -> "in-progress")
   */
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
    <div className="ticket-card" onClick={() => onViewDetails && onViewDetails(ticket_id)}>
      {/* Header: Ticket ID & Status Badge */}
      <div className="card-header">
        <span className="ticket-id">{ticket_id}</span>
        <span className={`status-badge ${getStatusClass(status)}`}>
          <span className="status-dot" />
          {status}
        </span>
      </div>

      {/* Body: Subject */}
      <h3 className="ticket-subject">{subject}</h3>

      {/* Customer Info */}
      <div className="ticket-customer">
        <div className="customer-avatar">
          {customer_name ? customer_name.charAt(0).toUpperCase() : 'U'}
        </div>
        <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
          <div style={{ color: 'var(--text-main)', fontWeight: 600, fontSize: '0.88rem' }}>
            {customer_name}
          </div>
          <div style={{ color: 'var(--text-dim)', fontSize: '0.78rem' }}>
            {customer_email}
          </div>
        </div>
      </div>

      {/* Card Footer: Timestamp & View Details Button */}
      <div className="card-footer">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', color: 'var(--text-dim)' }}>
          <Calendar size={14} />
          <span>{formatDate(created_at)}</span>
        </div>

        <button 
          className="btn-secondary" 
          style={{ padding: '0.35rem 0.75rem', fontSize: '0.8rem', borderRadius: '8px' }}
          onClick={(e) => {
            e.stopPropagation();
            if (onViewDetails) onViewDetails(ticket_id);
          }}
        >
          <span>View Details</span>
          <ArrowRight size={14} />
        </button>
      </div>
    </div>
  );
};

export default TicketCard;
