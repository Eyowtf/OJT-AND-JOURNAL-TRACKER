// Utility functions for dates, greetings, and weekday calculations

export function getGreeting(name = 'Jose') {
  const hour = new Date().getHours();
  let timeGreeting = 'Good morning';
  if (hour >= 12 && hour < 17) {
    timeGreeting = 'Good afternoon';
  } else if (hour >= 17) {
    timeGreeting = 'Good evening';
  }
  return `${timeGreeting}, ${name}`;
}

export function formatOJTSubtitle(startDateStr = '2026-11-01') {
  const now = new Date();
  const start = new Date(startDateStr);
  
  // Calculate week difference
  const diffTime = Math.max(0, now.getTime() - start.getTime());
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));
  const weekNum = Math.floor(diffDays / 7) + 1;

  // Format date: "Fri, Nov 27"
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  
  const dayName = days[now.getDay()];
  const monthName = months[now.getMonth()];
  const dateNum = now.getDate();

  return `Week ${weekNum} of your OJT · ${dayName}, ${monthName} ${dateNum}`;
}

export function formatDateShort(dateStr) {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  return `${days[d.getDay()]}, ${months[d.getMonth()]} ${d.getDate()}`;
}

export function getTodayString() {
  const d = new Date();
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  const dd = String(d.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function isWeekday(dateStr) {
  const d = new Date(dateStr);
  const day = d.getDay();
  return day !== 0 && day !== 6; // Not Sunday (0) or Saturday (6)
}

// Counts number of weekdays between two dates inclusive
export function countWeekdaysBetween(startDateStr, endDateStr) {
  const start = new Date(startDateStr);
  const end = new Date(endDateStr);
  if (start > end) return 0;

  let count = 0;
  const cur = new Date(start);
  while (cur <= end) {
    const day = cur.getDay();
    if (day !== 0 && day !== 6) {
      count++;
    }
    cur.setDate(cur.getDate() + 1);
  }
  return count;
}

// Generate list of all weekdays between start and today
export function getWeekdayListBetween(startDateStr, endDateStr) {
  const start = new Date(startDateStr);
  const end = new Date(endDateStr);
  const list = [];
  const cur = new Date(start);
  
  while (cur <= end) {
    const day = cur.getDay();
    if (day !== 0 && day !== 6) {
      const yyyy = cur.getFullYear();
      const mm = String(cur.getMonth() + 1).padStart(2, '0');
      const dd = String(cur.getDate()).padStart(2, '0');
      list.push(`${yyyy}-${mm}-${dd}`);
    }
    cur.setDate(cur.getDate() + 1);
  }
  return list;
}

/**
 * Calculates OJT Workday (Attendance) Streak:
 * Counts consecutive workdays (Monday-Friday) attended backwards from today.
 * Weekends do NOT break streaks.
 */
export function calculateWorkdayStreak({
  isAutoActive = true,
  autoStartDate = '2026-11-02',
  attendances = [],
  excludedDates = [],
  fallbackDays = 9
}) {
  const todayStr = getTodayString();
  const today = new Date();
  let streak = 0;
  
  // Create quick lookup set
  const attendanceSet = new Set(attendances);
  const excludedSet = new Set(excludedDates);

  const cur = new Date(today);
  const startDate = new Date(autoStartDate);

  // Helper: check if a specific date was attended
  const isDateAttended = (dateObj, dateStr) => {
    if (excludedSet.has(dateStr)) return false;
    if (attendanceSet.has(dateStr)) return true;
    // If auto is active, any weekday on or after autoStartDate is automatically attended
    if (isAutoActive && isWeekday(dateStr) && dateObj >= startDate) {
      return true;
    }
    return false;
  };

  // If today is a weekend, start checking from last Friday
  while (cur.getDay() === 0 || cur.getDay() === 6) {
    cur.setDate(cur.getDate() - 1);
  }

  // Check backwards consecutive workdays
  let maxCheck = 180; // safety ceiling
  while (maxCheck > 0 && cur >= startDate) {
    maxCheck--;
    const day = cur.getDay();

    if (day === 0 || day === 6) {
      // Skip weekends without breaking streak
      cur.setDate(cur.getDate() - 1);
      continue;
    }

    const yyyy = cur.getFullYear();
    const mm = String(cur.getMonth() + 1).padStart(2, '0');
    const dd = String(cur.getDate()).padStart(2, '0');
    const dateStr = `${yyyy}-${mm}-${dd}`;

    if (isDateAttended(cur, dateStr)) {
      streak++;
      cur.setDate(cur.getDate() - 1);
    } else {
      // Missed an OJT workday, streak ends
      break;
    }
  }

  return streak > 0 ? streak : fallbackDays;
}
