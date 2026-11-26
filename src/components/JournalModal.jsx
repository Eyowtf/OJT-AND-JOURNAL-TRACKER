import React, { useState, useEffect } from 'react';
import { X, BookOpen, Calendar, Clock, Tag } from 'lucide-react';
import { getTodayString } from '../utils/dateUtils';

export default function JournalModal({
  isOpen,
  onClose,
  journalToEdit,
  initialDate,
  onSaveJournal
}) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState(initialDate || getTodayString());
  const [learned, setLearned] = useState('');
  const [accomplishments, setAccomplishments] = useState('');
  const [blockers, setBlockers] = useState('');
  const [hours, setHours] = useState('8');
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState([]);

  useEffect(() => {
    if (journalToEdit) {
      setTitle(journalToEdit.title || '');
      setDate(journalToEdit.date || getTodayString());
      setLearned(journalToEdit.learned || '');
      setAccomplishments(journalToEdit.accomplishments || '');
      setBlockers(journalToEdit.blockers || '');
      setHours(String(journalToEdit.hours || 8));
      setTags(journalToEdit.tags || []);
    } else {
      setTitle('');
      setDate(initialDate || getTodayString());
      setLearned('');
      setAccomplishments('');
      setBlockers('');
      setHours('8');
      setTags(['OJT', 'DailyLog']);
    }
  }, [journalToEdit, initialDate, isOpen]);

  if (!isOpen) return null;

  const handleAddTag = (e) => {
    if ((e.key === 'Enter' || e.key === ',') && tagInput.trim()) {
      e.preventDefault();
      const cleanTag = tagInput.trim().replace(/^#/, '');
      if (!tags.includes(cleanTag)) {
        setTags([...tags, cleanTag]);
      }
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter(t => t !== tagToRemove));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!learned.trim() && !title.trim() && !accomplishments.trim()) return;

    onSaveJournal({
      id: journalToEdit ? journalToEdit.id : undefined,
      title: title.trim() || `Daily Journal: ${date}`,
      date,
      learned: learned.trim(),
      accomplishments: accomplishments.trim(),
      blockers: blockers.trim(),
      hours: parseFloat(hours) || 8,
      tags
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '600px' }}>
        <div className="modal-header">
          <div className="modal-title">
            <BookOpen size={18} color="var(--accent-blue)" />
            <span>{journalToEdit ? 'Edit Journal Entry' : 'Daily Journal: What I Learned Today'}</span>
          </div>
          <button className="btn-icon-subtle" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 140px', gap: '12px' }}>
              <div className="form-group">
                <label className="form-label">Journal Title / Main Focus *</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. REST API design & Git rebase"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  autoFocus
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                />
              </div>
            </div>

            {/* What I learned today */}
            <div className="form-group">
              <label className="form-label" style={{ color: '#93c5fd' }}>
                💡 What I Learned Today *
              </label>
              <textarea
                className="form-textarea"
                style={{ minHeight: '80px', borderColor: 'rgba(59,130,246,0.3)' }}
                placeholder="Key concepts learned, technologies explored, mentor guidance, or new techniques..."
                value={learned}
                onChange={(e) => setLearned(e.target.value)}
                required
              />
            </div>

            {/* Accomplishments */}
            <div className="form-group">
              <label className="form-label">Tasks & Work Accomplished</label>
              <textarea
                className="form-textarea"
                style={{ minHeight: '65px' }}
                placeholder="Tickets worked on, pull requests submitted, meetings attended..."
                value={accomplishments}
                onChange={(e) => setAccomplishments(e.target.value)}
              />
            </div>

            {/* Blockers */}
            <div className="form-group">
              <label className="form-label">Blockers or Challenges (Optional)</label>
              <input
                type="text"
                className="form-input"
                placeholder="Any difficulty encountered or help needed from mentor..."
                value={blockers}
                onChange={(e) => setBlockers(e.target.value)}
              />
            </div>

            {/* Hours and Tags */}
            <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: '12px' }}>
              <div className="form-group">
                <label className="form-label">Hours Logged</label>
                <input
                  type="number"
                  step="0.5"
                  className="form-input"
                  value={hours}
                  onChange={(e) => setHours(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Tags (Type and press Enter)</label>
                <input
                  type="text"
                  className="form-input"
                  placeholder="e.g. Git, React, Docker..."
                  value={tagInput}
                  onChange={(e) => setTagInput(e.target.value)}
                  onKeyDown={handleAddTag}
                />
              </div>
            </div>

            {/* Tag Pills */}
            {tags.length > 0 && (
              <div className="journal-tags">
                {tags.map((t, idx) => (
                  <span key={idx} className="journal-tag" style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
                    #{t}
                    <button
                      type="button"
                      onClick={() => handleRemoveTag(t)}
                      style={{ background: 'transparent', border: 'none', color: '#9ca3af', cursor: 'pointer', fontSize: '12px' }}
                    >
                      ×
                    </button>
                  </span>
                ))}
              </div>
            )}
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-header" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-header btn-header-primary">
              {journalToEdit ? 'Save Changes' : 'Save Journal Entry'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
