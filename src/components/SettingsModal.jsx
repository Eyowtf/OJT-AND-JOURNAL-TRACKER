import React, { useState } from 'react';
import { X, Settings, RotateCcw } from 'lucide-react';

export default function SettingsModal({
  isOpen,
  onClose,
  user,
  onSaveUser,
  onResetDefaults
}) {
  const [name, setName] = useState(user.name);
  const [role, setRole] = useState(user.role);
  const [company, setCompany] = useState(user.company);
  const [targetHours, setTargetHours] = useState(user.targetHours);
  const [startDate, setStartDate] = useState(user.startDate);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveUser({
      name: name.trim() || 'Jose',
      role: role.trim() || 'Intern',
      company: company.trim() || 'Company',
      targetHours: parseInt(targetHours, 10) || 500,
      startDate: startDate || '2026-11-01'
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '480px' }}>
        <div className="modal-header">
          <div className="modal-title">
            <Settings size={18} color="var(--accent-blue)" />
            <span>Settings & Profile</span>
          </div>
          <button className="btn-icon-subtle" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Your Name (Greeting)</label>
              <input
                type="text"
                className="form-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Target OJT Hours</label>
              <input
                type="number"
                className="form-input"
                value={targetHours}
                onChange={(e) => setTargetHours(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">OJT Start Date</label>
              <input
                type="date"
                className="form-input"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">Position / Role</label>
              <input
                type="text"
                className="form-input"
                value={role}
                onChange={(e) => setRole(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Host Training Establishment (Company)</label>
              <input
                type="text"
                className="form-input"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
              />
            </div>

            <div style={{ paddingTop: '10px', borderTop: '1px solid rgba(255,255,255,0.08)' }}>
              <button
                type="button"
                className="btn-header"
                style={{ color: '#f87171', borderColor: 'rgba(239,68,68,0.2)', fontSize: '12px' }}
                onClick={() => {
                  if (window.confirm('Reset all tasks, journals, and hours to the screenshot defaults?')) {
                    onResetDefaults();
                    onClose();
                  }
                }}
              >
                <RotateCcw size={14} /> Reset to Screenshot Defaults
              </button>
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-header" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-header btn-header-primary">
              Save Settings
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
