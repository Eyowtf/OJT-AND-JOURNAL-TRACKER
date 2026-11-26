import React from 'react';
import { X, Printer, Download, CheckCircle, Clock, BookOpen } from 'lucide-react';
import { formatDateShort } from '../utils/dateUtils';

export default function ReportModal({
  isOpen,
  onClose,
  user,
  totalHours,
  targetHours,
  tasks,
  journals,
  hoursConfig,
  manualHours
}) {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const completedTasks = tasks.filter(t => t.completed);
  const pendingTasks = tasks.filter(t => !t.completed);

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()} style={{ maxWidth: '720px' }}>
        <div className="modal-header">
          <div className="modal-title">
            <BookOpen size={18} color="var(--accent-blue)" />
            <span>OJT Accomplishment & Hours Report</span>
          </div>
          <div style={{ display: 'flex', gap: '8px' }}>
            <button className="btn-header" onClick={handlePrint} style={{ padding: '6px 12px', fontSize: '13px' }}>
              <Printer size={14} /> Print / PDF
            </button>
            <button className="btn-icon-subtle" onClick={onClose}>
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="modal-body" style={{ maxHeight: '70vh', overflowY: 'auto' }}>
          {/* Official Summary Card */}
          <div style={{ border: '1px solid rgba(255,255,255,0.1)', padding: '20px', borderRadius: '12px', background: 'rgba(0,0,0,0.2)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '12px', marginBottom: '14px' }}>
              <div>
                <h3 style={{ fontSize: '20px', color: '#ffffff', fontWeight: 700 }}>{user.name}</h3>
                <div style={{ fontSize: '13px', color: 'var(--text-secondary)' }}>{user.role} · {user.company}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontSize: '12px', color: 'var(--text-muted)' }}>OJT PROGRESS</div>
                <div style={{ fontSize: '22px', fontWeight: 700, color: '#4ade80' }}>
                  {totalHours} / {targetHours} hrs
                </div>
                <div style={{ fontSize: '12px', color: 'var(--text-secondary)' }}>
                  ({Math.round((totalHours / targetHours) * 100)}% Completed)
                </div>
              </div>
            </div>

            {/* Quick Stats Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '10px', textAlign: 'center', marginBottom: '16px' }}>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '10px', borderRadius: '8px' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>START DATE</div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: '#ffffff' }}>{user.startDate}</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '10px', borderRadius: '8px' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>TASKS COMPLETED</div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: '#ffffff' }}>{completedTasks.length} / {tasks.length}</div>
              </div>
              <div style={{ background: 'rgba(255,255,255,0.03)', padding: '10px', borderRadius: '8px' }}>
                <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>JOURNAL LOGS</div>
                <div style={{ fontSize: '14px', fontWeight: 600, color: '#ffffff' }}>{journals.length} days logged</div>
              </div>
            </div>

            {/* Tasks Summary */}
            <div style={{ marginBottom: '18px' }}>
              <h4 style={{ fontSize: '14px', color: '#93c5fd', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.04em' }}>
                Priority Tasks & Deliverables
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
                {tasks.map((task) => (
                  <div key={task.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '13px', padding: '4px 0' }}>
                    <span style={{ color: task.completed ? '#9ca3af' : '#ffffff', textDecoration: task.completed ? 'line-through' : 'none' }}>
                      {task.completed ? '✓ ' : '○ '} {task.title}
                    </span>
                    <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
                      [{task.status}]
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Daily Journal Summary */}
            <div>
              <h4 style={{ fontSize: '14px', color: '#93c5fd', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.04em' }}>
                Daily Journal & Learnings Summary
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {journals.map((j) => (
                  <div key={j.id} style={{ borderLeft: '2px solid #3b82f6', paddingLeft: '10px' }}>
                    <div style={{ fontSize: '13px', fontWeight: 600, color: '#ffffff' }}>
                      {formatDateShort(j.date)} — {j.title}
                    </div>
                    {j.learned && (
                      <div style={{ fontSize: '12px', color: '#cbd5e1', marginTop: '2px' }}>
                        Learned: {j.learned}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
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
