import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import StatCards from './components/StatCards';
import TasksCard from './components/TasksCard';
import JournalCard from './components/JournalCard';
import HoursModal from './components/HoursModal';
import TaskModal from './components/TaskModal';
import JournalModal from './components/JournalModal';
import ReportModal from './components/ReportModal';
import SettingsModal from './components/SettingsModal';
import {
  STORAGE_KEYS,
  INITIAL_USER,
  INITIAL_TASKS,
  INITIAL_JOURNALS,
  INITIAL_HOURS_CONFIG,
  INITIAL_MANUAL_HOURS,
  DEFAULT_STATUSES,
  loadData,
  saveData
} from './utils/storage';
import { getTodayString, countWeekdaysBetween, calculateWorkdayStreak, isWeekday } from './utils/dateUtils';
import confetti from 'canvas-confetti';
import { ArrowUpRight, Clock, FileText, Sparkles } from 'lucide-react';
import './App.css';

export default function App() {
  // 1. Persistent States
  const [user, setUser] = useState(() => loadData(STORAGE_KEYS.USER, INITIAL_USER));
  const [tasks, setTasks] = useState(() => loadData(STORAGE_KEYS.TASKS, INITIAL_TASKS));
  const [journals, setJournals] = useState(() => loadData(STORAGE_KEYS.JOURNALS, INITIAL_JOURNALS));
  const [hoursConfig, setHoursConfig] = useState(() => loadData(STORAGE_KEYS.HOURS_CONFIG, INITIAL_HOURS_CONFIG));
  const [manualHours, setManualHours] = useState(() => loadData(STORAGE_KEYS.MANUAL_HOURS, INITIAL_MANUAL_HOURS));
  const [statuses, setStatuses] = useState(() => loadData(STORAGE_KEYS.STATUS_LIST, DEFAULT_STATUSES));
  const [attendances, setAttendances] = useState(() => loadData(STORAGE_KEYS.ATTENDANCES, []));

  // 2. Modal States
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [taskToEdit, setTaskToEdit] = useState(null);

  const [isJournalModalOpen, setIsJournalModalOpen] = useState(false);
  const [journalToEdit, setJournalToEdit] = useState(null);
  const [journalInitialDate, setJournalInitialDate] = useState(null);

  const [isHoursModalOpen, setIsHoursModalOpen] = useState(false);
  const [isSettingsModalOpen, setIsSettingsModalOpen] = useState(false);
  const [isReportModalOpen, setIsReportModalOpen] = useState(false);

  // Sync to LocalStorage
  useEffect(() => { saveData(STORAGE_KEYS.USER, user); }, [user]);
  useEffect(() => { saveData(STORAGE_KEYS.TASKS, tasks); }, [tasks]);
  useEffect(() => { saveData(STORAGE_KEYS.JOURNALS, journals); }, [journals]);
  useEffect(() => { saveData(STORAGE_KEYS.HOURS_CONFIG, hoursConfig); }, [hoursConfig]);
  useEffect(() => { saveData(STORAGE_KEYS.MANUAL_HOURS, manualHours); }, [manualHours]);
  useEffect(() => { saveData(STORAGE_KEYS.STATUS_LIST, statuses); }, [statuses]);
  useEffect(() => { saveData(STORAGE_KEYS.ATTENDANCES, attendances); }, [attendances]);

  // Calculations
  const todayStr = getTodayString();
  const autoWeekdaysCount = hoursConfig.isAutoActive
    ? countWeekdaysBetween(hoursConfig.autoStartDate || '2026-11-02', todayStr)
    : 0;
  const autoHoursTotal = autoWeekdaysCount * (hoursConfig.hoursPerWeekday || 8);
  const manualHoursTotal = manualHours.reduce((acc, m) => acc + Number(m.hours || 0), 0);
  const totalHours = autoHoursTotal + manualHoursTotal;

  // Tasks statistics (matching screenshot's 3 / 7)
  const completedTasksCount = tasks.filter(t => t.completed).length;
  const totalTasksCount = tasks.length;

  // OJT Workdays Attendance & Streak calculation
  const isTodayAttended = attendances.includes(todayStr) || (hoursConfig.isAutoActive && isWeekday(todayStr));
  const streakDays = calculateWorkdayStreak({
    isAutoActive: hoursConfig.isAutoActive,
    autoStartDate: hoursConfig.autoStartDate || '2026-11-02',
    attendances,
    fallbackDays: user.streakDays || 9
  });

  const handleToggleTodayAttendance = () => {
    if (attendances.includes(todayStr)) {
      setAttendances(prev => prev.filter(d => d !== todayStr));
    } else {
      setAttendances(prev => [...prev, todayStr]);
      confetti({
        particleCount: 25,
        spread: 45,
        origin: { y: 0.7 }
      });
    }
  };

  // Handlers for Tasks
  const handleToggleTask = (taskId) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        const nextCompleted = !t.completed;
        return {
          ...t,
          completed: nextCompleted,
          status: nextCompleted ? 'Done' : (t.status === 'Done' ? 'In Progress' : t.status)
        };
      }
      return t;
    }));
  };

  const handleSaveTask = (taskData) => {
    if (taskData.id) {
      // Edit
      setTasks(prev => prev.map(t => t.id === taskData.id ? { ...t, ...taskData } : t));
    } else {
      // Add
      const newTask = {
        ...taskData,
        id: 't-' + Date.now()
      };
      setTasks(prev => [newTask, ...prev]);
    }
  };

  const handleDeleteTask = (taskId) => {
    setTasks(prev => prev.filter(t => t.id !== taskId));
  };

  const handleChangeTaskStatus = (taskId, newStatus) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        return {
          ...t,
          status: newStatus,
          completed: newStatus.toLowerCase() === 'done' ? true : t.completed
        };
      }
      return t;
    }));
  };

  const handleAddNewStatus = (label, color) => {
    const newStatusObj = {
      id: 'st-' + Date.now(),
      label,
      color,
      bg: `${color}25`,
      border: `${color}60`
    };
    setStatuses(prev => [...prev, newStatusObj]);
  };

  // Handlers for Journal
  const handleSaveJournal = (journalData) => {
    if (journalData.id) {
      setJournals(prev => prev.map(j => j.id === journalData.id ? { ...j, ...journalData } : j));
    } else {
      const newJournal = {
        ...journalData,
        id: 'j-' + Date.now()
      };
      setJournals(prev => [newJournal, ...prev]);
    }
  };

  const handleDeleteJournal = (journalId) => {
    setJournals(prev => prev.filter(j => j.id !== journalId));
  };

  // Handlers for Hours
  const handleQuickAddHours = (hrs) => {
    const newEntry = {
      id: 'm-' + Date.now(),
      date: todayStr,
      hours: hrs,
      note: `Quick added +${hrs} hrs`,
      type: 'manual'
    };
    setManualHours(prev => [newEntry, ...prev]);
  };

  const handleAddManualHours = (entry) => {
    const newEntry = {
      id: 'm-' + Date.now(),
      ...entry,
      type: 'manual'
    };
    setManualHours(prev => [newEntry, ...prev]);
  };

  const handleDeleteManualHours = (id) => {
    setManualHours(prev => prev.filter(m => m.id !== id));
  };

  const handleUpdateTargetHours = (newTarget) => {
    setUser(prev => ({ ...prev, targetHours: newTarget }));
  };

  const handleResetDefaults = () => {
    setUser(INITIAL_USER);
    setTasks(INITIAL_TASKS);
    setJournals(INITIAL_JOURNALS);
    setHoursConfig(INITIAL_HOURS_CONFIG);
    setManualHours(INITIAL_MANUAL_HOURS);
    setStatuses(DEFAULT_STATUSES);
  };

  return (
    <div className="app-wrapper">
      {/* 1. Header with greeting, subtitle, and primary actions */}
      <Header
        user={{
          ...user,
          onUpdateName: (newName) => setUser(prev => ({ ...prev, name: newName }))
        }}
        hoursConfig={hoursConfig}
        onAddTask={() => { setTaskToEdit(null); setIsTaskModalOpen(true); }}
        onAddJournal={() => { setJournalToEdit(null); setJournalInitialDate(todayStr); setIsJournalModalOpen(true); }}
        onOpenHoursModal={() => setIsHoursModalOpen(true)}
        onOpenSettings={() => setIsSettingsModalOpen(true)}
      />

      {/* 2. Top Three Stat Cards (OJT hours, Tasks done today, Attendance streak) */}
      <StatCards
        totalHours={totalHours}
        targetHours={user.targetHours || 500}
        isAutoActive={hoursConfig.isAutoActive}
        completedTasksCount={completedTasksCount}
        totalTasksCount={totalTasksCount}
        streakDays={streakDays}
        isTodayAttended={isTodayAttended}
        onToggleTodayAttendance={handleToggleTodayAttendance}
        onOpenHoursModal={() => setIsHoursModalOpen(true)}
        onQuickAddHours={handleQuickAddHours}
        onOpenTasksView={() => {}}
        onOpenJournalsView={() => { setJournalToEdit(null); setIsJournalModalOpen(true); }}
      />

      {/* 3. Main Content: Today's priorities (left) & Daily Journal (right, replacing learning progress) */}
      <main className="main-content-grid">
        <TasksCard
          tasks={tasks}
          statuses={statuses}
          onToggleTask={handleToggleTask}
          onAddTask={handleSaveTask}
          onEditTask={(task) => { setTaskToEdit(task); setIsTaskModalOpen(true); }}
          onDeleteTask={handleDeleteTask}
          onChangeTaskStatus={handleChangeTaskStatus}
          onOpenNewTaskModal={() => { setTaskToEdit(null); setIsTaskModalOpen(true); }}
        />

        <JournalCard
          journals={journals}
          onAddJournal={handleSaveJournal}
          onEditJournal={(journal) => { setJournalToEdit(journal); setIsJournalModalOpen(true); }}
          onDeleteJournal={handleDeleteJournal}
          onOpenNewJournalModal={(date) => { setJournalToEdit(null); setJournalInitialDate(date || todayStr); setIsJournalModalOpen(true); }}
        />
      </main>

      {/* 4. Bottom action pills matching screenshot bottom */}
      <footer className="bottom-actions-row">
        <button 
          className="btn-bottom-pill" 
          onClick={() => setIsReportModalOpen(true)}
          title="View and print full OJT accomplishment report"
        >
          <span>Plan the features</span>
          <ArrowUpRight size={15} />
        </button>

        <button 
          className="btn-bottom-pill" 
          onClick={() => setIsHoursModalOpen(true)}
          title="Open OJT hours breakdown and auto-tracker settings"
        >
          <span>Build a working version</span>
          <ArrowUpRight size={15} />
        </button>

        <button 
          className="btn-bottom-pill" 
          onClick={() => setIsHoursModalOpen(true)}
          style={{ borderColor: 'rgba(59, 130, 246, 0.4)', color: '#93c5fd' }}
        >
          <Clock size={15} />
          <span>OJT Hours: {totalHours} / {user.targetHours} hrs (+8h Weekday Active)</span>
        </button>

        <button 
          className="btn-bottom-pill" 
          onClick={() => setIsReportModalOpen(true)}
          style={{ marginLeft: 'auto' }}
        >
          <FileText size={15} />
          <span>Export / Print OJT Report</span>
        </button>
      </footer>

      {/* Modals */}
      <TaskModal
        isOpen={isTaskModalOpen}
        onClose={() => setIsTaskModalOpen(false)}
        taskToEdit={taskToEdit}
        statuses={statuses}
        onSaveTask={handleSaveTask}
        onAddNewStatus={handleAddNewStatus}
      />

      <JournalModal
        isOpen={isJournalModalOpen}
        onClose={() => setIsJournalModalOpen(false)}
        journalToEdit={journalToEdit}
        initialDate={journalInitialDate}
        onSaveJournal={handleSaveJournal}
      />

      <HoursModal
        isOpen={isHoursModalOpen}
        onClose={() => setIsHoursModalOpen(false)}
        hoursConfig={hoursConfig}
        manualHours={manualHours}
        targetHours={user.targetHours || 500}
        onUpdateConfig={setHoursConfig}
        onAddManualHours={handleAddManualHours}
        onDeleteManualHours={handleDeleteManualHours}
        onUpdateTargetHours={handleUpdateTargetHours}
      />

      <ReportModal
        isOpen={isReportModalOpen}
        onClose={() => setIsReportModalOpen(false)}
        user={user}
        totalHours={totalHours}
        targetHours={user.targetHours || 500}
        tasks={tasks}
        journals={journals}
        hoursConfig={hoursConfig}
        manualHours={manualHours}
      />

      <SettingsModal
        isOpen={isSettingsModalOpen}
        onClose={() => setIsSettingsModalOpen(false)}
        user={user}
        onSaveUser={setUser}
        onResetDefaults={handleResetDefaults}
      />
    </div>
  );
}
