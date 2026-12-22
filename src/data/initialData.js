export const FOCUS_TIPS = [
  'Studies show that taking a 5-minute break every 25 minutes keeps your brain fresh. Try Pomodoro mode today!',
  'Studying in 45-minute deep work blocks without phone notifications improves concept retention by up to 40%.',
  'Active recall after each session—summarizing key formulas from memory—doubles long-term retention.',
  'Pairing ambient rain or pink noise with problem sets helps mask sudden environmental distractions.',
];

export const FOCUS_QUOTES = [
  '"Focus is a muscle, and you are building it right now."',
  '"Small daily disciplines compound into mastery."',
  '"One uninterrupted session is worth three distracted hours."',
  '"Clarity comes from immersion. Stay with the problem."',
];

export const INITIAL_SUBJECTS = [
  {
    id: 'physics',
    name: 'Physics',
    icon: 'atom',
    subtitle: 'Focusing on Electromagnetism & Mechanics',
    goalMinutes: 120,
    todayMinutes: 105, // 1h 45m
    weekMinutes: 492, // 8h 12m
    weeklyBars: [
      { day: 'Fri', minutes: 48, cap: 70, shade: 'light' },
      { day: 'Sat', minutes: 50, cap: 92, shade: 'light' },
      { day: 'Sun', minutes: 0, cap: 78, shade: 'none' },
      { day: 'Mon', minutes: 84, cap: 100, shade: 'medium' },
      { day: 'Tue', minutes: 54, cap: 78, shade: 'medium' },
      { day: 'Wed', minutes: 62, cap: 92, shade: 'medium' },
      { day: 'Thu', minutes: 105, cap: 118, shade: 'dark', isToday: true },
    ],
    sessions: [
      {
        id: 'p1',
        title: 'Electromagnetism Deep Work',
        time: '09:15 AM',
        mode: 'Pomodoro Mode',
        durationMin: 45,
        icon: 'zap',
      },
      {
        id: 'p2',
        title: 'Formula Review',
        time: '11:30 AM',
        mode: 'Stopwatch Mode',
        durationMin: 30,
        icon: 'book',
      },
      {
        id: 'p3',
        title: 'Practice Problems',
        time: '02:45 PM',
        mode: 'Pomodoro Mode',
        durationMin: 30,
        icon: 'pencil',
      },
    ],
  },
  {
    id: 'chemistry',
    name: 'Chemistry',
    icon: 'flask',
    subtitle: 'Organic Synthesis & Chemical Kinetics',
    goalMinutes: 120,
    todayMinutes: 75, // 1h 15m
    weekMinutes: 400, // 6h 40m
    weeklyBars: [
      { day: 'Fri', minutes: 55, cap: 85, shade: 'light' },
      { day: 'Sat', minutes: 40, cap: 78, shade: 'light' },
      { day: 'Sun', minutes: 35, cap: 75, shade: 'light' },
      { day: 'Mon', minutes: 70, cap: 95, shade: 'medium' },
      { day: 'Tue', minutes: 60, cap: 88, shade: 'medium' },
      { day: 'Wed', minutes: 65, cap: 90, shade: 'medium' },
      { day: 'Thu', minutes: 75, cap: 105, shade: 'dark', isToday: true },
    ],
    sessions: [
      {
        id: 'c1',
        title: 'Reaction Mechanisms',
        time: '10:15 AM',
        mode: 'Pomodoro Mode',
        durationMin: 45,
        icon: 'zap',
      },
      {
        id: 'c2',
        title: 'Stoichiometry Drills',
        time: '01:20 PM',
        mode: 'Stopwatch Mode',
        durationMin: 30,
        icon: 'pencil',
      },
    ],
  },
  {
    id: 'mathematics',
    name: 'Mathematics',
    icon: 'binary',
    subtitle: 'Multivariable Calculus & Linear Algebra',
    goalMinutes: 120,
    todayMinutes: 92, // 1h 32m
    weekMinutes: 445, // 7h 25m
    weeklyBars: [
      { day: 'Fri', minutes: 62, cap: 90, shade: 'light' },
      { day: 'Sat', minutes: 48, cap: 82, shade: 'light' },
      { day: 'Sun', minutes: 20, cap: 74, shade: 'light' },
      { day: 'Mon', minutes: 78, cap: 96, shade: 'medium' },
      { day: 'Tue', minutes: 72, cap: 92, shade: 'medium' },
      { day: 'Wed', minutes: 73, cap: 94, shade: 'medium' },
      { day: 'Thu', minutes: 92, cap: 112, shade: 'dark', isToday: true },
    ],
    sessions: [
      {
        id: 'm1',
        title: 'Eigenvalues & Vectors',
        time: '08:05 AM',
        mode: 'Pomodoro Mode',
        durationMin: 50,
        icon: 'zap',
      },
      {
        id: 'm2',
        title: 'Integration Practice',
        time: '04:10 PM',
        mode: 'Pomodoro Mode',
        durationMin: 42,
        icon: 'book',
      },
    ],
  },
];

