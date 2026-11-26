import React, { useState } from 'react';
import { Check, Edit2, Trash2, Plus, Filter, MoreHorizontal, ChevronDown } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function TasksCard({
  tasks,
  statuses,
  onToggleTask,
  onAddTask,
  onEditTask,
  onDeleteTask,
  onChangeTaskStatus,
  onOpenNewTaskModal
}) {
  const [filter, setFilter] = useState('all');
  const [quickTitle, setQuickTitle] = useState('');
  const [activeStatusMenuTaskId, setActiveStatusMenuTaskId] = useState(null);

  const handleQuickAdd = (e) => {
    e.preventDefault();
    if (!quickTitle.trim()) return;

    onAddTask({
      title: quickTitle.trim(),
      status: 'Important',
      priority: 'Normal',
      completed: false,
      date: new Date().toISOString().split('T')[0]
    });
    setQuickTitle('');
  };

  const handleCheck = (task) => {
    const nextCompleted = !task.completed;
    onToggleTask(task.id);
    if (nextCompleted) {
      confetti({
        particleCount: 20,
        spread: 35,
        origin: { y: 0.6 }
      });
    }
  };

  const getStatusStyle = (statusName) => {
    const matched = statuses.find(
      s => s.label.toLowerCase() === (statusName || '').toLowerCase()
    );
    if (matched) {
      return {
        color: matched.color,
        backgroundColor: matched.bg,
        border: `1px solid ${matched.border}`
      };
    }
    // Fallback default
    return {
      color: '#9ca3af',
      backgroundColor: 'rgba(255, 255, 255, 0.07)',
      border: '1px solid rgba(255, 255, 255, 0.12)'
    };
  };

  // Filter tasks
  const filteredTasks = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'done') return t.completed;
    if (filter === 'urgent') return t.status.toLowerCase() === 'urgent';
    return true;
  });

  return (
    <div className="dashboard-card">
      <div className="card-top-header">
        <h2 className="card-title">Today's priorities</h2>

        <div className="card-header-actions">
          <div className="filter-pills">
            <button
              className={`filter-pill ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({tasks.length})
            </button>
            <button
              className={`filter-pill ${filter === 'active' ? 'active' : ''}`}
              onClick={() => setFilter('active')}
            >
              Active
            </button>
            <button
              className={`filter-pill ${filter === 'done' ? 'active' : ''}`}
              onClick={() => setFilter('done')}
            >
              Done
            </button>
          </div>

          <button 
            onClick={onOpenNewTaskModal}
            className="btn-header"
            style={{ padding: '5px 10px', fontSize: '12px' }}
            title="Create Task with details"
          >
            <Plus size={14} /> New
          </button>
        </div>
      </div>

      {/* Quick Add Bar */}
      <form onSubmit={handleQuickAdd} className="quick-input-bar">
        <Plus size={16} color="var(--text-muted)" />
        <input
          type="text"
          className="quick-input"
          placeholder="Add a priority task... (Press Enter)"
          value={quickTitle}
          onChange={(e) => setQuickTitle(e.target.value)}
        />
        {quickTitle.trim() && (
          <button type="submit" className="btn-mini-log">Add</button>
        )}
      </form>

      {/* Tasks List */}
      <div className="task-list">
        {filteredTasks.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '36px 12px', color: 'var(--text-muted)' }}>
            No tasks found for this filter.
          </div>
        ) : (
          filteredTasks.map((task) => (
            <div key={task.id} className="task-item-row">
              <div className="task-left">
                {/* Custom Checkbox */}
                <button
                  type="button"
                  className={`custom-checkbox ${task.completed ? 'checked' : ''}`}
                  onClick={() => handleCheck(task)}
                  aria-label={task.completed ? 'Mark incomplete' : 'Mark completed'}
                >
                  {task.completed && <Check size={12} strokeWidth={3} />}
                </button>

                {/* Task Title */}
                <span 
                  className={`task-title ${task.completed ? 'completed' : ''}`}
                  title={task.title}
                >
                  {task.title}
                </span>
              </div>

              <div className="task-right" style={{ position: 'relative' }}>
                {/* Status Badge with quick popover click */}
                <span
                  className="status-badge"
                  style={getStatusStyle(task.status)}
                  onClick={(e) => {
                    e.stopPropagation();
                    setActiveStatusMenuTaskId(
                      activeStatusMenuTaskId === task.id ? null : task.id
                    );
                  }}
                  title="Click to change status"
                >
                  {task.status}
                  <ChevronDown size={11} style={{ opacity: 0.7 }} />
                </span>

                {/* Quick Status Dropdown Popover */}
                {activeStatusMenuTaskId === task.id && (
                  <div
                    style={{
                      position: 'absolute',
                      right: 0,
                      top: '100%',
                      marginTop: '6px',
                      background: '#1c1d22',
                      border: '1px solid rgba(255,255,255,0.15)',
                      borderRadius: '8px',
                      padding: '6px',
                      zIndex: 50,
                      display: 'flex',
                      flexDirection: 'column',
                      gap: '4px',
                      boxShadow: '0 10px 25px rgba(0,0,0,0.5)',
                      minWidth: '130px'
                    }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div style={{ fontSize: '10px', color: 'var(--text-muted)', padding: '2px 6px', fontWeight: 600 }}>
                      CHANGE STATUS
                    </div>
                    {statuses.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => {
                          onChangeTaskStatus(task.id, st.label);
                          setActiveStatusMenuTaskId(null);
                        }}
                        style={{
                          background: task.status.toLowerCase() === st.label.toLowerCase() ? 'rgba(255,255,255,0.1)' : 'transparent',
                          border: 'none',
                          color: st.color,
                          display: 'flex',
                          alignItems: 'center',
                          gap: '6px',
                          padding: '5px 8px',
                          borderRadius: '6px',
                          fontSize: '12px',
                          cursor: 'pointer',
                          textAlign: 'left'
                        }}
                      >
                        <span 
                          style={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            background: st.color
                          }} 
                        />
                        {st.label}
                      </button>
                    ))}
                  </div>
                )}

                {/* Action buttons on hover */}
                <div className="task-hover-actions">
                  <button
                    className="btn-icon-subtle"
                    onClick={() => onEditTask(task)}
                    title="Edit task"
                  >
                    <Edit2 size={13} />
                  </button>
                  <button
                    className="btn-icon-subtle btn-icon-danger"
                    onClick={() => onDeleteTask(task.id)}
                    title="Delete task"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
