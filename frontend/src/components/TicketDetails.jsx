import React, { useState, useEffect, useCallback } from 'react';
import { X, User, Mail, Calendar, Clock, MessageSquare, AlertCircle, Loader2, FileText, Save, CheckCircle2 } from 'lucide-react';
import { fetchTicketById, updateTicket } from '../services/api';

/**
 * TicketDetails Component (Light Mode SaaS Redesign)
 * 
 * Features:
 * - White modal (#FFFFFF), rounded 20px, soft shadow
 * - Full detail view of ticket and customer info
 * - Status dropdown switcher (Open, In Progress, Closed)
 * - Internal notes textarea & history timeline
 */
const TicketDetails = ({ ticketId, isOpen, onClose, onTicketUpdated }) => {
  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const [updateStatus, setUpdateStatus] = useState('');
  const [newNote, setNewNote] = useState('');
  const [updateLoading, setUpdateLoading] = useState(false);
  const [updateSuccess, setUpdateSuccess] = useState(null);
  const [updateError, setUpdateError] = useState(null);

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
    if (isOpen && ticketId) {
      loadTicketDetails();
      setNewNote('');
      setUpdateSuccess(null);
      setUpdateError(null);
    } else {
      setTicket(null);
      setError(null);
    }
  }, [isOpen, ticketId, loadTicketDetails]);

  if (!isOpen) return null;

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
        setNewNote('');
        
        await loadTicketDetails();

        if (onTicketUpdated) {
          onTicketUpdated(ticketId);
        }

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
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '760px' }}>
        {/* Modal Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <span className="ticket-id-pill" style={{ fontSize: '0.9rem', padding: '0.3rem 0.75rem' }}>
              {ticketId}
            </span>
            <h2 className="modal-title">Ticket Details & Management</h2>
          </div>
          <button 
            type="button" 
            className="close-btn" 
            onClick={onClose}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Content Body */}
        <div className="modal-body">
          {/* Loading State */}
          {loading && (
            <div style={{ textAlign: 'center', padding: '3rem 1rem' }}>
              <Loader2 size={36} className="spin" style={{ animation: 'spin 1s linear infinite', color: 'var(--primary)', margin: '0 auto 1rem auto' }} />
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>Loading ticket details...</p>
            </div>
          )}

          {/* Error State */}
          {error && !loading && (
            <div className="alert alert-error">
              <AlertCircle size={20} />
              <div style={{ flex: 1 }}>
                <strong>Error: </strong>
                <span>{error}</span>
              </div>
              <button className="btn-secondary" onClick={loadTicketDetails} style={{ padding: '0.25rem 0.6rem', fontSize: '0.8rem' }}>
                Retry
              </button>
            </div>
          )}

          {/* Ticket Details Body */}
          {!loading && !error && ticket && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Header Info */}
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '1rem' }}>
                <div>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: '0.5rem', color: 'var(--text-main)' }}>
                    {ticket.subject}
                  </h3>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Calendar size={14} />
                      <span>Created: {formatDate(ticket.created_at)}</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                      <Clock size={14} />
                      <span>Updated: {formatDate(ticket.updated_at)}</span>
                    </div>
                  </div>
                </div>

                <span className={`status-badge ${getStatusClass(ticket.status)}`} style={{ fontSize: '0.85rem', padding: '0.4rem 0.9rem' }}>
                  <span className="status-dot" />
                  {ticket.status}
                </span>
              </div>

              {/* Customer Contact Meta */}
              <div 
                style={{ 
                  background: 'var(--bg-input)', 
                  border: '1px solid var(--border-color)', 
                  borderRadius: '12px', 
                  padding: '1rem 1.25rem',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.5rem',
                  flexWrap: 'wrap'
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  <User size={16} style={{ color: 'var(--primary)' }} />
                  <strong style={{ color: 'var(--text-main)' }}>Customer:</strong>
                  <span>{ticket.customer_name}</span>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.9rem' }}>
                  <Mail size={16} style={{ color: 'var(--status-closed-text)' }} />
                  <strong style={{ color: 'var(--text-main)' }}>Email:</strong>
                  <span>{ticket.customer_email}</span>
                </div>
              </div>

              {/* Problem Description */}
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', marginBottom: '0.5rem', color: 'var(--text-muted)', fontSize: '0.88rem', fontWeight: 600 }}>
                  <FileText size={16} />
                  <span>Problem Description</span>
                </div>
                <div 
                  style={{ 
                    background: '#F8FAFC', 
                    border: '1px solid var(--border-color)', 
                    borderRadius: '12px', 
                    padding: '1.1rem',
                    fontSize: '0.92rem',
                    color: 'var(--text-main)',
                    whiteSpace: 'pre-wrap',
                    lineHeight: '1.6'
                  }}
                >
                  {ticket.description}
                </div>
              </div>

              {/* Update Ticket & Add Note Form */}
              <form 
                onSubmit={handleUpdateSubmit}
                style={{
                  background: '#F8FAFC',
                  border: '1px solid var(--border-color)',
                  borderRadius: '14px',
                  padding: '1.25rem',
                }}
              >
                <h4 style={{ fontSize: '0.98rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--primary)' }}>
                  Update Ticket Status & Add Note
                </h4>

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

                {/* Status Dropdown Select */}
                <div className="form-group">
                  <label className="form-label" htmlFor="update_status">
                    Ticket Status
                  </label>
                  <select
                    id="update_status"
                    className="form-select"
                    style={{ width: '100%' }}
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
                <div className="form-group" style={{ marginBottom: '1rem' }}>
                  <label className="form-label" htmlFor="new_note">
                    Add Internal Note
                  </label>
                  <textarea
                    id="new_note"
                    className="form-textarea"
                    placeholder="Enter internal comment or update note for support staff..."
                    rows={3}
                    value={newNote}
                    onChange={(e) => setNewNote(e.target.value)}
                    disabled={updateLoading}
                    style={{ minHeight: '80px', background: '#FFFFFF' }}
                  />
                </div>

                {/* Save Button */}
                <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                  <button
                    type="submit"
                    className="btn-primary"
                    disabled={updateLoading}
                    id="save-ticket-update-btn"
                  >
                    {updateLoading ? (
                      <>
                        <Loader2 size={16} className="spin" style={{ animation: 'spin 1s linear infinite' }} />
                        <span>Saving Changes...</span>
                      </>
                    ) : (
                      <>
                        <Save size={16} />
                        <span>Save Changes</span>
                      </>
                    )}
                  </button>
                </div>
              </form>

              {/* Internal Notes History */}
              <div style={{ paddingTop: '1rem', borderTop: '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-muted)', fontSize: '0.9rem', fontWeight: 700 }}>
                  <MessageSquare size={16} style={{ color: 'var(--primary)' }} />
                  <span>Internal Notes Log ({ticket.notes ? ticket.notes.length : 0})</span>
                </div>

                {ticket.notes && ticket.notes.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', marginTop: '0.85rem' }}>
                    {ticket.notes.map((noteItem) => (
                      <div 
                        key={noteItem.id} 
                        style={{
                          background: '#F8FAFC',
                          border: '1px solid var(--border-color)',
                          borderRadius: '10px',
                          padding: '0.85rem 1rem'
                        }}
                      >
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '0.3rem' }}>
                          {formatDate(noteItem.created_at)}
                        </div>
                        <div style={{ fontSize: '0.88rem', color: 'var(--text-main)', whiteSpace: 'pre-wrap' }}>
                          {noteItem.note}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div 
                    style={{ 
                      textAlign: 'center', 
                      padding: '1.5rem', 
                      background: '#F8FAFC', 
                      borderRadius: '10px', 
                      marginTop: '0.75rem',
                      color: 'var(--text-secondary)',
                      fontSize: '0.88rem'
                    }}
                  >
                    No internal notes added yet for this ticket.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default TicketDetails;
