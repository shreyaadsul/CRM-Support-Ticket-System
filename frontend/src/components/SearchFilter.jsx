import React from 'react';
import { Search, Filter, RotateCcw, RefreshCw } from 'lucide-react';

/**
 * SearchFilter Component (SaaS Light Refresh)
 * 
 * Requirements:
 * - Search input with rounded search field and search icon
 * - Status dropdown (All, Open, In Progress, Closed)
 * - Refresh button & Clear Filters
 * - Everything aligned cleanly in a single horizontal bar
 */
const SearchFilter = ({
  searchTerm,
  setSearchTerm,
  selectedStatus,
  setSelectedStatus,
  onClearFilters,
  onRefresh,
  loading = false,
}) => {
  const statusOptions = [
    { label: 'All Statuses', value: '' },
    { label: 'Open', value: 'Open' },
    { label: 'In Progress', value: 'In Progress' },
    { label: 'Closed', value: 'Closed' },
  ];

  const hasActiveFilters = Boolean(searchTerm.trim() || selectedStatus);

  return (
    <div className="filter-bar">
      {/* Search Input Field */}
      <div className="search-box">
        <Search className="search-icon" size={18} />
        <input
          type="text"
          className="search-input"
          placeholder="Search by Ticket ID, Customer, Email, or Subject..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          aria-label="Search tickets"
        />
      </div>

      {/* Filter Controls & Action Buttons in One Row */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
        {/* Status Dropdown */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Filter size={16} style={{ color: 'var(--text-secondary)' }} />
          <select
            className="form-select"
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            aria-label="Filter by status"
          >
            {statusOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Clear Filters Button */}
        {hasActiveFilters && (
          <button
            type="button"
            className="btn-secondary"
            onClick={onClearFilters}
            style={{ padding: '0.6rem 0.9rem', fontSize: '0.85rem' }}
            title="Reset filters"
          >
            <RotateCcw size={14} />
            <span>Clear</span>
          </button>
        )}

        {/* Refresh Button */}
        {onRefresh && (
          <button
            type="button"
            className="btn-secondary"
            onClick={onRefresh}
            disabled={loading}
            style={{ padding: '0.6rem 1rem', fontSize: '0.85rem' }}
            title="Refresh tickets list"
          >
            <RefreshCw size={14} className={loading ? 'spin' : ''} style={loading ? { animation: 'spin 1s linear infinite' } : {}} />
            <span>Refresh</span>
          </button>
        )}
      </div>
    </div>
  );
};

export default SearchFilter;
