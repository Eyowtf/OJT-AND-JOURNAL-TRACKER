import React, { useState } from 'react';
import { X, Clock, Zap, Plus, Trash2, Calendar, CheckCircle2, AlertCircle, Sparkles } from 'lucide-react';
import { getTodayString, isWeekday, countWeekdaysBetween, formatDateShort } from '../utils/dateUtils';
import confetti from 'canvas-confetti';

export default function HoursModal({
  isOpen,
  onClose,
  hoursConfig,
  manualHours,
  targetHours,
  onUpdateConfig,
  onAddManualHours,
  onDeleteManualHours,
  onUpdateTargetHours
}) {
  const [activeTab, setActiveTab] = useState('overview'); // 'overview' | 'manual' | 'history'
  const [inputHours, setInputHours] = useState('8');
  const [inputDate, setInputDate] = useState(getTodayString());
  const [inputNote, setInputNote] = useState('');
  const [tempTarget, setTempTarget] = useState(targetHours);
  const [tempStartDate, setTempStartDate] = useState(hoursConfig.autoStartDate || '2026-11-02');

  if (!isOpen) return null;

  const today = getTodayString();
  const weekdaysCount = hoursConfig.isAutoActive 
    ? countWeekdaysBetween(tempStartDate, today) 
    : 0;
  const autoHoursTotal = weekdaysCount * (hoursConfig.hoursPerWeekday || 8);
  const manualHoursTotal = manualHours.reduce((acc, m) => acc + Number(m.hours || 0), 0);
  const grandTotalHours = autoHoursTotal + manualHoursTotal;
  const progressPercent = Math.min(100, Math.round((grandTotalHours / targetHours) * 100));

  const handleToggleAuto = () => {
    onUpdateConfig({
      ...hoursConfig,
      isAutoActive: !hoursConfig.isAutoActive,
      autoStartDate: tempStartDate
    });
  };

  const handleStartDateChange = (newDate) => {
    setTempStartDate(newDate);
    onUpdateConfig({
      ...hoursConfig,
      autoStartDate: newDate
    });
  };

  const handleAddManualSubmit = (e) => {
    e.preventDefault();
    const hrs = parseFloat(inputHours);
    if (!hrs || isNaN(hrs) || hrs <= 0) return;

    onAddManualHours({
      hours: hrs,
      date: inputDate,
      note: inputNote.trim() || 'Manual hours log'
    });

    setInputNote('');
    confetti({
      particleCount: 30,
      spread: 50,
      origin: { y: 0.6 }
    });
  };

  const handleQuickAdd = (hrs, defaultNote) => {
    onAddManualHours({
      hours: hrs,
      date: today,
      note: defaultNote
    });
    confetti({
      particleCount: 25,
      spread: 45,
      origin: { y: 0.6 }
    });
  };

  const handleTargetSubmit = (e) => {
    e.preventDefault();
    const t = parseInt(tempTarget, 10);
    if (t > 0) {
      onUpdateTargetHours(t);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '640px' }}>
        <div className="modal-header">
          <div className="modal-title">
            <Clock size={20} color="var(--accent-blue)" />
            <span>OJT Hours & Weekday Auto-Tracker</span>
          </div>
          <button className="btn-icon-subtle" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <div className="modal-body">
          {/* Header Summary Banner */}
          <div 
            style={{
              background: 'linear-gradient(135deg, rgba(37,99,235,0.15) 0%, rgba(30,41,59,0.5) 100%)',
              border: '1px solid rgba(59,130,246,0.3)',
              borderRadius: '14px',
              padding: '16px 20px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: '12px'
            }}
          >
            <div>
              <div style={{ fontSize: '13px', color: '#93c5fd', fontWeight: 600 }}>
                TOTAL ACCUMULATED HOURS
              </div>
              <div style={{ fontSize: '36px', fontWeight: 800, color: '#ffffff', lineHeight: 1.1 }}>
                {grandTotalHours} <span style={{ fontSize: '20px', color: '#94a3b8' }}>/ {targetHours} hrs</span>
              </div>
              <div style={{ fontSize: '12px', color: '#cbd5e1', marginTop: '4px' }}>
                {progressPercent}% completed · {Math.max(0, targetHours - grandTotalHours)} hours left
              </div>
            </div>

            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '12px', color: '#94a3b8' }}>Auto Workdays: <b style={{ color: '#ffffff' }}>{autoHoursTotal} hrs</b></div>
              <div style={{ fontSize: '12px', color: '#94a3b8', marginTop: '2px' }}>Manual Overtime: <b style={{ color: '#ffffff' }}>{manualHoursTotal} hrs</b></div>
            </div>
          </div>

          {/* Nav Tabs */}
          <div className="filter-pills" style={{ alignSelf: 'flex-start' }}>
            <button 
              className={`filter-pill ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              ⚡ Auto Weekday Tracker
            </button>
            <button 
              className={`filter-pill ${activeTab === 'manual' ? 'active' : ''}`}
              onClick={() => setActiveTab('manual')}
            >
              ➕ Manual Addition
            </button>
            <button 
              className={`filter-pill ${activeTab === 'history' ? 'active' : ''}`}
              onClick={() => setActiveTab('history')}
            >
              📋 Hours History ({manualHours.length})
            </button>
          </div>

          {/* TAB 1: Auto Weekday Tracker */}
          {activeTab === 'overview' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              {/* Activation Switch */}
              <div className="switch-container">
                <div className="switch-label-group">
                  <div className="switch-title" style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                    <Zap size={16} color={hoursConfig.isAutoActive ? '#22c55e' : '#9ca3af'} />
                    <span>Activate Weekday Auto-Counting (+8 hrs / workday)</span>
                  </div>
                  <div className="switch-desc">
                    When active, counts +8 hours for every workday (Monday–Friday) automatically.
                  </div>
                </div>

                <button 
                  type="button"
                  className={`toggle-switch ${hoursConfig.isAutoActive ? 'active' : ''}`}
                  onClick={handleToggleAuto}
                  aria-label="Toggle auto tracking"
                >
                  <div className="toggle-thumb" />
                </button>
              </div>

              {/* Status details */}
              <div style={{ background: 'rgba(0,0,0,0.25)', padding: '16px', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ fontSize: '13px', fontWeight: 600, color: '#e2e8f0', marginBottom: '10px' }}>
                  Auto-Tracking Parameters:
                </div>
                
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div className="form-group">
                    <label className="form-label">OJT Auto-Count Start Date</label>
                    <input
                      type="date"
                      className="form-input"
                      value={tempStartDate}
                      onChange={(e) => handleStartDateChange(e.target.value)}
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Target OJT Hours</label>
                    <div style={{ display: 'flex', gap: '6px' }}>
                      <input
                        type="number"
                        className="form-input"
                        value={tempTarget}
                        onChange={(e) => setTempTarget(e.target.value)}
                      />
                      <button type="button" onClick={handleTargetSubmit} className="btn-mini-log">
                        Save
                      </button>
                    </div>
                  </div>
                </div>

                <div style={{ marginTop: '14px', fontSize: '12px', color: 'var(--text-secondary)', lineHeight: 1.6 }}>
                  ℹ️ <b>How it calculates:</b> From <b>{tempStartDate}</b> to today (<b>{today}</b>), there are <b>{weekdaysCount} workdays</b>.
                  <br />
                  {hoursConfig.isAutoActive ? (
                    <span style={{ color: '#4ade80' }}>
                      ✓ Auto-Tracking is <b>ACTIVATED</b>: {weekdaysCount} days × 8 hours = <b>{autoHoursTotal} hours</b> credited.
                    </span>
                  ) : (
                    <span style={{ color: '#f87171' }}>
                      ⏸️ Auto-Tracking is <b>PAUSED</b>. No new weekday hours will be accrued until reactivated.
                    </span>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: Manual Hours Addition */}
          {activeTab === 'manual' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
              <div>
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)', marginBottom: '8px' }}>
                  QUICK ADD PRESETS (TODAY):
                </div>
                <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
                  <button 
                    type="button" 
                    className="btn-header"
                    onClick={() => handleQuickAdd(8, 'Standard 8-hour workday')}
                  >
                    +8 hrs (Full Workday)
                  </button>
                  <button 
                    type="button" 
                    className="btn-header"
                    onClick={() => handleQuickAdd(4, 'Half-day duty')}
                  >
                    +4 hrs (Half Day)
                  </button>
                  <button 
                    type="button" 
                    className="btn-header"
                    onClick={() => handleQuickAdd(2, 'Overtime / extra duty')}
                  >
                    +2 hrs (Overtime)
                  </button>
                  <button 
                    type="button" 
                    className="btn-header"
                    onClick={() => handleQuickAdd(1, 'Sprint catch-up')}
                  >
                    +1 hr (Extended)
                  </button>
                </div>
              </div>

              {/* Custom manual addition form */}
              <form onSubmit={handleAddManualSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-secondary)', marginTop: '8px' }}>
                  CUSTOM HOURS INPUT:
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                  <div className="form-group">
                    <label className="form-label">Hours to Add (+)</label>
                    <input
                      type="number"
                      step="0.5"
                      min="0.5"
                      max="24"
                      className="form-input"
                      value={inputHours}
                      onChange={(e) => setInputHours(e.target.value)}
                      placeholder="e.g. 8"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Date</label>
                    <input
                      type="date"
                      className="form-input"
                      value={inputDate}
                      onChange={(e) => setInputDate(e.target.value)}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label className="form-label">Description / Note</label>
                  <input
                    type="text"
                    className="form-input"
                    value={inputNote}
                    onChange={(e) => setInputNote(e.target.value)}
                    placeholder="e.g. Weekend hackathon, Company seminar, or Overtime"
                  />
                </div>

                <button 
                  type="submit" 
                  className="btn-header btn-header-primary"
                  style={{ alignSelf: 'flex-start', marginTop: '4px' }}
                >
                  <Plus size={16} /> Add to OJT Hours
                </button>
              </form>
            </div>
          )}

          {/* TAB 3: History & Ledger */}
          {activeTab === 'history' && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>
                Showing all manually recorded hours and adjustments.
              </div>

              {manualHours.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '32px', color: 'var(--text-muted)' }}>
                  No manual hours recorded yet. Use the Manual Addition tab to add overtime or custom entries.
                </div>
              ) : (
                <div style={{ maxHeight: '280px', overflowY: 'auto' }}>
                  <table className="ledger-table">
                    <thead>
                      <tr>
                        <th>Date</th>
                        <th>Hours</th>
                        <th>Reason / Note</th>
                        <th style={{ textAlign: 'right' }}>Action</th>
                      </tr>
                    </thead>
                    <tbody>
                      {manualHours.map((entry) => (
                        <tr key={entry.id}>
                          <td>{entry.date}</td>
                          <td style={{ color: '#4ade80', fontWeight: 600 }}>+{entry.hours} hrs</td>
                          <td>{entry.note || 'Manual log'}</td>
                          <td style={{ textAlign: 'right' }}>
                            <button
                              className="btn-icon-subtle btn-icon-danger"
                              onClick={() => onDeleteManualHours(entry.id)}
                              title="Delete entry"
                            >
                              <Trash2 size={13} />
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          )}
        </div>

        <div className="modal-footer">
          <button className="btn-header" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
