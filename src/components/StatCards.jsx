import React from 'react';
import { Clock, CheckCircle2, Flame, Plus, ChevronRight, Zap } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function StatCards({ 
  totalHours, 
  targetHours, 
  isAutoActive, 
  completedTasksCount, 
  totalTasksCount, 
  streakDays,
  isTodayAttended,
  onToggleTodayAttendance,
  onOpenHoursModal,
  onQuickAddHours,
  onOpenTasksView,
  onOpenJournalsView
}) {
  const hoursPercent = Math.min(100, Math.round((totalHours / targetHours) * 100));
  const tasksPercent = totalTasksCount > 0 
    ? Math.min(100, Math.round((completedTasksCount / totalTasksCount) * 100)) 
    : 0;

  const handleQuickAdd = (e, hrs) => {
    e.stopPropagation();
    onQuickAddHours(hrs);
    confetti({
      particleCount: 25,
      spread: 45,
      origin: { y: 0.7 }
    });
  };

  return (
    <div className="stat-cards-grid">
      {/* Card 1: OJT hours */}
      <div 
        className="stat-card stat-card-clickable" 
        onClick={onOpenHoursModal}
        title="Click to view detailed OJT hours breakdown and auto-tracking settings"
      >
        <div>
          <div className="stat-label-row">
            <span className="stat-label">OJT hours</span>
            <span className={`stat-badge ${isAutoActive ? 'stat-badge-active' : 'stat-badge-paused'}`}>
              {isAutoActive ? '⚡ Auto +8h Active' : 'Auto Paused'}
            </span>
          </div>

          <div className="stat-value">
            <span>{totalHours}</span>
            <span style={{ fontSize: '20px', color: 'var(--text-muted)', fontWeight: 500 }}>
              / {targetHours}
            </span>
          </div>

          <div className="progress-track">
            <div 
              className="progress-fill" 
              style={{ width: `${hoursPercent}%` }}
            />
          </div>

          <div className="stat-subvalue">
            <span>{hoursPercent}% complete</span>
            <span>·</span>
            <span>{Math.max(0, targetHours - totalHours)} hrs left</span>
          </div>
        </div>

        {/* Quick addition shortcuts */}
        <div className="quick-log-row" onClick={(e) => e.stopPropagation()}>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Quick add:</span>
          <button 
            className="btn-mini-log" 
            onClick={(e) => handleQuickAdd(e, 8)}
            title="Add +8 hours (standard full workday)"
          >
            +8 hrs
          </button>
          <button 
            className="btn-mini-log" 
            onClick={(e) => handleQuickAdd(e, 4)}
            title="Add +4 hours (half day)"
          >
            +4 hrs
          </button>
          <button 
            className="btn-mini-log" 
            onClick={(e) => handleQuickAdd(e, 1)}
            title="Add +1 hour (overtime)"
          >
            +1 hr
          </button>
          <button 
            className="btn-mini-log" 
            onClick={onOpenHoursModal}
            style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '2px' }}
          >
            Details <ChevronRight size={12} />
          </button>
        </div>
      </div>

      {/* Card 2: Tasks done today */}
      <div 
        className="stat-card"
      >
        <div>
          <div className="stat-label-row">
            <span className="stat-label">Tasks done today</span>
            <CheckCircle2 size={16} color="var(--accent-blue)" />
          </div>

          <div className="stat-value">
            <span>{completedTasksCount}</span>
            <span style={{ fontSize: '20px', color: 'var(--text-muted)', fontWeight: 500 }}>
              / {totalTasksCount}
            </span>
          </div>

          <div className="progress-track">
            <div 
              className="progress-fill progress-fill-green" 
              style={{ width: `${tasksPercent}%` }}
            />
          </div>

          <div className="stat-subvalue">
            <span>{tasksPercent}% accomplished today</span>
            <span>·</span>
            <span>{totalTasksCount - completedTasksCount} pending</span>
          </div>
        </div>

        <div className="quick-log-row">
          <span style={{ fontSize: '11px', color: 'var(--text-muted)' }}>
            {completedTasksCount >= totalTasksCount && totalTasksCount > 0 
              ? '🎉 All daily priorities finished!' 
              : `${totalTasksCount - completedTasksCount} priority items remaining`}
          </span>
        </div>
      </div>

      {/* Card 3: OJT Workdays Attendance Streak */}
      <div 
        className="stat-card stat-card-clickable"
        onClick={onOpenHoursModal}
        title="View OJT workdays attendance streak & history"
      >
        <div>
          <div className="stat-label-row">
            <span className="stat-label">Attendance streak</span>
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span className={`stat-badge ${isTodayAttended ? 'stat-badge-active' : 'stat-badge-paused'}`}>
                {isTodayAttended ? 'Attended' : 'Pending'}
              </span>
              <Flame size={18} color="#f97316" />
            </div>
          </div>

          <div className="stat-value">
            <span>{streakDays}</span>
            <span style={{ fontSize: '18px', color: 'var(--text-muted)', fontWeight: 500 }}>
              days
            </span>
          </div>

          <div className="progress-track">
            <div 
              className="progress-fill" 
              style={{ width: `${Math.min(100, (streakDays / 30) * 100)}%`, background: '#f97316' }}
            />
          </div>

          <div className="stat-subvalue">
            <span>🔥 Consecutive OJT workdays attended</span>
          </div>
        </div>

        <div className="quick-log-row" onClick={(e) => e.stopPropagation()}>
          <button 
            type="button"
            className="btn-mini-log"
            onClick={onToggleTodayAttendance}
            style={{
              background: isTodayAttended ? 'rgba(34, 197, 94, 0.15)' : 'rgba(255, 255, 255, 0.08)',
              color: isTodayAttended ? '#4ade80' : '#ffffff',
              borderColor: isTodayAttended ? 'rgba(34, 197, 94, 0.3)' : 'rgba(255, 255, 255, 0.15)'
            }}
          >
            {isTodayAttended ? '✓ Attended Today' : '+ Check-in Today'}
          </button>
          <span style={{ fontSize: '11px', color: 'var(--text-muted)', marginLeft: 'auto' }}>
            Workdays count
          </span>
        </div>
      </div>
    </div>
  );
}
