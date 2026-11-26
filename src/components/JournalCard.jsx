import React, { useState } from 'react';
import { BookOpen, Plus, Calendar, Clock, Edit2, Trash2, Search, Tag, Sparkles } from 'lucide-react';
import { formatDateShort, getTodayString } from '../utils/dateUtils';

export default function JournalCard({
  journals,
  onAddJournal,
  onEditJournal,
  onDeleteJournal,
  onOpenNewJournalModal
}) {
  const [searchTerm, setSearchTerm] = useState('');
  const todayStr = getTodayString();

  const filteredJournals = journals.filter(j => {
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return (
      (j.title || '').toLowerCase().includes(term) ||
      (j.learned || '').toLowerCase().includes(term) ||
      (j.accomplishments || '').toLowerCase().includes(term) ||
      (j.tags || []).some(t => t.toLowerCase().includes(term))
    );
  });

  const hasTodayEntry = journals.some(j => j.date === todayStr);

  return (
    <div className="dashboard-card">
      <div className="card-top-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <h2 className="card-title">Daily Journal</h2>
          <span 
            style={{ 
              fontSize: '11px', 
              background: 'rgba(255,255,255,0.08)', 
              padding: '2px 8px', 
              borderRadius: '999px',
              color: 'var(--text-secondary)'
            }}
          >
            {journals.length} entries
          </span>
        </div>

        <div className="card-header-actions">
          <button
            onClick={() => onOpenNewJournalModal()}
            className="btn-header"
            style={{ padding: '5px 10px', fontSize: '12px' }}
            title="Create new journal entry"
          >
            <Plus size={14} /> New entry
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="quick-input-bar">
        <Search size={15} color="var(--text-muted)" />
        <input
          type="text"
          className="quick-input"
          placeholder="Search journal entries or learnings..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        {searchTerm && (
          <button 
            type="button" 
            onClick={() => setSearchTerm('')} 
            className="btn-icon-subtle"
            style={{ fontSize: '12px' }}
          >
            ✕
          </button>
        )}
      </div>

      {/* Journal entries scrollable list */}
      <div className="journal-list">
        {filteredJournals.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '36px 16px', color: 'var(--text-muted)' }}>
            No journal entries found. Click below to add today's entry!
          </div>
        ) : (
          filteredJournals.map((journal) => (
            <div key={journal.id} className="journal-card-item">
              <div className="journal-meta-row">
                <div className="journal-date-badge">
                  <Calendar size={13} color="var(--accent-blue)" />
                  <span>{formatDateShort(journal.date)}</span>
                  {journal.date === todayStr && (
                    <span 
                      style={{ 
                        background: 'rgba(34, 197, 94, 0.15)', 
                        color: '#4ade80', 
                        fontSize: '10px', 
                        padding: '1px 6px', 
                        borderRadius: '4px',
                        fontWeight: 700 
                      }}
                    >
                      TODAY
                    </span>
                  )}
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  {journal.hours && (
                    <span className="journal-hours-badge">
                      +{journal.hours} hrs
                    </span>
                  )}

                  <button
                    className="btn-icon-subtle"
                    onClick={() => onEditJournal(journal)}
                    title="Edit journal entry"
                  >
                    <Edit2 size={13} />
                  </button>
                  <button
                    className="btn-icon-subtle btn-icon-danger"
                    onClick={() => onDeleteJournal(journal.id)}
                    title="Delete journal entry"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>

              {journal.title && (
                <h3 className="journal-title">{journal.title}</h3>
              )}

              {/* What I learned today */}
              {journal.learned && (
                <div className="journal-text-block">
                  <div style={{ fontSize: '11px', color: 'var(--accent-blue)', fontWeight: 600, marginBottom: '2px' }}>
                    💡 WHAT I LEARNED:
                  </div>
                  <div>{journal.learned}</div>
                </div>
              )}

              {/* Accomplishments / Work done */}
              {journal.accomplishments && (
                <div style={{ fontSize: '13px', color: '#9ca3af' }}>
                  <span style={{ color: '#e2e8f0', fontWeight: 500 }}>Tasks done: </span>
                  {journal.accomplishments}
                </div>
              )}

              {/* Blockers if any */}
              {journal.blockers && (
                <div style={{ fontSize: '12px', color: '#f87171' }}>
                  <span style={{ fontWeight: 600 }}>Blockers: </span>
                  {journal.blockers}
                </div>
              )}

              {/* Tags */}
              {journal.tags && journal.tags.length > 0 && (
                <div className="journal-tags">
                  {journal.tags.map((tag, idx) => (
                    <span key={idx} className="journal-tag">
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))
        )}
      </div>

      {/* Quick Journal Prompt matching screenshot: "⬜ Daily journal: what I learned today" */}
      <button 
        type="button"
        className="journal-quick-prompt"
        onClick={() => onOpenNewJournalModal(todayStr)}
      >
        <span 
          style={{ 
            width: '18px', 
            height: '18px', 
            borderRadius: '4px', 
            border: '1.5px solid rgba(255,255,255,0.3)',
            display: 'inline-flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '11px'
          }}
        >
          {hasTodayEntry ? '✓' : '+'}
        </span>
        <span>
          {hasTodayEntry 
            ? 'Add another reflection to today\'s journal...' 
            : 'Daily journal: what I learned today'}
        </span>
      </button>
    </div>
  );
}
