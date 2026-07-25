import React, { useState } from 'react';
import { X, Send, AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import { createTicket } from '../services/api';

/**
 * TicketForm Component (Light Mode SaaS Redesign)
 * 
 * Modals redesign:
 * - White background (#FFFFFF), rounded 20px, soft shadow
 * - Modern inputs, accessible labels
 * - Filled Indigo primary action button & clear loading indicators
 */
const TicketForm = ({ isOpen, onClose, onTicketCreated }) => {
  const [formData, setFormData] = useState({
    customer_name: '',
    customer_email: '',
    subject: '',
    description: '',
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
    if (error) setError(null);
  };

  const validateForm = () => {
    const name = formData.customer_name.trim();
    const email = formData.customer_email.trim();
    const subject = formData.subject.trim();
    const description = formData.description.trim();

    if (!name) return 'Customer Name is required.';
    if (!email) return 'Customer Email is required.';
    
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) return 'Please enter a valid email address.';

    if (!subject) return 'Ticket Subject is required.';
    if (!description) return 'Ticket Description is required.';

    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);

    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    const payload = {
      customer_name: formData.customer_name.trim(),
      customer_email: formData.customer_email.trim(),
      subject: formData.subject.trim(),
      description: formData.description.trim(),
    };

    setLoading(true);

    try {
      const data = await createTicket(payload);

      if (data.success) {
        setSuccessMessage(`Ticket created successfully! Ticket ID: ${data.ticket_id}`);
        setFormData({
          customer_name: '',
          customer_email: '',
          subject: '',
          description: '',
        });

        if (onTicketCreated) {
          onTicketCreated(data.ticket_id);
        }

        setTimeout(() => {
          setSuccessMessage(null);
          onClose();
        }, 1500);
      } else {
        setError(data.message || 'Failed to create ticket.');
      }
    } catch (err) {
      console.error('Error creating ticket:', err);
      const serverMessage = err.response?.data?.message || 'Server error. Please ensure Flask backend is running.';
      setError(serverMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="modal-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div 
              style={{ 
                width: '38px', 
                height: '38px', 
                borderRadius: '10px', 
                background: 'var(--primary-light)',
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                color: 'var(--primary)'
              }}
            >
              <Send size={18} />
            </div>
            <h2 className="modal-title">Create New Support Ticket</h2>
          </div>
          <button 
            type="button" 
            className="close-btn" 
            onClick={onClose}
            aria-label="Close Modal"
          >
            <X size={20} />
          </button>
        </div>

        {/* Modal Form Body */}
        <form onSubmit={handleSubmit} className="modal-body">
          {/* Success Banner */}
          {successMessage && (
            <div className="alert alert-success">
              <CheckCircle2 size={18} />
              <span>{successMessage}</span>
            </div>
          )}

          {/* Error Banner */}
          {error && (
            <div className="alert alert-error">
              <AlertCircle size={18} />
              <span>{error}</span>
            </div>
          )}

          {/* Field 1: Customer Name */}
          <div className="form-group">
            <label className="form-label" htmlFor="customer_name">
              Customer Name <span style={{ color: '#EF4444' }}>*</span>
            </label>
            <input
              type="text"
              id="customer_name"
              name="customer_name"
              className="form-input"
              placeholder="e.g. John Doe"
              value={formData.customer_name}
              onChange={handleChange}
              disabled={loading}
            />
          </div>

          {/* Field 2: Customer Email */}
          <div className="form-group">
            <label className="form-label" htmlFor="customer_email">
              Customer Email <span style={{ color: '#EF4444' }}>*</span>
            </label>
            <input
              type="email"
              id="customer_email"
              name="customer_email"
              className="form-input"
              placeholder="e.g. john@example.com"
              value={formData.customer_email}
              onChange={handleChange}
              disabled={loading}
            />
          </div>

          {/* Field 3: Subject */}
          <div className="form-group">
            <label className="form-label" htmlFor="subject">
              Ticket Subject <span style={{ color: '#EF4444' }}>*</span>
            </label>
            <input
              type="text"
              id="subject"
              name="subject"
              className="form-input"
              placeholder="Brief summary of the issue (e.g. Login Issue)"
              value={formData.subject}
              onChange={handleChange}
              disabled={loading}
            />
          </div>

          {/* Field 4: Description */}
          <div className="form-group">
            <label className="form-label" htmlFor="description">
              Description <span style={{ color: '#EF4444' }}>*</span>
            </label>
            <textarea
              id="description"
              name="description"
              className="form-textarea"
              placeholder="Provide detailed information regarding the support request..."
              value={formData.description}
              onChange={handleChange}
              disabled={loading}
            />
          </div>

          {/* Form Actions */}
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '0.75rem', marginTop: '1.5rem' }}>
            <button
              type="button"
              className="btn-secondary"
              onClick={onClose}
              disabled={loading}
            >
              Cancel
            </button>
            
            <button
              type="submit"
              className="btn-primary"
              disabled={loading}
              id="submit-ticket-btn"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="spin" style={{ animation: 'spin 1s linear infinite' }} />
                  <span>Creating Ticket...</span>
                </>
              ) : (
                <>
                  <Send size={18} />
                  <span>Create Ticket</span>
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default TicketForm;
