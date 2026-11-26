// Storage utility with default data matching the screenshot

const STORAGE_KEYS = {
  USER: 'ojt_user_profile',
  TASKS: 'ojt_tasks',
  JOURNALS: 'ojt_journals',
  HOURS_CONFIG: 'ojt_hours_config',
  MANUAL_HOURS: 'ojt_manual_hours',
  EXCLUDED_DATES: 'ojt_excluded_dates', // dates where user took off/holiday
  STATUS_LIST: 'ojt_custom_statuses',
  ATTENDANCES: 'ojt_attendances'
};

export const DEFAULT_STATUSES = [
  { id: 'done', label: 'Done', color: '#9ca3af', bg: 'rgba(156, 163, 175, 0.15)', border: 'rgba(156, 163, 175, 0.25)' },
  { id: 'urgent', label: 'Urgent', color: '#f87171', bg: 'rgba(239, 68, 68, 0.2)', border: 'rgba(239, 68, 68, 0.4)' },
  { id: 'important', label: 'Important', color: '#fbbf24', bg: 'rgba(245, 158, 11, 0.2)', border: 'rgba(245, 158, 11, 0.4)' },
  { id: 'schedule', label: 'Schedule', color: '#60a5fa', bg: 'rgba(59, 130, 246, 0.2)', border: 'rgba(59, 130, 246, 0.4)' },
  { id: 'later', label: 'Later', color: '#9ca3af', bg: 'rgba(255, 255, 255, 0.08)', border: 'rgba(255, 255, 255, 0.15)' },
  { id: 'in_progress', label: 'In Progress', color: '#38bdf8', bg: 'rgba(56, 189, 248, 0.2)', border: 'rgba(56, 189, 248, 0.4)' }
];

export const INITIAL_USER = {
  name: 'Jose',
  role: 'Software Developer Intern',
  company: 'Tech Solutions Inc.',
  targetHours: 500,
  startDate: '2026-11-01',
  streakDays: 9
};

export const INITIAL_HOURS_CONFIG = {
  isAutoActive: true,          // Activate +8 hrs every weekday
  hoursPerWeekday: 8,         // Standard workday hours
  autoStartDate: '2026-11-02',// Weekday auto-tracking start
  lastProcessedDate: '2026-11-27'
};

export const INITIAL_MANUAL_HOURS = [
  { id: 'm-1', date: '2026-11-08', hours: 6, note: 'Saturday Tech Onboarding Workshop', type: 'manual' },
  { id: 'm-2', date: '2026-11-15', hours: 4, note: 'Overtime Sprint Planning session', type: 'manual' }
];

export const INITIAL_TASKS = [
  {
    id: 't-1',
    title: 'Daily standup notes',
    completed: true,
    status: 'Done',
    priority: 'Normal',
    date: '2026-11-27',
    notes: 'Covered sprint goals and blockers with senior mentor.'
  },
  {
    id: 't-2',
    title: 'Fix login bug (ticket #42)',
    completed: false,
    status: 'Urgent',
    priority: 'Urgent',
    date: '2026-11-27',
    notes: 'Token refresh error on Safari and Edge browsers.'
  },
  {
    id: 't-3',
    title: 'Write API documentation',
    completed: false,
    status: 'Important',
    priority: 'Important',
    date: '2026-11-27',
    notes: 'Document endpoints for user authentication and task CRUD.'
  },
  {
    id: 't-4',
    title: 'Review mentor\'s feedback',
    completed: false,
    status: 'Schedule',
    priority: 'Normal',
    date: '2026-11-27',
    notes: 'Check PR #18 review comments on code refactoring.'
  },
  {
    id: 't-5',
    title: 'Reorganize bookmarks',
    completed: false,
    status: 'Later',
    priority: 'Low',
    date: '2026-11-27',
    notes: 'Sort development resources and OJT guidelines.'
  },
  {
    id: 't-6',
    title: 'Code review for auth module',
    completed: true,
    status: 'Done',
    priority: 'Important',
    date: '2026-11-27',
    notes: 'Approved team member PR after running unit tests.'
  },
  {
    id: 't-7',
    title: 'Update local environment packages',
    completed: true,
    status: 'Done',
    priority: 'Normal',
    date: '2026-11-27',
    notes: 'Upgraded dependencies to match staging server.'
  }
];

export const INITIAL_JOURNALS = [
  {
    id: 'j-1',
    date: '2026-11-27',
    title: 'Git workflows & REST API Architecture',
    learned: 'Mastered rebase workflows and resolved merge conflicts cleanly. Deepened knowledge of idempotency in REST API design (PUT vs PATCH).',
    accomplishments: 'Closed ticket #39, completed daily standup, and submitted draft documentation for review.',
    blockers: 'Encountered CORS preflight issue on test backend; consulted mentor for proxy configuration.',
    hours: 8,
    tags: ['Git', 'REST API', 'DevOps']
  },
  {
    id: 'j-2',
    date: '2026-11-26',
    title: 'Docker Containerization & Local Setup',
    learned: 'Wrote multi-stage Dockerfiles to optimize production image size from 800MB to 120MB.',
    accomplishments: 'Configured Docker Compose for frontend, backend, and PostgreSQL database services.',
    blockers: 'None today; setup went smoothly.',
    hours: 8,
    tags: ['Docker', 'DevOps']
  },
  {
    id: 'j-3',
    date: '2026-11-25',
    title: 'Frontend State Management & React 19 Patterns',
    learned: 'Explored optimistic updates and React hooks best practices for state preservation in local storage.',
    accomplishments: 'Refactored component hierarchy to minimize re-renders.',
    blockers: 'Slight latency in API response, resolved with caching headers.',
    hours: 8,
    tags: ['React', 'Frontend']
  }
];

export function loadData(key, fallback) {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (err) {
    console.warn(`Error reading ${key} from localStorage:`, err);
    return fallback;
  }
}

export function saveData(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (err) {
    console.error(`Error saving ${key} to localStorage:`, err);
  }
}

export { STORAGE_KEYS };
