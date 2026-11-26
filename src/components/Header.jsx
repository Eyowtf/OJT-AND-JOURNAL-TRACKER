import React, { useState } from 'react';
import { Plus, BookOpen, Settings, Clock, Sparkles } from 'lucide-react';
import { getGreeting, formatOJTSubtitle } from '../utils/dateUtils';

export default function Header({ 
  user, 
  hoursConfig, 
  onAddTask, 
  onAddJournal, 
  onOpenHoursModal, 
  onOpenSettings 
}) {
  const [isEditingName, setIsEditingName] = useState(false);
  const [tempName, setTempName] = useState(user.name);

  const greeting = getGreeting(user.name);
  const subtitle = formatOJTSubtitle(user.startDate);

  const handleNameSubmit = (e) => {
    e.preventDefault();
    if (tempName.trim()) {
      user.onUpdateName && user.onUpdateName(tempName.trim());
    }
    setIsEditingName(false);
  };

  return (
    <header className="header-row">
      <div className="header-left">
        <div className="greeting-text">
          {isEditingName ? (
            <form onSubmit={handleNameSubmit} style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
              <input
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                autoFocus
                onBlur={handleNameSubmit}
                className="form-input"
                style={{ padding: '2px 8px', fontSize: '20px', width: '180px' }}
              />
            </form>
          ) : (
            <>
              <span>{greeting}</span>
              <button 
                className="edit-name-btn" 
                onClick={() => { setTempName(user.name); setIsEditingName(true); }}
                title="Edit name"
              >
                ✏️
              </button>
            </>
          )}
        </div>
        <div className="subtitle-text">
          {subtitle}
        </div>
      </div>

      <div className="header-actions">
        {/* Weekday Auto-tracking Quick Status Pill */}
        <button 
          onClick={onOpenHoursModal}
          className="btn-header"
          title="OJT Hours & Auto-logging Settings"
          style={{
            borderColor: hoursConfig.isAutoActive ? 'rgba(34, 197, 94, 0.3)' : 'rgba(255, 255, 255, 0.12)',
            color: hoursConfig.isAutoActive ? '#4ade80' : '#9ca3af'
          }}
        >
          <Clock size={16} />
          <span>{hoursConfig.isAutoActive ? 'Auto +8h: Active' : 'Auto +8h: Off'}</span>
        </button>

        {/* Add Journal Button */}
        <button 
          onClick={onAddJournal} 
          className="btn-header"
          title="Add new journal entry"
        >
          <BookOpen size={16} />
          <span>Add journal</span>
        </button>

        {/* Add Task Button (matches screenshot) */}
        <button 
          onClick={onAddTask} 
          className="btn-header btn-header-primary"
          title="Add new task"
        >
          <Plus size={16} />
          <span>Add task</span>
        </button>

        {/* Settings button */}
        <button 
          onClick={onOpenSettings} 
          className="btn-header" 
          style={{ padding: '8px 10px' }}
          title="Settings & Profile"
        >
          <Settings size={17} />
        </button>
      </div>
    </header>
  );
}