export const INITIAL_PROFILE = {
  name: 'Elena Rostova',
  level: 5,
  title: 'Study Enthusiast',
  streakDays: 5,
  topPercentile: 'Top 5% Today',
  totalHours: 142,
  totalSessions: 248,
  focusRate: 94,
  dailyGoalMinutes: 360, // 6 hours
  todaySessionsDone: 5,
};

export const INITIAL_ACHIEVEMENTS = [
  {
    id: 'early-bird',
    title: 'Early Bird',
    description: 'Study before 7 AM',
    detail: 'Completed 12 dawn focus sessions before 7:00 AM this month.',
    tone: 'amber',
    unlocked: true,
  },
  {
    id: 'deep-focus',
    title: 'Deep Focus',
    description: '4h session streak',
    detail: 'Maintained uninterrupted focus blocks totaling 4+ hours in a single day.',
    tone: 'slate',
    unlocked: true,
  },
  {
    id: 'consistency',
    title: 'Consistency',
    description: 'Study 7 days in a row',
    detail: 'Currently 5/7 days into your next 7-day consistency milestone.',
    tone: 'blue',
    unlocked: true,
  },
  {
    id: 'subject-master',
    title: 'Subject Master',
    description: 'Physics level 5 reached',
    detail: 'Logged over 50 hours of focused study in Physics.',
    tone: 'purple',
    unlocked: true,
  },
];

export const INITIAL_SETTINGS = {
  notifications: {
    sessionCompleteChime: true,
    breakReminders: true,
    dailyGoalNudge: true,
    streakAlerts: false,
  },
  privacy: {
    showOnWorldLeaderboard: true,
    shareLiveStatusInGroups: true,
    anonymousAnalytics: false,
  },
  calendars: {
    googleCalendar: true,
    appleCalendar: false,
    notionSync: true,
  },
};

export const INITIAL_GROUPS = [
  {
    id: 'g1',
    name: 'MIT Physics Prep',
    membersOnline: 14,
    totalMembers: 32,
    activeNow: true,
    topic: 'Electromagnetism & Problem Sets',
    joined: true,
  },
  {
    id: 'g2',
    name: 'Morning Deep Work Club',
    membersOnline: 9,
    totalMembers: 24,
    activeNow: true,
    topic: '50/10 Pomodoro Sprints',
    joined: true,
  },
  {
    id: 'g3',
    name: 'Calculus & Linear Algebra',
    membersOnline: 6,
    totalMembers: 41,
    activeNow: false,
    topic: 'Exam Week Revision',
    joined: false,
  },
];

export const WORLD_LEADERBOARD = [
  { rank: 1, name: 'Marcus Chen', subject: 'Computer Science', hours: '6h 15m', streak: '14d' },
  { rank: 2, name: 'Sofia Lindqvist', subject: 'Biochemistry', hours: '5h 40m', streak: '9d' },
  { rank: 3, name: 'Aarav Patel', subject: 'Mathematics', hours: '5h 12m', streak: '11d' },
  { rank: 4, name: 'Elena Rostova', subject: 'Physics', hours: '4h 32m', streak: '5d', isMe: true },
  { rank: 5, name: 'Noah Moreau', subject: 'Economics', hours: '4h 05m', streak: '7d' },
];

export function formatMinutesToHM(totalMinutes) {
  const mins = Math.max(0, Math.round(totalMinutes));
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m}m`;
  return `${h}h ${m}m`;
}

export function formatGoalPadHM(totalMinutes) {
  const mins = Math.max(0, Math.round(totalMinutes));
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return `${h}h ${String(m).padStart(2, '0')}m`;
}

export function formatTimerSeconds(totalSeconds) {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}
