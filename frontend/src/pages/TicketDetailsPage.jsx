import React, { useState, useEffect, useCallback } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  User, 
  Mail, 
  Calendar, 
  Clock, 
  MessageSquare, 
  AlertCircle, 
  Loader2, 
  FileText, 
  Save, 
  CheckCircle2,
  Ticket
} from 'lucide-react';
import { fetchTicketById, updateTicket } from '../services/api';

/**
 * TicketDetailsPage Component
 * 
 * Why created:
 * Replaces the ticket details modal with a dedicated React page component at route `/tickets/:ticketId`.
 * Reuses existing API services `fetchTicketById` (GET /api/tickets/:ticketId) and `updateTicket` (PUT /api/tickets/:ticketId).
 * Features:
 * - "Back to Dashboard" navigation trigger
 * - Full customer metadata and problem description
 * - Status update dropdown (Open, In Progress, Closed)
 * - Internal notes textarea and timeline log
 */
const TicketDetailsPage = () => {
  const { ticketId } = useParams();
  const navigate = useNavigate();

  // State 1: Ticket data object from GET /api/tickets/:ticketId
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // State 2: Update status form
  const [updateStatus, setUpdateStatus] = useState('');
  const [newNote, setNewNote] = useState('');
  const [updateLoading, setUpdateLoading] = useState(false);
  const [updateSuccess, setUpdateSuccess] = useState(null);
  const [updateError, setUpdateError] = useState(null);

  /**
   * Fetch ticket details by ticketId
   */
  const loadTicketDetails = useCallback(async () => {
    if (!ticketId) return;

    setLoading(true);
    setError(null);

    try {
      const data = await fetchTicketById(ticketId);
      if (data.success) {
        setTicket(data.ticket);
        setUpdateStatus(data.ticket.status);
      } else {
        setError(data.message || 'Failed to fetch ticket details.');
      }
    } catch (err) {
      console.error('Error fetching ticket details:', err);
      const serverMsg = err.response?.data?.message || 'Failed to fetch ticket details from Flask backend.';
      setError(serverMsg);
    } finally {
      setLoading(false);
    }
  }, [ticketId]);

  useEffect(() => {
    loadTicketDetails();
  }, [loadTicketDetails]);

  /**
   * Submit Ticket Update (PUT /api/tickets/:ticketId)
   */
  const handleUpdateSubmit = async (e) => {
    e.preventDefault();
    setUpdateError(null);
    setUpdateSuccess(null);

    const trimmedNote = newNote.trim();
    const updatePayload = {
      status: updateStatus,
    };
    if (trimmedNote) {
      updatePayload.note = trimmedNote;
    }

    setUpdateLoading(true);

    try {
      const data = await updateTicket(ticketId, updatePayload);

      if (data.success) {
        setUpdateSuccess(data.message || 'Ticket updated successfully!');
        setNewNote(''); // Clear note input
        
        // Refresh ticket details on page
        await loadTicketDetails();

        setTimeout(() => {
          setUpdateSuccess(null);
        }, 3000);
      } else {
        setUpdateError(data.message || 'Failed to update ticket.');
      }
    } catch (err) {
      console.error('Error updating ticket:', err);
      const serverMsg = err.response?.data?.message || 'Failed to update ticket. Please check Flask server connection.';
      setUpdateError(serverMsg);
    } finally {
      setUpdateLoading(false);
    }
  };

  /**
   * Format ISO Date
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
        minute: '2-digit',
      });
    } catch {
      return isoString;
    }
  };

  /**
   * Status CSS Class mapping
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
    <div style={{ maxWidth: '1000px', margin: '0 auto', padding: '1.5rem 1rem 4rem 1rem' }}>
      {/* Top Header Controls: Back Button & Title */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.75rem', flexWrap: 'wrap', gap: '1rem' }}>
        <button
          type="button"
          className="btn-secondary"
          onClick={() => navigate('/')}
          style={{ padding: '0.55rem 1.1rem', fontSize: '0.88rem' }}
        >
          <ArrowLeft size={16} />
          <span>Back to Dashboard</span>
        </button>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <span className="ticket-id-pill" style={{ fontSize: '0.95rem', padding: '0.35rem 0.8rem' }}>
            {ticketId}
          </span>
          {ticket && (
            <span className={`status-badge ${getStatusClass(ticket.status)}`} style={{ fontSize: '0.85rem', padding: '0.35rem 0.85rem' }}>
              <span className="status-dot" />
              {ticket.status}
            </span>
          )}
        </div>
      </div>

      {/* Loading Spinner */}
      {loading && (
        <div className="table-container" style={{ textAlign: 'center', padding: '4rem 1.5rem' }}>
          <Loader2 size={36} className="spin" style={{ animation: 'spin 1s linear infinite', color: 'var(--primary)', margin: '0 auto 1rem auto' }} />
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Loading ticket details...</p>
        </div>
      )}

      {/* Error Alert */}
      {error && !loading && (
        <div className="alert alert-error">
          <AlertCircle size={20} />
          <div style={{ flex: 1 }}>
            <strong>Error Loading Ticket: </strong>
            <span>{error}</span>
          </div>
          <button className="btn-secondary" onClick={loadTicketDetails} style={{ padding: '0.25rem 0.6rem', fontSize: '0.8rem' }}>
            Retry
          </button>
        </div>
      )}

      {/* Main Ticket Details View */}
      {!loading && !error && ticket && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
          {/* Card 1: Subject & Contact Overview */}
          <div 
            style={{ 
              background: '#FFFFFF', 
              border: '1px solid var(--border-color)', 
              borderRadius: 'var(--radius-card)', 
              padding: '1.75rem',
              boxShadow: 'var(--shadow-card)'
            }}
          >
            <h1 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.75rem', lineHeight: '1.3' }}>
              {ticket.subject}
            </h1>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1.25rem', fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Calendar size={15} style={{ color: 'var(--text-dim)' }} />
                <span>Created: {formatDate(ticket.created_at)}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <Clock size={15} style={{ color: 'var(--text-dim)' }} />
                <span>Last Updated: {formatDate(ticket.updated_at)}</span>
              </div>
            </div>

            {/* Customer Details Box */}
            <div 
              style={{ 
                background: 'var(--bg-input)', 
                border: '1px solid var(--border-color)', 
                borderRadius: '12px', 
                padding: '1rem 1.25rem',
                display: 'flex',
                alignItems: 'center',
                gap: '1.75rem',
                flexWrap: 'wrap'
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                <User size={16} style={{ color: 'var(--primary)' }} />
                <strong style={{ color: 'var(--text-main)' }}>Customer Name:</strong>
                <span>{ticket.customer_name}</span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.9rem' }}>
                <Mail size={16} style={{ color: 'var(--status-closed-text)' }} />
                <strong style={{ color: 'var(--text-main)' }}>Email Address:</strong>
                <a href={`mailto:${ticket.customer_email}`} style={{ color: 'var(--primary)', textDecoration: 'none' }}>
                  {ticket.customer_email}
                </a>
              </div>
            </div>
          </div>

          {/* Card 2: Problem Description */}
          <div 
            style={{ 
              background: '#FFFFFF', 
              border: '1px solid var(--border-color)', 
              borderRadius: 'var(--radius-card)', 
              padding: '1.75rem',
              boxShadow: 'var(--shadow-card)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.75rem', color: 'var(--text-muted)', fontSize: '0.95rem', fontWeight: 700 }}>
              <FileText size={18} style={{ color: 'var(--primary)' }} />
              <span>Problem Description</span>
            </div>

            <div 
              style={{ 
                background: '#F8FAFC', 
                border: '1px solid var(--border-color)', 
                borderRadius: '12px', 
                padding: '1.25rem',
                fontSize: '0.95rem',
                color: 'var(--text-main)',
                whiteSpace: 'pre-wrap',
                lineHeight: '1.65'
              }}
            >
              {ticket.description}
            </div>
          </div>

          {/* Card 3: Update Ticket Status & Add Note */}
          <div 
            style={{ 
              background: '#FFFFFF', 
              border: '1px solid var(--border-color)', 
              borderRadius: 'var(--radius-card)', 
              padding: '1.75rem',
              boxShadow: 'var(--shadow-card)'
            }}
          >
            <h2 style={{ fontSize: '1.1rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '1.25rem' }}>
              Update Ticket Status & Add Internal Note
            </h2>

            <form onSubmit={handleUpdateSubmit}>
              {/* Success Banner */}
              {updateSuccess && (
                <div className="alert alert-success">
                  <CheckCircle2 size={18} />
                  <span>{updateSuccess}</span>
                </div>
              )}

              {/* Error Banner */}
              {updateError && (
                <div className="alert alert-error">
                  <AlertCircle size={18} />
                  <span>{updateError}</span>
                </div>
              )}

              {/* Status Select Dropdown */}
              <div className="form-group">
                <label className="form-label" htmlFor="page_update_status">
                  Update Ticket Status
                </label>
                <select
                  id="page_update_status"
                  className="form-select"
                  style={{ width: '100%', maxWidth: '320px' }}
                  value={updateStatus}
                  onChange={(e) => setUpdateStatus(e.target.value)}
                  disabled={updateLoading}
                >
                  <option value="Open">Open</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Closed">Closed</option>
                </select>
              </div>

              {/* Internal Note Textarea */}
              <div className="form-group" style={{ marginBottom: '1.25rem' }}>
                <label className="form-label" htmlFor="page_new_note">
                  Add Internal Note
                </label>
                <textarea
                  id="page_new_note"
                  className="form-textarea"
                  placeholder="Enter internal comment or progress note for support staff..."
                  rows={4}
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  disabled={updateLoading}
                />
              </div>

              {/* Save Button */}
              <div>
                <button
                  type="submit"
                  className="btn-primary"
                  disabled={updateLoading}
                  style={{ padding: '0.7rem 1.5rem' }}
                >
                  {updateLoading ? (
                    <>
                      <Loader2 size={18} className="spin" style={{ animation: 'spin 1s linear infinite' }} />
                      <span>Saving Changes...</span>
                    </>
                  ) : (
                    <>
                      <Save size={18} />
                      <span>Save Changes</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          {/* Card 4: Internal Notes Timeline Log */}
          <div 
            style={{ 
              background: '#FFFFFF', 
              border: '1px solid var(--border-color)', 
              borderRadius: 'var(--radius-card)', 
              padding: '1.75rem',
              boxShadow: 'var(--shadow-card)'
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '1.25rem', color: 'var(--text-main)', fontSize: '1.05rem', fontWeight: 800 }}>
              <MessageSquare size={18} style={{ color: 'var(--primary)' }} />
              <span>Internal Notes Timeline ({ticket.notes ? ticket.notes.length : 0})</span>
            </div>

            {ticket.notes && ticket.notes.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {ticket.notes.map((noteItem) => (
                  <div 
                    key={noteItem.id} 
                    style={{
                      background: '#F8FAFC',
                      border: '1px solid var(--border-color)',
                      borderRadius: '12px',
                      padding: '1rem 1.25rem'
                    }}
                  >
                    <div style={{ fontSize: '0.78rem', color: 'var(--text-secondary)', fontWeight: 600, marginBottom: '0.4rem' }}>
                      {formatDate(noteItem.created_at)}
                    </div>
                    <div style={{ fontSize: '0.92rem', color: 'var(--text-main)', whiteSpace: 'pre-wrap', lineHeight: '1.5' }}>
                      {noteItem.note}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div 
                style={{ 
                  textAlign: 'center', 
                  padding: '2rem 1.5rem', 
                  background: '#F8FAFC', 
                  borderRadius: '12px', 
                  color: 'var(--text-secondary)',
                  fontSize: '0.9rem'
                }}
              >
                No internal notes added yet for this ticket.
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default TicketDetailsPage;
