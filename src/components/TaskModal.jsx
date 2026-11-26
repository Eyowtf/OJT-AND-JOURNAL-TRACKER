import React, { useState, useEffect } from 'react';
import { X, CheckSquare, Plus, Tag } from 'lucide-react';
import { getTodayString } from '../utils/dateUtils';

export default function TaskModal({
  isOpen,
  onClose,
  taskToEdit,
  statuses,
  onSaveTask,
  onAddNewStatus
}) {
  const [title, setTitle] = useState('');
  const [status, setStatus] = useState('Important');
  const [priority, setPriority] = useState('Normal');
  const [date, setDate] = useState(getTodayString());
  const [notes, setNotes] = useState('');
  
  // Custom status creator inline
  const [isCreatingStatus, setIsCreatingStatus] = useState(false);
  const [newStatusLabel, setNewStatusLabel] = useState('');
  const [newStatusColor, setNewStatusColor] = useState('#38bdf8');

  useEffect(() => {
    if (taskToEdit) {
      setTitle(taskToEdit.title || '');
      setStatus(taskToEdit.status || 'Important');
      setPriority(taskToEdit.priority || 'Normal');
      setDate(taskToEdit.date || getTodayString());
      setNotes(taskToEdit.notes || '');
    } else {
      setTitle('');
      setStatus('Important');
      setPriority('Normal');
      setDate(getTodayString());
      setNotes('');
    }
  }, [taskToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    onSaveTask({
      id: taskToEdit ? taskToEdit.id : undefined,
      title: title.trim(),
      status,
      priority,
      date,
      notes: notes.trim(),
      completed: taskToEdit ? taskToEdit.completed : false
    });
    onClose();
  };

  const handleCreateStatus = (e) => {
    e.preventDefault();
    if (!newStatusLabel.trim()) return;
    onAddNewStatus(newStatusLabel.trim(), newStatusColor);
    setStatus(newStatusLabel.trim());
    setNewStatusLabel('');
    setIsCreatingStatus(false);
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-title">
            <CheckSquare size={18} color="var(--accent-blue)" />
            <span>{taskToEdit ? 'Edit Task' : 'Add New Task'}</span>
          </div>
          <button className="btn-icon-subtle" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="modal-body">
            <div className="form-group">
              <label className="form-label">Task Title *</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Fix login bug (ticket #42)"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                autoFocus
                required
              />
            </div>

            {/* Status Selection */}
            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <label className="form-label">Task Status</label>
                <button
                  type="button"
                  onClick={() => setIsCreatingStatus(!isCreatingStatus)}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: 'var(--accent-blue)',
                    fontSize: '12px',
                    cursor: 'pointer'
                  }}
                >
                  {isCreatingStatus ? 'Cancel' : '+ Custom Status'}
                </button>
              </div>

              {isCreatingStatus ? (
                <div style={{ display: 'flex', gap: '8px', background: 'rgba(0,0,0,0.3)', padding: '10px', borderRadius: '8px' }}>
                  <input
                    type="text"
                    className="form-input"
                    placeholder="New status name (e.g. Review, Blocked)"
                    value={newStatusLabel}
                    onChange={(e) => setNewStatusLabel(e.target.value)}
                    style={{ flex: 1 }}
                  />
                  <input
                    type="color"
                    value={newStatusColor}
                    onChange={(e) => setNewStatusColor(e.target.value)}
                    style={{ width: '40px', height: '38px', padding: '2px', border: 'none', background: 'transparent', cursor: 'pointer' }}
                  />
                  <button type="button" onClick={handleCreateStatus} className="btn-header btn-header-primary" style={{ padding: '4px 12px', fontSize: '12px' }}>
                    Save
                  </button>
                </div>
              ) : (
                <div className="status-select-grid">
                  {statuses.map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      className={`status-option-btn ${status.toLowerCase() === st.label.toLowerCase() ? 'selected' : ''}`}
                      style={{
                        backgroundColor: st.bg,
                        color: st.color,
                        borderColor: st.border
                      }}
                      onClick={() => setStatus(st.label)}
                    >
                      <span style={{ width: '8px', height: '8px', borderRadius: '50%', background: st.color }} />
                      {st.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
              <div className="form-group">
                <label className="form-label">Priority</label>
                <select 
                  className="form-select" 
                  value={priority} 
                  onChange={(e) => setPriority(e.target.value)}
                >
                  <option value="Low">Low</option>
                  <option value="Normal">Normal</option>
                  <option value="Important">Important</option>
                  <option value="Urgent">Urgent</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Date</label>
                <input
                  type="date"
                  className="form-input"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Notes & Details (Optional)</label>
              <textarea
                className="form-textarea"
                placeholder="Add subtasks, links, ticket reference, or mentor feedback..."
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </div>
          </div>

          <div className="modal-footer">
            <button type="button" className="btn-header" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn-header btn-header-primary">
              {taskToEdit ? 'Save Changes' : 'Create Task'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
