const DB_NAME = 'organiza-local-db';
const DB_VERSION = 2;

const ICONS = {
  check: `<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
  x: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
  plus: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  minus: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
  chevLeft: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
  chevRight: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
  trash: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/></svg>`,

  // Category icons
  droplet: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"/></svg>`,
  bottle: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3h6v3l2 3v10a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V9l2-3V3z"/><line x1="8" y1="13" x2="16" y2="13"/></svg>`,
  cup: `<svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/></svg>`,
  dumbbell: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5v11M17.5 6.5v11M4 9v6M20 9v6M6.5 12h11"/></svg>`,
  book: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
  zap: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  utensils: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2"/><path d="M7 2v20"/><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7"/></svg>`,
  coffee: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/></svg>`,
  apple: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 20.94c1.5 0 2.75 1.06 4 1.06 3 0 6-8 6-12.22A4.91 4.91 0 0 0 17 5c-2.22 0-4 1.44-5 2-1-.56-2.78-2-5-2a4.9 4.9 0 0 0-5 4.78C2 14 5 22 8 22c1.25 0 2.5-1.06 4-1.06Z"/><path d="M10 2c1 .5 2 2 2 5"/></svg>`,
  sun: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
  sparkles: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.9 5.8L20 12l-6.1 3.2L12 21l-1.9-5.8L4 12l6.1-3.2L12 3z"/></svg>`,
  activity: `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,

  // Leisure & picker icons
  volei: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M5.6 6.6c4 2.4 8.8 2.4 12.8 0"/><path d="M5.6 17.4c4-2.4 8.8-2.4 12.8 0"/></svg>`,
  skate: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><g transform="rotate(-20 12 12)"><rect x="2.5" y="9" width="19" height="4" rx="2"/><circle cx="7.5" cy="16" r="1.8" fill="currentColor" stroke="none"/><circle cx="16.5" cy="16" r="1.8" fill="currentColor" stroke="none"/></g></svg>`,
  music: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>`,
  bike: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M15 6a1 1 0 1 0 0-2 1 1 0 0 0 0 2zm-3 11.5L9 9l4 1 3-3"/></svg>`,
  gamepad: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="12" x2="10" y2="12"/><line x1="8" y1="10" x2="8" y2="14"/><circle cx="15" cy="13" r="1"/><circle cx="18" cy="11" r="1"/><rect x="2" y="6" width="20" height="12" rx="4"/></svg>`,
  film: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="20" height="16" rx="2"/><line x1="7" y1="4" x2="7" y2="20"/><line x1="17" y1="4" x2="17" y2="20"/><line x1="2" y1="12" x2="22" y2="12"/></svg>`,
  waves: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/><path d="M2 18c2-2 4-2 6 0s4 2 6 0 4-2 6 0"/></svg>`,
  compass: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
  camera: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>`,
  trophy: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9H4.5a2.5 2.5 0 0 1 0-5H6"/><path d="M18 9h1.5a2.5 2.5 0 0 0 0-5H18"/><path d="M4 22h16"/><path d="M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22"/><path d="M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22"/><path d="M18 2H6v7a6 6 0 0 0 12 0V2Z"/></svg>`,

  // Reminder icons
  bell: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  flag: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/><line x1="4" y1="22" x2="4" y2="15"/></svg>`,
  star: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  bookmark: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/></svg>`,
  sunBright: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  zzz: `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h5l-5 6h5"/><path d="M11 11h5l-5 5h5"/><path d="M17 4h4l-4 4h4"/></svg>`
};

const SLEEP_CONFIG_KEY = 'organiza_sleep_config_v1';

function getDefaultSleepConfig() {
  const customDays = {};
  for (let d = 0; d < 7; d++) {
    customDays[d] = { enabled: true, start: '23:00', end: '06:00' };
  }
  return {
    minMinutes: 420,
    mode: 'daily',
    start: '23:00',
    end: '06:00',
    customDays
  };
}

function getSleepConfig() {
  try {
    const raw = localStorage.getItem(SLEEP_CONFIG_KEY);
    if (!raw) return getDefaultSleepConfig();
    const parsed = JSON.parse(raw);
    const def = getDefaultSleepConfig();
    return {
      ...def,
      ...parsed,
      minMinutes: Math.max(360, Math.min(720, Number(parsed.minMinutes) || 420)),
      customDays: { ...def.customDays, ...(parsed.customDays || {}) }
    };
  } catch {
    return getDefaultSleepConfig();
  }
}

function saveSleepConfig(cfg) {
  localStorage.setItem(SLEEP_CONFIG_KEY, JSON.stringify(cfg));
}

function getSleepGoalMinutes() {
  return getSleepConfig().minMinutes;
}

function getSleepScheduleForDate(iso) {
  const cfg = getSleepConfig();
  const dow = parseISODate(iso).getDay();
  if (cfg.mode === 'weekdays') {
    const isWeekday = dow >= 1 && dow <= 5;
    return { enabled: isWeekday, start: cfg.start || '23:00', end: cfg.end || '06:00' };
  }
  if (cfg.mode === 'custom') {
    const dayCfg = cfg.customDays?.[dow] || { enabled: true, start: '23:00', end: '06:00' };
    return { enabled: Boolean(dayCfg.enabled), start: dayCfg.start || '23:00', end: dayCfg.end || '06:00' };
  }
  return { enabled: true, start: cfg.start || '23:00', end: cfg.end || '06:00' };
}

function subtractMinutesFromHHMM(hhmm, mins) {
  const total = ((hhmmToMin(hhmm || '23:00') - mins) % 1440 + 1440) % 1440;
  const hh = String(Math.floor(total / 60)).padStart(2, '0');
  const mm = String(total % 60).padStart(2, '0');
  return `${hh}:${mm}`;
}

function getSleepDebtInfo(iso, allDays) {
  const cfg = getSleepConfig();
  const d = parseISODate(iso);
  d.setDate(d.getDate() - 1);
  const prevIso = toISODate(d);
  const prevSched = getSleepScheduleForDate(prevIso);
  if (!prevSched.enabled) return null;
  const prevDay = allDays?.[prevIso];
  if (!prevDay || !(prevDay.sleepSessions || []).length) return null;
  const prevSleepMinutes = prevDay.sleepSessions.reduce((acc, s) => acc + (s.minutes || 0), 0);
  if (prevSleepMinutes >= cfg.minMinutes) return null;
  return {
    debtMinutes: cfg.minMinutes - prevSleepMinutes,
    prevSleepMinutes,
    minMinutes: cfg.minMinutes
  };
}

const MEAL_SCHEDULE = [
  { key: 'Café da manhã', time: '07:00' },
  { key: 'Lanche 1', time: '10:00' },
  { key: 'Almoço', time: '12:30' },
  { key: 'Lanche 2', time: '15:00' },
  { key: 'Jantar', time: '19:00' }
];

// 3 manhã, 3 tarde, 2 noite
const WATER_SCHEDULE = [
  { id: 'm1', period: 'Manhã', time: '08:00' },
  { id: 'm2', period: 'Manhã', time: '09:30' },
  { id: 'm3', period: 'Manhã', time: '11:00' },
  { id: 't1', period: 'Tarde', time: '13:30' },
  { id: 't2', period: 'Tarde', time: '15:30' },
  { id: 't3', period: 'Tarde', time: '17:30' },
  { id: 'n1', period: 'Noite', time: '19:30' },
  { id: 'n2', period: 'Noite', time: '21:00' }
];

const HABIT_PERIODS = [
  { id: 'manha', label: 'Manhã', startMin: 6 * 60, endMin: 11 * 60 + 59 },
  { id: 'tarde', label: 'Tarde', startMin: 12 * 60, endMin: 17 * 60 + 59 },
  { id: 'noite', label: 'Noite', startMin: 18 * 60, endMin: 23 * 60 + 59 }
];

const NOTIF_FIRED_KEY = 'organiza_notif_fired_v1';
const NOTIF_LOG_KEY = 'organiza_notif_log_v1';
const MAX_NOTIF_LOG = 50;

const HABITS = [
  { key: 'Malhar', label: 'Malhar', color: '#10b981', icon: 'dumbbell', points: 4 },
  { key: 'Estudar', label: 'Estudar', color: '#f97316', icon: 'book', points: 5 },
  { key: 'Creatina', label: 'Creatina', color: '#8b5cf6', icon: 'zap', points: 2 }
];

const MEALS = [
  { key: 'Café da manhã', label: 'Café da manhã', color: '#f59e0b', icon: 'coffee', points: 2 },
  { key: 'Lanche 1', label: 'Lanche 1', color: '#14b8a6', icon: 'apple', points: 1 },
  { key: 'Almoço', label: 'Almoço', color: '#10b981', icon: 'sun', points: 3 },
  { key: 'Lanche 2', label: 'Lanche 2', color: '#0ea5e9', icon: 'apple', points: 1 },
  { key: 'Jantar', label: 'Jantar', color: '#6366f1', icon: 'moon', points: 3 }
];

const WATER_MAX_POINTS = 10;
const SLEEP_MAX_POINTS = 5;
const MAX_DAILY_POINTS =
  HABITS.reduce((s, h) => s + h.points, 0) +
  MEALS.reduce((s, m) => s + m.points, 0) +
  WATER_MAX_POINTS +
  SLEEP_MAX_POINTS; // 11 + 10 + 10 + 5 = 36 pts

const DEFAULT_LEISURE = [
  { key: 'Vôlei', label: 'Vôlei', icon: 'volei', color: '#2563eb' },
  { key: 'Skate', label: 'Skate', icon: 'skate', color: '#0f172a' },
  { key: 'Festa', label: 'Festa', icon: 'music', color: '#ec4899' }
];

const LEISURE_ICON_CHOICES = ['volei', 'skate', 'music', 'bike', 'gamepad', 'film', 'waves', 'compass', 'camera', 'trophy'];
const REMINDER_ICON_CHOICES = ['bell', 'pin', 'flag', 'star', 'bookmark'];
const COLOR_CHOICES = ['#ec4899', '#2563eb', '#10b981', '#f97316', '#8b5cf6', '#0f172a', '#ef4444', '#14b8a6'];

const AREAS = ['Acadêmico', 'Profissional', 'Pessoal', 'Financeiro'];

const APP_VERSION = '69';
const THEME_MODE_KEY = 'organiza_theme_mode_v1';
const LAST_SEEN_THEME_KEY = 'organiza_last_seen_theme_v1';
const NOTIF_RULES_KEY = 'organiza_notif_rules_v1';
const NATIVE_CHANNEL_ID = 'pessoalagender_alerts';

function getDefaultNotifRules() {
  return [
    ...MEAL_SCHEDULE.map((m) => ({
      id: `meal:${m.key}`,
      type: 'meal',
      mealKey: m.key,
      enabled: true,
      title: `Hora: ${m.key}`,
      body: `Você ainda não marcou ${m.key} hoje.`,
      scheduleMode: 'fixed',
      time: m.time,
      endTime: '22:00',
      intervalMinutes: 120
    })),
    {
      id: 'water:daily',
      type: 'water',
      enabled: true,
      title: 'Água',
      body: 'Faltam {remaining} ml para bater sua meta de água hoje.',
      scheduleMode: 'interval',
      time: '08:30',
      endTime: '21:30',
      intervalMinutes: 90
    },
    {
      id: 'habits:daily',
      type: 'habits',
      enabled: true,
      title: 'Hábitos do período',
      body: 'Você ainda não completou: {missing}.',
      scheduleMode: 'interval',
      time: '09:00',
      endTime: '21:00',
      intervalMinutes: 240
    },
    {
      id: 'reminders:advance',
      type: 'reminders',
      enabled: true,
      title: 'Lembretes do calendário',
      body: 'Avisar 3d, 2d, 1d antes e no próprio dia.',
      scheduleMode: 'days',
      time: '09:00',
      endTime: '22:00',
      intervalMinutes: 60
    }
  ];
}

function getNotifRules() {
  try {
    const raw = localStorage.getItem(NOTIF_RULES_KEY);
    if (!raw) return getDefaultNotifRules();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || !parsed.length) return getDefaultNotifRules();
    return parsed;
  } catch {
    return getDefaultNotifRules();
  }
}

function saveNotifRules(rules) {
  localStorage.setItem(NOTIF_RULES_KEY, JSON.stringify(rules));
  void syncNativeScheduledNotifications();
}

function formatRuleTimingBadge(rule) {
  if (!rule.enabled) return 'Off';
  if (rule.scheduleMode === 'days') return '3d/2d/1d/dia';
  if (rule.scheduleMode === 'interval') {
    const mins = Math.max(5, Number(rule.intervalMinutes) || 60);
    if (mins >= 60 && mins % 60 === 0) return `A cada ${mins / 60}h`;
    if (mins > 60) return `A cada ${Math.floor(mins / 60)}h${mins % 60}`;
    return `A cada ${mins}m`;
  }
  return rule.time || '09:00';
}

function getRuleSlotsForDay(rule) {
  if (!rule.enabled) return [];
  if (rule.scheduleMode === 'interval') {
    const startMin = hhmmToMin(rule.time || '08:00');
    const endMin = hhmmToMin(rule.endTime || '22:00');
    const step = Math.max(5, Number(rule.intervalMinutes) || 60);
    const slots = [];
    for (let m = startMin; m <= endMin; m += step) {
      const hh = String(Math.floor(m / 60)).padStart(2, '0');
      const mm = String(m % 60).padStart(2, '0');
      slots.push(`${hh}:${mm}`);
    }
    return slots;
  }
  if (rule.scheduleMode === 'fixed') {
    return String(rule.time || '09:00')
      .split(',')
      .map((s) => s.trim())
      .filter((s) => /^\d{2}:\d{2}$/.test(s));
  }
  return [];
}

const state = {
  tab: 'hoje',
  calMode: 'mensal',
  calFilter: 'all',
  themeMode: (() => {
    const saved = localStorage.getItem(THEME_MODE_KEY) || 'dia';
    if (saved === 'light') return 'dia';
    if (saved === 'dark') return 'noite';
    return saved;
  })(),
  selectedDate: toISODate(new Date()),
  daysCache: {},
  areasCache: {},
  customLeisure: [],
  hiddenDefaultLeisure: [],
  sleepState: { isSleeping: false, startIso: null, targetDate: null },
  lastHeroPct: null,
  lastWaterPct: null,
  lastBarDate: null,
  waterNewType: null,
  lastToggled: null,
  animateView: false,
  showAllReminders: false,
  modal: null // { type: 'add-leisure' | 'day-detail' | 'notifications', date?: string }
};

function haptic(ms = 12) {
  try {
    if (navigator.vibrate) navigator.vibrate(ms);
  } catch {}
}

function toISODate(d) {
  const tzOffset = d.getTimezoneOffset() * 60000;
  return new Date(d.getTime() - tzOffset).toISOString().slice(0, 10);
}

function parseISODate(str) {
  const [y, m, d] = str.split('-').map(Number);
  return new Date(y, m - 1, d);
}

function formatDatePt(str) {
  const d = parseISODate(str);
  return {
    main: d.toLocaleDateString('pt-BR', { day: '2-digit', month: 'long' }),
    sub: d.toLocaleDateString('pt-BR', { weekday: 'long', year: 'numeric' })
  };
}

function getAllLeisureItems() {
  return [
    ...DEFAULT_LEISURE.filter((d) => !state.hiddenDefaultLeisure.includes(d.key)),
    ...state.customLeisure
  ];
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));
}

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains('days')) {
        db.createObjectStore('days', { keyPath: 'date' });
      }
      if (!db.objectStoreNames.contains('areas')) {
        db.createObjectStore('areas', { keyPath: 'name' });
      }
      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings', { keyPath: 'key' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

function normalizeDay(raw, dateStr) {
  if (!raw) {
    return {
      date: dateStr,
      habits: {},
      meals: {},
      bottleCount: 0,
      cups: 0,
      leisure: {},
      reminders: []
    };
  }
  // Migrate legacy bottles object -> bottleCount
  let bottleCount = typeof raw.bottleCount === 'number' ? raw.bottleCount : 0;
  if (typeof raw.bottleCount !== 'number' && raw.bottles && typeof raw.bottles === 'object') {
    bottleCount = Object.values(raw.bottles).filter(Boolean).length;
  }
  return {
    date: dateStr,
    habits: raw.habits || {},
    meals: raw.meals || {},
    bottleCount,
    cups: typeof raw.cups === 'number' ? raw.cups : 0,
    leisure: raw.leisure || {},
    reminders: Array.isArray(raw.reminders) ? raw.reminders : [],
    sleepSessions: Array.isArray(raw.sleepSessions) ? raw.sleepSessions : []
  };
}

async function loadSettings() {
  const db = await openDB();
  return new Promise((resolve) => {
    const tx = db.transaction('settings', 'readonly');
    const req = tx.objectStore('settings').getAll();
    req.onsuccess = () => {
      for (const row of req.result || []) {
        if (row.key === 'customLeisure' && Array.isArray(row.value)) {
          state.customLeisure = row.value;
        }
        if (row.key === 'hiddenDefaultLeisure' && Array.isArray(row.value)) {
          state.hiddenDefaultLeisure = row.value;
        }
        if (row.key === 'sleepState' && row.value && typeof row.value === 'object') {
          state.sleepState = row.value;
        }
      }
      resolve();
    };
    req.onerror = () => resolve();
  });
}

async function saveSleepState() {
  const db = await openDB();
  return new Promise((resolve) => {
    const tx = db.transaction('settings', 'readwrite');
    tx.objectStore('settings').put({ key: 'sleepState', value: state.sleepState });
    tx.oncomplete = () => resolve();
  });
}

async function saveLeisureSettings() {
  const db = await openDB();
  return new Promise((resolve) => {
    const tx = db.transaction('settings', 'readwrite');
    const store = tx.objectStore('settings');
    store.put({ key: 'customLeisure', value: state.customLeisure });
    store.put({ key: 'hiddenDefaultLeisure', value: state.hiddenDefaultLeisure });
    tx.oncomplete = () => resolve();
  });
}

async function getDay(dateStr) {
  if (state.daysCache[dateStr]) return state.daysCache[dateStr];
  const db = await openDB();
  return new Promise((resolve) => {
    const tx = db.transaction('days', 'readonly');
    const req = tx.objectStore('days').get(dateStr);
    req.onsuccess = () => {
      const data = normalizeDay(req.result, dateStr);
      state.daysCache[dateStr] = data;
      resolve(data);
    };
  });
}

async function saveDay(dayData) {
  const normalized = normalizeDay(dayData, dayData.date);
  state.daysCache[normalized.date] = normalized;
  const db = await openDB();
  return new Promise((resolve) => {
    const tx = db.transaction('days', 'readwrite');
    tx.objectStore('days').put(normalized);
    tx.oncomplete = () => {
      void syncNativeScheduledNotifications();
      resolve();
    };
  });
}

async function getAllDays() {
  const db = await openDB();
  return new Promise((resolve) => {
    const tx = db.transaction('days', 'readonly');
    const req = tx.objectStore('days').getAll();
    req.onsuccess = () => {
      const map = {};
      for (const item of req.result) {
        const norm = normalizeDay(item, item.date);
        map[item.date] = norm;
        state.daysCache[item.date] = norm;
      }
      resolve(map);
    };
  });
}

async function getArea(name) {
  if (state.areasCache[name]) return state.areasCache[name];
  const db = await openDB();
  return new Promise((resolve) => {
    const tx = db.transaction('areas', 'readonly');
    const req = tx.objectStore('areas').get(name);
    req.onsuccess = () => {
      const data = req.result || { name, items: [] };
      state.areasCache[name] = data;
      resolve(data);
    };
  });
}

async function saveArea(areaData) {
  state.areasCache[areaData.name] = areaData;
  const db = await openDB();
  return new Promise((resolve) => {
    const tx = db.transaction('areas', 'readwrite');
    tx.objectStore('areas').put(areaData);
    tx.oncomplete = () => resolve();
  });
}

function calcDayStats(day) {
  const bottleCount = day.bottleCount || 0;
  const cups = day.cups || 0;
  const waterMl = bottleCount * 250 + cups * 100;
  const waterOk = waterMl >= 2000;
  const habitsOk = HABITS.filter((h) => day.habits[h.key]).length;
  const mealsOk = MEALS.filter((m) => day.meals[m.key]).length;
  const comerOk = mealsOk === MEALS.length;

  const sleepMinutes = (day.sleepSessions || []).reduce((acc, s) => acc + (s.minutes || 0), 0);
  const goalMins = getSleepGoalMinutes();
  const sleepOk = sleepMinutes >= goalMins;

  // Weighted daily score (total 36 pts)
  const habitPoints = HABITS.reduce((acc, h) => acc + (day.habits[h.key] ? h.points : 0), 0);
  const mealPoints = MEALS.reduce((acc, m) => acc + (day.meals[m.key] ? m.points : 0), 0);
  const waterPoints = Math.min(1, waterMl / 2000) * WATER_MAX_POINTS;
  const sleepPoints = Math.min(1, sleepMinutes / goalMins) * SLEEP_MAX_POINTS;

  const totalPoints = Math.round((habitPoints + mealPoints + waterPoints + sleepPoints) * 10) / 10;
  const pct = Math.min(100, Math.round((totalPoints / MAX_DAILY_POINTS) * 100));
  const isPerfect = totalPoints >= MAX_DAILY_POINTS;

  let heatLevel = 0;
  if (pct > 0 && pct < 25) heatLevel = 1;
  else if (pct >= 25 && pct < 50) heatLevel = 2;
  else if (pct >= 50 && pct < 75) heatLevel = 3;
  else if (pct >= 75) heatLevel = 4;

  const hasAnyActivity =
    waterMl > 0 ||
    habitsOk > 0 ||
    mealsOk > 0 ||
    sleepMinutes > 0 ||
    Object.values(day.leisure || {}).some(Boolean);

  return {
    bottleCount,
    cups,
    waterMl,
    waterOk,
    habitsOk,
    mealsOk,
    comerOk,
    sleepMinutes,
    sleepOk,
    habitPoints,
    mealPoints,
    waterPoints: Math.round(waterPoints * 10) / 10,
    sleepPoints: Math.round(sleepPoints * 10) / 10,
    totalPoints,
    maxPoints: MAX_DAILY_POINTS,
    isPerfect,
    pct,
    heatLevel,
    hasAnyActivity
  };
}

function formatDuration(mins) {
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  if (h === 0) return `${m}min`;
  if (m === 0) return `${h}h`;
  return `${h}h ${String(m).padStart(2, '0')}m`;
}

function formatTimeShort(iso) {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '';
  return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
}

function updateSleepHeaderBtn() {
  const btn = document.getElementById('btn-sleep-toggle');
  if (!btn) return;
  if (state.sleepState.isSleeping) {
    btn.classList.remove('awake');
    btn.classList.add('sleeping');
    btn.title = 'Dormindo — toque ao acordar';
    btn.innerHTML = ICONS.zzz;
  } else {
    btn.classList.remove('sleeping');
    btn.classList.add('awake');
    btn.title = 'Acordado — toque ao ir dormir';
    btn.innerHTML = ICONS.sunBright;
  }
}

async function toggleSleepState() {
  const now = new Date();
  const goalMins = getSleepGoalMinutes();
  if (!state.sleepState.isSleeping) {
    const targetDate = toISODate(now);
    state.sleepState = {
      isSleeping: true,
      startIso: now.toISOString(),
      targetDate
    };
    await saveSleepState();
    updateSleepHeaderBtn();
    showToast('Modo sono ativado', `Contando sono desde ${formatTimeShort(now.toISOString())}.`);
  } else {
    const start = new Date(state.sleepState.startIso);
    const targetDate = toISODate(now);
    const minutes = Math.max(1, Math.round((now - start) / 60000));
    const day = await getDay(targetDate);
    day.sleepSessions.push({
      startIso: start.toISOString(),
      endIso: now.toISOString(),
      minutes
    });
    await saveDay(day);
    state.sleepState = { isSleeping: false, startIso: null, targetDate: null };
    await saveSleepState();
    updateSleepHeaderBtn();
    const total = day.sleepSessions.reduce((acc, s) => acc + (s.minutes || 0), 0);
    const metaMsg = total >= goalMins ? 'Meta atingida!' : `Faltam ${formatDuration(goalMins - total)} para ${formatDuration(goalMins)}.`;
    showToast('Bom dia!', `${formatDuration(minutes)} salvos em ${formatDatePt(targetDate).main}. ${metaMsg}`);
  }
  render();
}

function renderWatermarkIcons(icons) {
  if (!icons.length) return '';
  const shown = icons.slice(0, 3);
  return `
    <div class="cal-bg-icons">
      ${shown.map((svg, i) => `<span class="wm-slot pos-${i}">${svg}</span>`).join('')}
    </div>
  `;
}

function renderLeisureDragBar() {
  const items = getAllLeisureItems();
  if (!items.length) return '';
  return `
    <div class="leisure-drag-card">
      <div class="leisure-drag-hint">Arraste um lazer<br/>para um dia</div>
      <div class="leisure-drag-bar">
        ${items.map((l) => `
          <button class="drag-icon-btn" style="--accent:${l.color}" data-drag-leisure="${escapeHtml(l.key)}" title="${escapeHtml(l.label)}" aria-label="Arrastar ${escapeHtml(l.label)}">
            ${ICONS[l.icon] || ICONS.sparkles}
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

function bindLeisureDragAndDrop() {
  document.querySelectorAll('[data-drag-leisure]').forEach((btn) => {
    btn.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      const leisureKey = btn.dataset.dragLeisure;
      const item = getAllLeisureItems().find((l) => l.key === leisureKey);
      if (!item) return;

      const ghost = document.createElement('div');
      ghost.className = 'drag-ghost';
      ghost.style.setProperty('--accent', item.color);
      ghost.innerHTML = ICONS[item.icon] || ICONS.sparkles;
      ghost.style.left = `${e.clientX}px`;
      ghost.style.top = `${e.clientY}px`;
      document.body.appendChild(ghost);

      let hoveredEl = null;

      const clearHover = () => {
        if (hoveredEl) {
          hoveredEl.classList.remove('drop-hover');
          hoveredEl = null;
        }
      };

      const onMove = (ev) => {
        ghost.style.left = `${ev.clientX}px`;
        ghost.style.top = `${ev.clientY}px`;
        const el = document.elementFromPoint(ev.clientX, ev.clientY);
        const target = el ? el.closest('[data-drop-date]') : null;
        if (target !== hoveredEl) {
          clearHover();
          if (target) {
            hoveredEl = target;
            hoveredEl.classList.add('drop-hover');
          }
        }
      };

      const onUp = async () => {
        document.removeEventListener('pointermove', onMove);
        document.removeEventListener('pointerup', onUp);
        document.removeEventListener('pointercancel', onUp);
        ghost.remove();

        if (hoveredEl) {
          const dropDate = hoveredEl.dataset.dropDate;
          clearHover();
          const day = await getDay(dropDate);
          day.leisure[leisureKey] = !day.leisure[leisureKey];
          await saveDay(day);
          state.selectedDate = dropDate;
          render();
        }
      };

      document.addEventListener('pointermove', onMove);
      document.addEventListener('pointerup', onUp);
      document.addEventListener('pointercancel', onUp);
    });
  });
}

function updateNetworkStatus() {
  // Status pill removed from header by user preference
}

async function render() {
  const main = document.getElementById('main-content');
  const title = document.getElementById('header-title');
  const subtitle = document.getElementById('header-subtitle');

  if (state.tab === 'hoje') {
    state.selectedDate = toISODate(new Date());
    const todayLabel = formatDatePt(state.selectedDate);
    subtitle.textContent = `${todayLabel.main} • ${todayLabel.sub}`;
    title.textContent = 'Hoje';
    main.innerHTML = await renderDailyView(true);
    bindDailyEvents(true);
  } else if (state.tab === 'calendario') {
    subtitle.textContent = 'Acompanhamento';
    title.textContent = 'Calendário';
    main.innerHTML = await renderCalendarView();
    bindCalendarEvents();
  } else if (state.tab === 'areas') {
    subtitle.textContent = 'Organização Pessoal';
    title.textContent = 'Áreas';
    main.innerHTML = await renderAreasView();
    bindAreasEvents();
  } else if (state.tab === 'config') {
    subtitle.textContent = 'Preferências';
    title.textContent = 'Configuração';
    main.innerHTML = await renderConfigView();
    bindConfigEvents();
  }

  if (state.animateView) {
    main.classList.remove('view-enter');
    void main.offsetWidth; // trigger reflow for smooth replay
    main.classList.add('view-enter');
    state.animateView = false;
  }

  if (state.navDir) {
    const dirClass = state.navDir === 'next' ? 'nav-slide-next' : 'nav-slide-prev';
    const targetEl = main.querySelector('.month-card, .week-strip-card') || main;
    targetEl.classList.remove('nav-slide-next', 'nav-slide-prev');
    void targetEl.offsetWidth;
    targetEl.classList.add(dirClass);
    state.navDir = null;
  }

  renderModal();
  state.waterNewType = null;
  state.lastToggled = null;

  // Fluidly animate Hero & Water bars from previous width to target width
  const bars = main.querySelectorAll('[data-target-width]');
  if (bars.length) {
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        bars.forEach((bar) => {
          bar.style.width = `${bar.dataset.targetWidth}%`;
        });
      });
    });
  }
}

async function renderDailyView(lockToToday = false) {
  const allDays = await getAllDays();
  const day = allDays[state.selectedDate] || await getDay(state.selectedDate);
  const stats = calcDayStats(day);
  const goalMins = getSleepGoalMinutes();
  const todayIso = toISODate(new Date());
  const isSleepingToday = state.sleepState.isSleeping && state.selectedDate === todayIso && state.sleepState.startIso;
  const liveSleepMins = isSleepingToday
    ? Math.max(0, Math.round((Date.now() - new Date(state.sleepState.startIso).getTime()) / 60000))
    : 0;
  const todaySched = getSleepScheduleForDate(state.selectedDate);
  const debtInfo = getSleepDebtInfo(state.selectedDate, allDays);
  const dateLabel = formatDatePt(state.selectedDate);
  const leisureList = getAllLeisureItems();
  const waterPct = Math.min(100, Math.round((stats.waterMl / 2000) * 100));
  const sameDay = state.lastBarDate === state.selectedDate;
  const startHeroPct = sameDay && state.lastHeroPct !== null ? state.lastHeroPct : stats.pct;
  const startWaterPct = sameDay && state.lastWaterPct !== null ? state.lastWaterPct : waterPct;
  state.lastBarDate = state.selectedDate;
  state.lastHeroPct = stats.pct;
  state.lastWaterPct = waterPct;

  const remindersSection = day.reminders.length > 0 ? `
    <section class="card">
      <div class="card-header">
        <span class="card-title">${ICONS.bell} Lembretes do Dia</span>
        <button class="card-badge" id="open-reminder-from-daily" style="border:none;cursor:pointer">+ Gerenciar</button>
      </div>
      <div class="reminder-list-card">
        ${day.reminders.map((r, i) => `
          <div class="reminder-item">
            <div class="reminder-left">
              <div class="reminder-icon-badge" style="background:${r.color || '#ec4899'}">${ICONS[r.icon] || ICONS.bell}</div>
              <div>
                <div class="reminder-text">${escapeHtml(r.text)}</div>
                ${r.time ? `<div class="reminder-time">${escapeHtml(r.time)}</div>` : ''}
              </div>
            </div>
            <button class="reminder-del" data-del-daily-rem="${i}" aria-label="Remover">${ICONS.trash}</button>
          </div>
        `).join('')}
      </div>
    </section>
  ` : '';

  return `
    ${lockToToday ? '' : `
      <div class="date-nav">
        <button id="prev-day" aria-label="Dia anterior">${ICONS.chevLeft}</button>
        <div class="date-nav-label">
          <strong>${dateLabel.main}</strong>
          <span>${dateLabel.sub}</span>
        </div>
        <button id="next-day" aria-label="Próximo dia">${ICONS.chevRight}</button>
      </div>
    `}

    <section class="hero-card">
      <div class="hero-top">
        <div>
          <p class="hero-sub">Progresso do Dia</p>
          <div class="hero-value">${stats.pct}%</div>
        </div>
        <div class="hero-water">
          <p class="hero-sub">Meta de Água</p>
          <strong>${stats.waterMl} / 2000 ml</strong>
        </div>
      </div>
      <div class="progress-track">
        <div class="progress-fill" data-target-width="${stats.pct}" style="width:${startHeroPct}%"></div>
      </div>
    </section>

    ${remindersSection}

    <section class="card">
      <div class="card-header">
        <span class="card-title">${ICONS.activity} Hábitos</span>
        <span class="card-badge ${stats.habitsOk === HABITS.length ? 'done' : ''}">${stats.habitsOk}/${HABITS.length}</span>
      </div>
      <div class="habit-grid">
        ${HABITS.map((h) => `
          <button class="pill-toggle ${day.habits[h.key] ? 'active' : ''} ${state.lastToggled === `habit:${h.key}` ? 'just-toggled' : ''}" style="--accent:${h.color}" data-habit="${h.key}">
            <span class="pill-icon">${ICONS[h.icon]}</span>
            <span>${h.label}</span>
          </button>
        `).join('')}
      </div>
    </section>

    <section class="card water-card">
      <div class="card-header">
        <span class="card-title water-title">${ICONS.droplet} Água</span>
        <span class="card-badge blue">${stats.waterMl} ml</span>
      </div>
      <div class="water-progress-track">
        <div class="water-progress-fill" data-target-width="${waterPct}" style="width:${startWaterPct}%"></div>
      </div>
      <div class="water-controls">
        <button class="water-tile" id="bottle-tap-add" aria-label="Adicionar garrafa de 250 ml">
          <span class="water-icon-circle">${ICONS.bottle}</span>
          <span class="water-tile-title">Garrafa</span>
          <span class="water-tile-meta">250 ml</span>
        </button>

        <button class="water-tile" id="cup-tap-add" aria-label="Adicionar xícara de 100 ml">
          <span class="water-icon-circle">${ICONS.cup}</span>
          <span class="water-tile-title">Xícara</span>
          <span class="water-tile-meta">100 ml</span>
        </button>
      </div>
      <div class="water-tray">
        ${stats.bottleCount === 0 && stats.cups === 0
          ? '<span class="water-tray-empty">Toque na garrafa ou xícara para adicionar</span>'
          : `
            ${Array.from({ length: stats.bottleCount }, (_, i) =>
              `<button class="water-item-btn bottle-item ${state.waterNewType === 'bottle' && i === stats.bottleCount - 1 ? 'pop-in' : ''}" data-rem-bottle title="Toque para remover garrafa">${ICONS.bottle}</button>`
            ).join('')}
            ${Array.from({ length: stats.cups }, (_, i) =>
              `<button class="water-item-btn cup-item ${state.waterNewType === 'cup' && i === stats.cups - 1 ? 'pop-in' : ''}" data-rem-cup title="Toque para remover xícara">${ICONS.cup}</button>`
            ).join('')}
          `
        }
      </div>
    </section>

    <section class="card">
      <div class="card-header">
        <span class="card-title">${ICONS.utensils} Alimentação</span>
        <span class="card-badge ${stats.comerOk ? 'done' : ''}">${stats.mealsOk}/${MEALS.length}</span>
      </div>
      <div class="meal-grid">
        ${MEALS.map((m) => `
          <button class="pill-toggle ${day.meals[m.key] ? 'active' : ''} ${state.lastToggled === `meal:${m.key}` ? 'just-toggled' : ''}" style="--accent:${m.color}" data-meal="${m.key}">
            <span class="pill-icon">${ICONS[m.icon]}</span>
            <span>${m.label}</span>
          </button>
        `).join('')}
      </div>
    </section>

    <section class="card sleep-card">
      <div class="card-header">
        <span class="card-title sleep-title">${ICONS.zzz} Noite de Sono</span>
        <span class="card-badge ${stats.sleepOk ? 'done' : ''}">
          ${stats.sleepOk ? `Meta ${formatDuration(goalMins)} atingida` : `Faltam ${formatDuration(Math.max(0, goalMins - stats.sleepMinutes))}`}
        </span>
      </div>
      <div class="sleep-main-row">
        <div>
          <div class="sleep-hours">${formatDuration(stats.sleepMinutes)}</div>
          <span class="sleep-goal-label">Mínimo diário: ${formatDuration(goalMins)}${todaySched.enabled ? ` • ${todaySched.start}–${todaySched.end}` : ' • Dia livre'}</span>
        </div>
        ${isSleepingToday
          ? `<span class="sleep-live-pill">${ICONS.zzz} Dormindo há <strong id="live-sleep-elapsed">${formatDuration(liveSleepMins)}</strong> (desde ${formatTimeShort(state.sleepState.startIso)})</span>`
          : ''}
      </div>
      ${debtInfo ? `
        <div class="sleep-debt-banner">
          <strong>Déficit de ontem: -${formatDuration(debtInfo.debtMinutes)}</strong>
          ${todaySched.enabled
            ? `Dormiu ${formatDuration(debtInfo.prevSleepMinutes)} de ${formatDuration(debtInfo.minMinutes)}. Recomendação hoje: dormir às <strong>${subtractMinutesFromHHMM(todaySched.start, debtInfo.debtMinutes)}</strong> (em vez de ${todaySched.start}).`
            : `Dormiu ${formatDuration(debtInfo.prevSleepMinutes)} de ${formatDuration(debtInfo.minMinutes)}. Hoje não há horário fixo — descanse para compensar.`}
        </div>
      ` : ''}
      <div class="sleep-progress-track">
        <div class="sleep-progress-fill ${stats.sleepOk ? 'done' : ''}" style="width:${Math.min(100, Math.round((stats.sleepMinutes / goalMins) * 100))}%"></div>
      </div>
      ${(day.sleepSessions || []).length ? `
        <div class="sleep-sessions">
          ${day.sleepSessions.map((s, idx) => `
            <div class="sleep-session-row">
              <span>${s.manual ? 'Completado' : `${formatTimeShort(s.startIso)} → ${formatTimeShort(s.endIso)}`} • <strong>${formatDuration(s.minutes)}</strong></span>
              <button class="reminder-del" data-del-sleep="${idx}" title="Remover registro" aria-label="Remover sono">${ICONS.trash}</button>
            </div>
          `).join('')}
        </div>
      ` : `
        <p style="font-size:12px;color:var(--muted)">Use o botão de <strong>Sol / Zzz</strong> no cabeçalho ao dormir e ao acordar para registrar automaticamente.</p>
      `}
      ${!stats.sleepOk ? `
        <button class="primary-cta" id="btn-complete-sleep" style="margin-top:10px;background:#4f46e5">
          ${ICONS.check} Completar ${formatDuration(goalMins)} (+${formatDuration(goalMins - stats.sleepMinutes)})
        </button>
      ` : ''}
    </section>

    <section class="card">
      <div class="card-header">
        <span class="card-title">${ICONS.sparkles} Lazer / Social</span>
        <span class="card-badge">${leisureList.filter((l) => day.leisure[l.key]).length} ativos</span>
      </div>
      <div class="leisure-grid">
        ${leisureList.map((l) => `
          <button class="leisure-pill ${day.leisure[l.key] ? 'active' : ''} ${state.lastToggled === `leisure:${l.key}` ? 'just-toggled' : ''}" style="--accent:${l.color}" data-leisure="${escapeHtml(l.key)}">
            ${ICONS[l.icon] || ICONS.sparkles}
            <span>${escapeHtml(l.label)}</span>
          </button>
        `).join('')}
        <button class="leisure-add-btn" id="btn-open-add-leisure">
          ${ICONS.plus} Adicionar
        </button>
      </div>
    </section>
  `;
}

function bindDailyEvents(lockToToday = false) {
  if (!lockToToday) {
    const prevBtn = document.getElementById('prev-day');
    const nextBtn = document.getElementById('next-day');
    if (prevBtn) prevBtn.onclick = () => shiftDay(-1);
    if (nextBtn) nextBtn.onclick = () => shiftDay(1);
  }

  const remMgr = document.getElementById('open-reminder-from-daily');
  if (remMgr) {
    remMgr.onclick = () => {
      state.modal = { type: 'day-detail', date: state.selectedDate };
      renderModal();
    };
  }

  document.querySelectorAll('[data-del-daily-rem]').forEach((btn) => {
    btn.onclick = async () => {
      const day = await getDay(state.selectedDate);
      day.reminders.splice(Number(btn.dataset.delDailyRem), 1);
      await saveDay(day);
      showToast('Lembrete excluído', 'O lembrete foi removido do dia.');
      render();
    };
  });

  document.querySelectorAll('[data-habit]').forEach((btn) => {
    btn.onclick = async () => {
      haptic(12);
      const day = await getDay(state.selectedDate);
      const key = btn.dataset.habit;
      day.habits[key] = !day.habits[key];
      state.lastToggled = `habit:${key}`;
      await saveDay(day);
      render();
    };
  });

  document.querySelectorAll('[data-meal]').forEach((btn) => {
    btn.onclick = async () => {
      haptic(10);
      const day = await getDay(state.selectedDate);
      const key = btn.dataset.meal;
      day.meals[key] = !day.meals[key];
      state.lastToggled = `meal:${key}`;
      await saveDay(day);
      render();
    };
  });

  const adjustBottle = async (delta) => {
    haptic(delta > 0 ? 15 : 8);
    const day = await getDay(state.selectedDate);
    day.bottleCount = Math.max(0, (day.bottleCount || 0) + delta);
    state.waterNewType = delta > 0 ? 'bottle' : null;
    await saveDay(day);
    render();
  };

  const adjustCup = async (delta) => {
    haptic(delta > 0 ? 12 : 8);
    const day = await getDay(state.selectedDate);
    day.cups = Math.max(0, (day.cups || 0) + delta);
    state.waterNewType = delta > 0 ? 'cup' : null;
    await saveDay(day);
    render();
  };

  document.getElementById('bottle-tap-add').onclick = () => adjustBottle(1);
  document.getElementById('cup-tap-add').onclick = () => adjustCup(1);

  document.querySelectorAll('[data-rem-bottle]').forEach((btn) => {
    btn.onclick = () => adjustBottle(-1);
  });
  document.querySelectorAll('[data-rem-cup]').forEach((btn) => {
    btn.onclick = () => adjustCup(-1);
  });

  const completeSleepBtn = document.getElementById('btn-complete-sleep');
  if (completeSleepBtn) {
    completeSleepBtn.onclick = async () => {
      const day = await getDay(state.selectedDate);
      const goalMins = getSleepGoalMinutes();
      const currentMins = (day.sleepSessions || []).reduce((acc, s) => acc + (s.minutes || 0), 0);
      const remaining = Math.max(0, goalMins - currentMins);
      if (remaining <= 0) return;
      const nowIso = new Date().toISOString();
      day.sleepSessions.push({
        startIso: nowIso,
        endIso: nowIso,
        minutes: remaining,
        manual: true
      });
      await saveDay(day);
      showToast('Sono completado', `Meta de ${formatDuration(goalMins)} registrada.`);
      render();
    };
  }

  document.querySelectorAll('[data-del-sleep]').forEach((btn) => {
    btn.onclick = async () => {
      const day = await getDay(state.selectedDate);
      day.sleepSessions.splice(Number(btn.dataset.delSleep), 1);
      await saveDay(day);
      showToast('Registro excluído', 'O registro de sono foi removido.');
      render();
    };
  });

  document.querySelectorAll('[data-leisure]').forEach((btn) => {
    btn.onclick = async () => {
      haptic(12);
      const day = await getDay(state.selectedDate);
      const key = btn.dataset.leisure;
      day.leisure[key] = !day.leisure[key];
      state.lastToggled = `leisure:${key}`;
      await saveDay(day);
      render();
    };
  });

  document.getElementById('btn-open-add-leisure').onclick = () => {
    state.modal = { type: 'add-leisure' };
    renderModal();
  };
}

function shiftDay(delta) {
  const d = parseISODate(state.selectedDate);
  d.setDate(d.getDate() + delta);
  state.selectedDate = toISODate(d);
  state.navDir = delta >= 0 ? 'next' : 'prev';
  render();
}

async function renderCalendarView() {
  const allDays = await getAllDays();
  const seg = `
    <div class="segmented">
      <button class="seg-btn ${state.calMode === 'diario' ? 'active' : ''}" data-mode="diario">Diário</button>
      <button class="seg-btn ${state.calMode === 'semanal' ? 'active' : ''}" data-mode="semanal">Semanal</button>
      <button class="seg-btn ${state.calMode === 'mensal' ? 'active' : ''}" data-mode="mensal">Mensal</button>
    </div>
  `;

  if (state.calMode === 'diario') {
    return seg + (await renderDailyView());
  }

  if (state.calMode === 'semanal') {
    return seg + renderWeeklyView(allDays);
  }

  return seg + renderMonthlyView(allDays);
}

function getCalendarFilterItems() {
  const leisureList = getAllLeisureItems();
  return [
    { key: 'water', label: 'Água', icon: 'droplet', color: '#0284c7' },
    { key: 'meals', label: 'Alimentação', icon: 'utensils', color: '#0ea5e9' },
    { key: 'sleep', label: 'Noite / Sono', icon: 'zzz', color: '#4f46e5' },
    ...HABITS.map((h) => ({ key: `habit:${h.key}`, label: h.label, icon: h.icon, color: h.color })),
    ...leisureList.map((l) => ({ key: `leisure:${l.key}`, label: l.label, icon: l.icon || 'sparkles', color: l.color })),
    { key: 'reminders', label: 'Lembretes', icon: 'bell', color: '#ec4899' }
  ];
}

function getDayFilterRatio(dayData, filter) {
  if (filter === 'all') return 1;
  if (!dayData) return 0;
  const st = calcDayStats(dayData);
  if (filter === 'water') return Math.min(1, st.waterMl / 2000);
  if (filter === 'meals') return Math.min(1, st.mealsOk / MEALS.length);
  if (filter === 'sleep') return Math.min(1, st.sleepMinutes / getSleepGoalMinutes());
  if (filter === 'reminders') return (dayData.reminders || []).length > 0 ? 1 : 0;
  if (filter.startsWith('habit:')) return dayData.habits?.[filter.slice(6)] ? 1 : 0;
  if (filter.startsWith('leisure:')) return dayData.leisure?.[filter.slice(8)] ? 1 : 0;
  return 1;
}

function dayMatchesFilter(dayData, filter) {
  return getDayFilterRatio(dayData, filter) > 0;
}

function renderCalendarFilterBar() {
  const items = getCalendarFilterItems();
  const activeItem = items.find((it) => it.key === state.calFilter);
  const loopItems = [...items, ...items, ...items];
  return `
    <div class="cal-filter-card">
      <div class="cal-filter-side">
        <span class="cal-filter-title">${activeItem ? escapeHtml(activeItem.label) : 'Filtrar por'}</span>
        ${activeItem ? '<button class="cal-filter-clear" data-cal-filter="all">Limpar</button>' : ''}
      </div>
      <div class="cal-filter-carousel" role="tablist" aria-label="Filtros do calendário">
        ${loopItems.map((f) => `
          <button class="cal-filter-icon-btn ${state.calFilter === f.key ? 'active' : ''}" style="--accent:${f.color}" data-cal-filter="${escapeHtml(f.key)}" title="${escapeHtml(f.label)}" aria-label="${escapeHtml(f.label)}">
            ${ICONS[f.icon] || ICONS.sparkles}
          </button>
        `).join('')}
      </div>
    </div>
  `;
}

function getActiveFilterMeta() {
  if (state.calFilter === 'all') return null;
  return getCalendarFilterItems().find((it) => it.key === state.calFilter) || null;
}

function renderWeeklyView(allDays) {
  const base = parseISODate(state.selectedDate);
  const start = new Date(base);
  start.setDate(base.getDate() - base.getDay()); // Domingo
  const weekNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  const monthLabel = base.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });

  const activeMeta = getActiveFilterMeta();

  const stripHtml = [];
  const allLeisure = getAllLeisureItems();
  const todayIso = toISODate(new Date());
  for (let i = 0; i < 7; i++) {
    const cur = new Date(start);
    cur.setDate(start.getDate() + i);
    const iso = toISODate(cur);
    const dayData = allDays[iso];
    const st = dayData ? calcDayStats(dayData) : { heatLevel: 0, hasAnyActivity: false };
    const firstRem = dayData && dayData.reminders.length > 0 ? dayData.reminders[0] : null;
    const isSel = iso === state.selectedDate;
    const emptyClass = !st.hasAnyActivity && !firstRem ? 'empty-day' : '';
    const ratio = getDayFilterRatio(dayData, state.calFilter);
    const matches = ratio > 0;
    const filterDim = !matches ? 'filter-dim' : '';
    const showFilterIcon = activeMeta && matches;
    const partialClass = activeMeta && matches && ratio < 1 ? 'partial-filter' : '';
    const pctStyle = activeMeta && matches ? `style="--filter-pct:${ratio.toFixed(2)}"` : '';

    stripHtml.push(`
      <button class="week-day-pill ${isSel ? 'selected' : ''} ${emptyClass} ${filterDim}" data-week-day="${iso}" data-drop-date="${iso}">
        <span class="wd-name">${weekNames[i]}</span>
        <span class="wd-circle-wrap">
          <span class="cal-day lvl-${st.heatLevel} ${st.isPerfect ? 'perfect' : ''} ${iso === todayIso ? 'today' : ''} ${partialClass}" ${pctStyle}>
            ${showFilterIcon
              ? `<span class="cal-day-filter-icon">${ICONS[activeMeta.icon] || ICONS.sparkles}</span>`
              : `<span class="cal-day-num">${cur.getDate()}</span>`}
          </span>
          ${firstRem ? `<span class="cal-rem-icon" style="--rem-color:${firstRem.color || '#ec4899'}" title="${escapeHtml(firstRem.text)}">${ICONS[firstRem.icon] || ICONS.bell}</span>` : ''}
        </span>
      </button>
    `);
  }

  const selDay = allDays[state.selectedDate] || normalizeDay(null, state.selectedDate);
  const selStats = calcDayStats(selDay);
  const selDatePt = formatDatePt(state.selectedDate);
  const leisureList = getAllLeisureItems();
  const activeLeisure = leisureList.filter((l) => selDay.leisure[l.key]);

  const timelineItems = [
    {
      cat: 'water',
      filterKey: 'water',
      label: 'Água',
      title: `${selStats.waterMl} / 2000 ml`,
      sub: `${selStats.bottleCount} garrafa(s) • ${selStats.cups} xícara(s)`,
      color: '#0284c7',
      icon: 'droplet',
      status: selStats.waterOk ? 'done' : selStats.waterMl > 0 ? 'partial' : 'empty'
    },
    ...HABITS.map((h) => ({
      cat: 'habits',
      filterKey: `habit:${h.key}`,
      label: 'Hábito',
      title: h.label,
      sub: selDay.habits[h.key] ? 'Concluído' : 'Não realizado',
      color: h.color,
      icon: h.icon,
      status: selDay.habits[h.key] ? 'done' : 'empty'
    })),
    {
      cat: 'meals',
      filterKey: 'meals',
      label: 'Comer',
      title: `Alimentação (${selStats.mealsOk}/${MEALS.length})`,
      sub: selStats.mealsOk > 0
        ? MEALS.filter((m) => selDay.meals[m.key]).map((m) => m.label).join(', ')
        : 'Nenhuma refeição registrada',
      color: '#0ea5e9',
      icon: 'utensils',
      status: selStats.comerOk ? 'done' : selStats.mealsOk > 0 ? 'partial' : 'empty'
    },
    {
      cat: 'sleep',
      filterKey: 'sleep',
      label: 'Sono',
      title: selStats.sleepMinutes > 0 ? `${formatDuration(selStats.sleepMinutes)} dormidos` : 'Sem registro de sono',
      sub: selStats.sleepOk ? `Meta de ${formatDuration(getSleepGoalMinutes())} atingida` : selStats.sleepMinutes > 0 ? `Faltam ${formatDuration(getSleepGoalMinutes() - selStats.sleepMinutes)} para ${formatDuration(getSleepGoalMinutes())}` : 'Use o botão Sol / Zzz no cabeçalho',
      color: selStats.sleepOk ? '#10b981' : '#4f46e5',
      icon: 'zzz',
      status: selStats.sleepOk ? 'done' : selStats.sleepMinutes > 0 ? 'partial' : 'empty'
    },
    {
      cat: 'leisure',
      filterKey: 'leisure',
      label: 'Lazer',
      title: activeLeisure.length ? activeLeisure.map((l) => l.label).join(', ') : 'Sem lazer marcado',
      sub: activeLeisure.length ? `${activeLeisure.length} atividade(s)` : 'Dia sem atividade social registrada',
      color: activeLeisure.length ? activeLeisure[0].color : '#94a3b8',
      icon: activeLeisure.length ? activeLeisure[0].icon : 'sparkles',
      multiIcons: activeLeisure.slice(0, 3).map((l) => ({ icon: l.icon, color: l.color })),
      status: activeLeisure.length ? 'done' : 'empty'
    },
    ...selDay.reminders.map((r) => ({
      cat: 'reminders',
      filterKey: 'reminders',
      label: r.time || 'Nota',
      title: r.text,
      sub: 'Lembrete do dia',
      color: r.color || '#ec4899',
      icon: r.icon || 'bell',
      status: 'done'
    }))
  ];

  const visibleTimelineItems = state.calFilter === 'all'
    ? timelineItems
    : state.calFilter.startsWith('leisure:')
      ? timelineItems.filter((it) => it.cat === 'leisure')
      : timelineItems.filter((it) => it.filterKey === state.calFilter);

  const isCompletelyEmpty = !selStats.hasAnyActivity && selDay.reminders.length === 0;
  const filterClass = activeMeta
    ? `has-cal-filter ${activeMeta.color === '#0f172a' ? 'is-black-filter' : ''}`
    : '';
  const filterStyle = activeMeta ? `style="--cal-accent:${activeMeta.color}"` : '';
  const animClass = state.filterJustChanged ? 'cal-filter-anim' : '';

  return `
    <div class="week-strip-card ${filterClass} ${animClass}" ${filterStyle}>
      <div class="week-strip-header">
        <span class="week-month-pill">${monthLabel}</span>
        <div class="week-nav-btns">
          <button id="prev-week" aria-label="Semana anterior">${ICONS.chevLeft}</button>
          <button id="next-week" aria-label="Próxima semana">${ICONS.chevRight}</button>
        </div>
      </div>
      <div class="week-strip">${stripHtml.join('')}</div>
    </div>

    ${renderCalendarFilterBar()}

    <section class="card">
      <div class="timeline-header">
        <div>
          <strong style="font-size:15px;text-transform:capitalize">${selDatePt.main}</strong>
          <p style="font-size:11px;color:var(--muted);text-transform:capitalize">${selDatePt.sub}</p>
        </div>
        <button class="card-badge" id="btn-week-open-daily" style="border:none;cursor:pointer">
          ${selStats.pct}% • Editar
        </button>
      </div>

      ${isCompletelyEmpty ? `
        <div class="week-empty-state">
          <p>Nenhuma informação registrada neste dia ainda.</p>
          <button class="secondary-cta" id="btn-empty-start-day">Registrar neste dia</button>
        </div>
      ` : ''}

      <div class="timeline-list ${animClass}" style="margin-top:${isCompletelyEmpty ? '12px' : '0'}">
        ${visibleTimelineItems.length ? visibleTimelineItems.map((it) => `
          <div class="timeline-row" style="--node-color:${it.color}">
            <div class="tl-label">${escapeHtml(it.label)}</div>
            <div class="tl-rail">
              <div class="tl-node ${it.status}">
                ${it.status === 'done' ? ICONS.check : ''}
              </div>
              <div class="tl-line ${it.status === 'done' ? 'done' : ''}"></div>
            </div>
            <div class="tl-card ${it.status === 'done' ? 'done' : ''} ${it.status === 'empty' ? 'empty-muted' : ''}">
              <div style="min-width:0">
                <div class="tl-title">${escapeHtml(it.title)}</div>
                <div class="tl-sub">${escapeHtml(it.sub)}</div>
              </div>
              ${it.multiIcons && it.multiIcons.length
                ? `<div class="tl-multi-icons">${it.multiIcons.map((mi) => `<div class="tl-icon-chip" style="--node-color:${mi.color}">${ICONS[mi.icon] || ICONS.sparkles}</div>`).join('')}</div>`
                : `<div class="tl-icon-chip">${ICONS[it.icon] || ICONS.bell}</div>`}
            </div>
          </div>
        `).join('') : '<p style="font-size:12px;color:var(--muted);padding:8px 0">Nenhum item neste filtro para o dia selecionado.</p>'}
      </div>
    </section>
  `;
}

function renderUpcomingReminders(allDays, todayIso) {
  const todayDate = parseISODate(todayIso);
  const currentMonthKey = state.selectedDate.slice(0, 7);
  const weekAbbr = ['dom', 'seg', 'ter', 'qua', 'qui', 'sex', 'sáb'];
  const monthAbbr = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

  const items = [];
  for (const [dateStr, day] of Object.entries(allDays)) {
    if (dateStr < todayIso || !day.reminders || !day.reminders.length) continue;
    const d = parseISODate(dateStr);
    const diffDays = Math.round((d - todayDate) / 86400000);
    day.reminders.forEach((rem) => {
      items.push({ dateStr, rem, d, diffDays });
    });
  }

  items.sort((a, b) => {
    if (a.dateStr !== b.dateStr) return a.dateStr.localeCompare(b.dateStr);
    const ta = a.rem.time || '99:99';
    const tb = b.rem.time || '99:99';
    return ta.localeCompare(tb);
  });

  if (!items.length) {
    return `
      <section class="upcoming-card">
        <div class="upcoming-title">
          <span>Próximos lembretes</span>
          <span class="card-badge">0</span>
        </div>
        <p class="upcoming-empty">Nenhum lembrete futuro agendado. Toque em um dia acima para adicionar.</p>
      </section>
    `;
  }

  const hojeItems = items.filter((it) => it.diffDays === 0);
  const next30Items = items.filter((it) => it.diffDays >= 1 && it.diffDays <= 30);
  const futureItems = items.filter((it) => it.diffDays > 30);

  const buildTimelineRows = (list, alwaysShowMonth = false) => {
    let prevDate = null;
    return list.map(({ dateStr, rem, d, diffDays }) => {
      const isFirstOfDay = dateStr !== prevDate;
      prevDate = dateStr;

      const showMonth = alwaysShowMonth || dateStr.slice(0, 7) !== currentMonthKey;
      const rightMeta = rem.time
        ? rem.time
        : diffDays === 1
          ? 'Amanhã'
          : `em ${diffDays}d`;

      const color = rem.color || '#2563eb';
      const iconSvg = ICONS[rem.icon] || ICONS.bell;

      return `
        <div class="upcoming-row" style="--up-color:${color}">
          <div class="upcoming-date">
            ${isFirstOfDay ? `
              <strong>${String(d.getDate()).padStart(2, '0')}</strong>
              <span>${weekAbbr[d.getDay()]}</span>
              ${showMonth ? `<span class="up-mon">${monthAbbr[d.getMonth()]}</span>` : ''}
            ` : ''}
          </div>
          <div class="upcoming-rail">
            <span class="upcoming-dot"></span>
          </div>
          <button class="upcoming-pill" data-jump-reminder="${dateStr}">
            <span class="upcoming-pill-left">
              <span class="upcoming-pill-icon">${iconSvg}</span>
              <span class="upcoming-pill-text">${escapeHtml(rem.text)}</span>
            </span>
            <span class="upcoming-pill-meta">${escapeHtml(rightMeta)}</span>
          </button>
        </div>
      `;
    }).join('');
  };

  const hojeHtml = hojeItems.length ? `
    <div class="upcoming-hoje-heading">Hoje</div>
    <div class="upcoming-hoje-list">
      ${hojeItems.map(({ dateStr, rem }) => {
        const color = rem.color || '#2563eb';
        const iconSvg = ICONS[rem.icon] || ICONS.bell;
        return `
          <button class="upcoming-pill" style="--up-color:${color}" data-jump-reminder="${dateStr}">
            <span class="upcoming-pill-left">
              <span class="upcoming-pill-icon">${iconSvg}</span>
              <span class="upcoming-pill-text">${escapeHtml(rem.text)}</span>
            </span>
            <span class="upcoming-pill-meta">${escapeHtml(rem.time || 'Hoje')}</span>
          </button>
        `;
      }).join('')}
    </div>
  ` : '';

  const next30Html = next30Items.length ? `
    ${hojeItems.length ? '<div class="upcoming-section-label">Próximos 30 dias</div>' : ''}
    <div class="upcoming-list">${buildTimelineRows(next30Items)}</div>
  ` : (!hojeItems.length ? '<p class="upcoming-empty">Nenhum lembrete nos próximos 30 dias.</p>' : '');

  const futureHtml = futureItems.length ? `
    ${state.showAllReminders ? `
      <div class="upcoming-section-label">Próximos meses</div>
      <div class="upcoming-list">${buildTimelineRows(futureItems, true)}</div>
      <button class="upcoming-toggle-btn" id="btn-toggle-more-rems">Fechar lembretes</button>
    ` : `
      <button class="upcoming-toggle-btn" id="btn-toggle-more-rems">
        ${ICONS.plus} Abrir mais lembretes (${futureItems.length})
      </button>
    `}
  ` : '';

  return `
    <section class="upcoming-card">
      <div class="upcoming-title">
        <span>Próximos lembretes</span>
        <span class="card-badge">${items.length}</span>
      </div>
      ${hojeHtml}
      ${next30Html}
      ${futureHtml}
    </section>
  `;
}

function renderMonthlyView(allDays) {
  const ref = parseISODate(state.selectedDate);
  const year = ref.getFullYear();
  const month = ref.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const monthLabel = ref.toLocaleDateString('pt-BR', { month: 'long', year: 'numeric' });
  const todayIso = toISODate(new Date());
  const activeMeta = getActiveFilterMeta();

  const cells = [];
  const totalSlots = Math.ceil((firstDay + daysInMonth) / 7) * 7;

  const pushDayCell = (cellDate, isOtherMonth) => {
    const iso = toISODate(cellDate);
    const day = allDays[iso];
    const st = day ? calcDayStats(day) : { heatLevel: 0 };
    const firstRem = day && day.reminders.length > 0 ? day.reminders[0] : null;
    const classes = [
      'cal-day',
      isOtherMonth ? 'other-month' : `lvl-${st.heatLevel}`,
      !isOtherMonth && st.isPerfect ? 'perfect' : '',
      iso === todayIso ? 'today' : ''
    ].filter(Boolean).join(' ');

    const ratio = !isOtherMonth ? getDayFilterRatio(day, state.calFilter) : 0;
    const matches = !isOtherMonth && ratio > 0;
    const filterDim = !isOtherMonth && !matches ? 'filter-dim' : '';
    const showFilterIcon = activeMeta && matches;
    const partialClass = activeMeta && matches && ratio < 1 ? 'partial-filter' : '';
    const pctStyle = activeMeta && matches ? `style="--filter-pct:${ratio.toFixed(2)}"` : '';

    cells.push(`
      <div class="cal-day-wrap ${filterDim}" data-drop-date="${iso}">
        <button class="${classes} ${partialClass}" ${pctStyle} data-month-day="${iso}">
          ${showFilterIcon
            ? `<span class="cal-day-filter-icon">${ICONS[activeMeta.icon] || ICONS.sparkles}</span>`
            : `<span class="cal-day-num">${cellDate.getDate()}</span>`}
        </button>
        ${firstRem ? `<span class="cal-rem-icon" style="--rem-color:${firstRem.color || '#ec4899'}" title="${escapeHtml(firstRem.text)}">${ICONS[firstRem.icon] || ICONS.bell}</span>` : ''}
      </div>
    `);
  };

  // Previous month leading days
  for (let i = firstDay; i > 0; i--) {
    pushDayCell(new Date(year, month, 1 - i), true);
  }
  // Current month days
  for (let d = 1; d <= daysInMonth; d++) {
    pushDayCell(new Date(year, month, d), false);
  }
  // Next month trailing days
  const trailing = totalSlots - (firstDay + daysInMonth);
  for (let d = 1; d <= trailing; d++) {
    pushDayCell(new Date(year, month + 1, d), true);
  }

  const filterClass = activeMeta
    ? `has-cal-filter ${activeMeta.color === '#0f172a' ? 'is-black-filter' : ''}`
    : '';
  const filterStyle = activeMeta ? `style="--cal-accent:${activeMeta.color}"` : '';
  const animClass = state.filterJustChanged ? 'cal-filter-anim' : '';

  return `
    <div class="month-card ${filterClass} ${animClass}" ${filterStyle}>
      <div class="month-title-bar">
        <button class="month-nav-btn" id="prev-month" aria-label="Mês anterior">${ICONS.chevLeft}</button>
        <div class="month-title-text">${monthLabel}</div>
        <button class="month-nav-btn" id="next-month" aria-label="Próximo mês">${ICONS.chevRight}</button>
      </div>

      <div class="calendar-grid">
        <div class="cal-weekday">Dom</div>
        <div class="cal-weekday">Seg</div>
        <div class="cal-weekday">Ter</div>
        <div class="cal-weekday">Qua</div>
        <div class="cal-weekday">Qui</div>
        <div class="cal-weekday">Sex</div>
        <div class="cal-weekday">Sáb</div>
        ${cells.join('')}
      </div>

      <div class="heatmap-legend">
        <span>Menos</span>
        <span class="legend-swatch l0"></span>
        <span class="legend-swatch l1"></span>
        <span class="legend-swatch l2"></span>
        <span class="legend-swatch l3"></span>
        <span class="legend-swatch l4"></span>
        <span>Mais</span>
      </div>
    </div>

    ${renderCalendarFilterBar()}
    ${renderUpcomingReminders(allDays, todayIso)}
  `;
}

function bindCalendarEvents() {
  document.querySelectorAll('[data-mode]').forEach((btn) => {
    btn.onclick = () => {
      haptic(8);
      state.calMode = btn.dataset.mode;
      state.animateView = true;
      render();
    };
  });

  const carousel = document.querySelector('.cal-filter-carousel');
  if (carousel) {
    const setWidth = carousel.scrollWidth / 3;
    if (typeof state.filterScrollLeft === 'number') {
      carousel.scrollLeft = state.filterScrollLeft;
    } else if (setWidth > 0) {
      carousel.scrollLeft = setWidth;
      state.filterScrollLeft = setWidth;
    }
    carousel.addEventListener('scroll', () => {
      const sw = carousel.scrollWidth / 3;
      if (sw <= 0) return;
      if (carousel.scrollLeft < sw * 0.5) {
        carousel.scrollLeft += sw;
      } else if (carousel.scrollLeft >= sw * 1.5) {
        carousel.scrollLeft -= sw;
      }
      state.filterScrollLeft = carousel.scrollLeft;
    }, { passive: true });
  }

  document.querySelectorAll('[data-cal-filter]').forEach((btn) => {
    btn.onclick = () => {
      haptic(8);
      const curCarousel = document.querySelector('.cal-filter-carousel');
      state.filterScrollLeft = curCarousel ? curCarousel.scrollLeft : 0;
      const next = btn.dataset.calFilter;
      state.calFilter = state.calFilter === next ? 'all' : next;
      state.filterJustChanged = true;
      render().then(() => { state.filterJustChanged = false; });
    };
  });

  if (state.calMode === 'diario') {
    bindDailyEvents();
    return;
  }

  if (state.calMode === 'semanal') {
    document.querySelectorAll('[data-week-day]').forEach((btn) => {
      btn.onclick = () => {
        state.selectedDate = btn.dataset.weekDay;
        render();
      };
    });
    document.getElementById('prev-week').onclick = () => shiftDay(-7);
    document.getElementById('next-week').onclick = () => shiftDay(7);

    const openDaily = () => {
      state.calMode = 'diario';
      state.animateView = true;
      render();
    };
    const editBtn = document.getElementById('btn-week-open-daily');
    if (editBtn) editBtn.onclick = openDaily;
    const emptyBtn = document.getElementById('btn-empty-start-day');
    if (emptyBtn) emptyBtn.onclick = openDaily;
    const toggleMoreBtn = document.getElementById('btn-toggle-more-rems');
  if (toggleMoreBtn) {
    toggleMoreBtn.onclick = () => {
      haptic(8);
      state.showAllReminders = !state.showAllReminders;
      render();
    };
  }

  document.querySelectorAll('[data-jump-reminder]').forEach((el) => {
    el.onclick = () => {
      haptic(10);
      const target = el.dataset.jumpReminder;
      state.selectedDate = target;
      state.animateView = true;
      state.modal = { type: 'day-detail', date: target, showRemForm: false };
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
  });
    return;
  }

  // Mensal
  document.querySelectorAll('[data-month-day]').forEach((el) => {
    el.onclick = () => {
      state.selectedDate = el.dataset.monthDay;
      state.modal = { type: 'day-detail', date: el.dataset.monthDay, showRemForm: false };
      render();
    };
  });

  const prevM = document.getElementById('prev-month');
  const nextM = document.getElementById('next-month');
  if (prevM && nextM) {
    prevM.onclick = () => {
      const d = parseISODate(state.selectedDate);
      d.setDate(1);
      d.setMonth(d.getMonth() - 1);
      state.selectedDate = toISODate(d);
      state.navDir = 'prev';
      render();
    };
    nextM.onclick = () => {
      const d = parseISODate(state.selectedDate);
      d.setDate(1);
      d.setMonth(d.getMonth() + 1);
      state.selectedDate = toISODate(d);
      state.navDir = 'next';
      render();
    };
  }

  const toggleMoreBtn = document.getElementById('btn-toggle-more-rems');
  if (toggleMoreBtn) {
    toggleMoreBtn.onclick = () => {
      haptic(8);
      state.showAllReminders = !state.showAllReminders;
      render();
    };
  }

  document.querySelectorAll('[data-jump-reminder]').forEach((el) => {
    el.onclick = () => {
      haptic(10);
      const target = el.dataset.jumpReminder;
      state.selectedDate = target;
      state.animateView = true;
      state.modal = { type: 'day-detail', date: target, showRemForm: false };
      render();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
  });
}

async function renderAreasView() {
  const cards = await Promise.all(
    AREAS.map(async (name) => {
      const area = await getArea(name);
      return `
        <section class="card">
          <div class="card-header">
            <span class="card-title">${name}</span>
            <span class="card-badge">${area.items.filter((i) => i.done).length}/${area.items.length}</span>
          </div>
          <div class="check-list">
            ${area.items.map((item, idx) => `
              <button class="area-item-btn ${item.done ? 'done' : ''}" data-area="${name}" data-idx="${idx}">
                <span>${escapeHtml(item.text)}</span>
                ${item.done ? ICONS.check : ''}
              </button>
            `).join('')}
          </div>
          <div style="display:flex;gap:8px;margin-top:10px">
            <input type="text" class="field-input" placeholder="Nova tarefa em ${name}..." data-input-area="${name}" />
            <button class="leisure-pill active" style="--accent:#0f172a" data-add-area="${name}">${ICONS.plus}</button>
          </div>
        </section>
      `;
    })
  );
  return cards.join('');
}

function bindAreasEvents() {
  document.querySelectorAll('[data-area]').forEach((btn) => {
    btn.onclick = async () => {
      const area = await getArea(btn.dataset.area);
      const idx = Number(btn.dataset.idx);
      area.items[idx].done = !area.items[idx].done;
      await saveArea(area);
      render();
    };
  });

  document.querySelectorAll('[data-add-area]').forEach((btn) => {
    btn.onclick = async () => {
      const name = btn.dataset.addArea;
      const input = document.querySelector(`[data-input-area="${name}"]`);
      const text = input.value.trim();
      if (!text) return;
      const area = await getArea(name);
      area.items.push({ text, done: false });
      await saveArea(area);
      showToast('Item adicionado', `"${text}" salvo em ${name}.`);
      render();
    };
  });
}

/* Modals (Add custom leisure & Monthly Day Detail / Reminders) */
let draftLeisureIcon = LEISURE_ICON_CHOICES[0];
let draftLeisureColor = COLOR_CHOICES[1];
let draftRemIcon = REMINDER_ICON_CHOICES[0];
let draftRemColor = COLOR_CHOICES[0];

function getFluidThemeByHour(hour = new Date().getHours()) {
  if (hour >= 5 && hour < 15) return 'dia';
  if (hour >= 15 && hour < 19) return 'tarde';
  return 'noite';
}

function getEffectiveTheme() {
  if (state.themeMode === 'fluid') return getFluidThemeByHour();
  return state.themeMode || 'dia';
}

let starRafId = null;
let starParticles = [];

function spawnStar(w, h, randomProgress = false) {
  const angle = -Math.PI / 2 + (Math.random() - 0.5) * 1.1; // suave para cima/diagonal
  const speed = 0.08 + Math.random() * 0.16;
  const maxLife = 420 + Math.random() * 540; // ~7s a 16s a 60fps
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    r: 0.8 + Math.random() * 1.5,
    peak: 0.35 + Math.random() * 0.6,
    life: randomProgress ? Math.random() * maxLife : 0,
    maxLife
  };
}

function syncStarlight(theme) {
  const shouldRun = theme === 'dark' || theme === 'noite';
  let canvas = document.getElementById('starlight-canvas');

  if (!shouldRun) {
    if (starRafId) {
      cancelAnimationFrame(starRafId);
      starRafId = null;
    }
    return;
  }

  if (!canvas) {
    canvas = document.createElement('canvas');
    canvas.id = 'starlight-canvas';
    document.body.prepend(canvas);
  }

  if (starRafId) return;

  const ctx = canvas.getContext('2d');
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };
  resize();
  window.addEventListener('resize', resize);

  const targetCount = 34 + Math.floor(Math.random() * 14);
  starParticles = Array.from({ length: targetCount }, () =>
    spawnStar(window.innerWidth, window.innerHeight, true)
  );

  const tick = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    ctx.clearRect(0, 0, w, h);

    for (let i = 0; i < starParticles.length; i++) {
      const s = starParticles[i];
      s.life += 1;
      s.x += s.vx;
      s.y += s.vy;

      if (s.life >= s.maxLife) {
        starParticles[i] = spawnStar(w, h, false);
        continue;
      }

      const progress = s.life / s.maxLife;
      const alpha = Math.sin(progress * Math.PI) * s.peak;
      if (alpha <= 0.01) continue;

      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(248, 250, 252, ${alpha.toFixed(3)})`;
      if (s.r > 1.7) {
        ctx.shadowBlur = 6;
        ctx.shadowColor = `rgba(224, 242, 254, ${(alpha * 0.7).toFixed(3)})`;
      } else {
        ctx.shadowBlur = 0;
      }
      ctx.fill();
    }

    starRafId = requestAnimationFrame(tick);
  };

  starRafId = requestAnimationFrame(tick);
}

function setThemeInstant(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  const metaColorMap = {
    light: '#f4f6fb',
    dark: '#0b1120',
    dia: '#f0f7ff',
    tarde: '#fff7ed',
    noite: '#070b19'
  };
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', metaColorMap[theme] || '#f4f6fb');
  syncStarlight(theme);
}

function triggerThemeMorph(fromTheme, toTheme) {
  setThemeInstant(fromTheme);
  document.documentElement.classList.add('theme-transitioning');

  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      setThemeInstant(toTheme);
      localStorage.setItem(LAST_SEEN_THEME_KEY, toTheme);
    });
  });

  setTimeout(() => {
    document.documentElement.classList.remove('theme-transitioning');
  }, 850);
}

function applyTheme(allowTransition = false) {
  const targetTheme = getEffectiveTheme();
  const lastSeen = localStorage.getItem(LAST_SEEN_THEME_KEY);

  if (allowTransition && lastSeen && lastSeen !== targetTheme) {
    triggerThemeMorph(lastSeen, targetTheme);
    return;
  }

  localStorage.setItem(LAST_SEEN_THEME_KEY, targetTheme);
  setThemeInstant(targetTheme);
}

async function renderConfigView() {
  const nativeLN = getNativeLocalNotifications();
  if (nativeLN && !state.nativeNotifPermChecked) {
    state.nativeNotifPermChecked = true;
    try {
      const res = await nativeLN.checkPermissions();
      state.nativeNotifPerm = res?.display === 'granted' ? 'granted' : res?.display === 'denied' ? 'denied' : 'default';
    } catch {}
  }

  const perm = nativeLN
    ? (state.nativeNotifPerm || 'default')
    : ('Notification' in window ? Notification.permission : 'unsupported');
  const log = getNotifLog();
  const effective = getEffectiveTheme();
  const isFluid = state.themeMode === 'fluid';

  return `
    <section class="card">
      <div class="card-header">
        <span class="card-title">${ICONS.sun} Aparência e Tema</span>
        <button class="config-fluid-btn ${isFluid ? 'active' : ''}" id="cfg-toggle-fluid" type="button" title="Modo Fluido: ${isFluid ? 'Ativado' : 'Desativado'}" aria-label="Modo Fluido: ${isFluid ? 'Ativado' : 'Desativado'}">
          ${ICONS.sparkles}
          <span class="fluid-label">Fluido<span class="fluid-state">: ${isFluid ? 'Ativado' : 'Desativado'}</span></span>
        </button>
      </div>

      <div class="config-mode-grid">
        <button class="config-mode-btn ${effective === 'dia' ? 'active' : ''}" data-theme-mode="dia" ${isFluid ? 'disabled' : ''}>
          ${ICONS.sun}
          <span>Dia</span>
        </button>
        <button class="config-mode-btn ${effective === 'tarde' ? 'active' : ''}" data-theme-mode="tarde" ${isFluid ? 'disabled' : ''}>
          ${ICONS.sun}
          <span>Tarde</span>
        </button>
        <button class="config-mode-btn ${effective === 'noite' ? 'active' : ''}" data-theme-mode="noite" ${isFluid ? 'disabled' : ''}>
          ${ICONS.moon}
          <span>Noite</span>
        </button>
      </div>

      <p style="font-size:11.5px;color:var(--muted);margin-top:8px">
        ${isFluid
          ? 'Modo <strong>Fluido</strong> ativado: o tema muda automaticamente conforme o horário do dia. Desative para escolher manualmente.'
          : 'Modo <strong>Fluido</strong> desativado: escolha livremente entre Dia, Tarde ou Noite.'}
      </p>
    </section>

    <section class="card">
      <div class="card-header">
        <span class="card-title">${ICONS.zzz} Horário e Meta de Sono</span>
        <span class="card-badge">${formatDuration(getSleepConfig().minMinutes)} mín.</span>
      </div>
      <p style="font-size:12px;color:var(--muted);margin-bottom:10px">
        ${(() => {
          const sc = getSleepConfig();
          const modeLabel = sc.mode === 'daily' ? 'Todos os dias' : sc.mode === 'weekdays' ? 'Dias úteis (Seg–Sex)' : 'Personalizado por dia';
          return `${modeLabel}${sc.mode !== 'custom' ? ` • ${sc.start} às ${sc.end}` : ''}`;
        })()}
      </p>
      <button class="secondary-cta" id="cfg-edit-sleep" style="width:100%">Configurar horário e meta de sono</button>
    </section>

    <section class="card">
      <div class="card-header">
        <span class="card-title">${ICONS.bell} Notificações</span>
        <span class="card-badge ${perm === 'granted' ? 'done' : ''}">${perm === 'granted' ? 'Ativas' : perm === 'denied' ? 'Bloqueadas' : 'Pendente'}</span>
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-bottom:12px">
        ${perm === 'granted'
          ? '<span class="card-badge done">Notificações do aparelho ativas</span>'
          : perm === 'denied'
            ? '<span class="card-badge" style="color:#b91c1c;background:#fee2e2">Permissão bloqueada (verifique nas configs do aparelho)</span>'
            : '<button class="primary-cta blue" id="cfg-req-notif-perm">Ativar notificações do aparelho</button>'}
        <button class="secondary-cta" id="cfg-test-notif">Testar notificação</button>
      </div>

      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:6px">
        <label class="field-label" style="margin:0">Agenda diária automática (toque para editar)</label>
        <button class="card-badge" id="cfg-add-notif-rule" style="border:none;cursor:pointer">+ Nova</button>
      </div>
      <div class="notif-schedule-grid" style="margin-bottom:12px">
        ${getNotifRules().map((r) => `
          <button class="notif-sched-chip interactive ${r.enabled ? '' : 'disabled'}" data-edit-notif-rule="${escapeHtml(r.id)}">
            <span>${escapeHtml(r.title)}</span>
            <span>${escapeHtml(formatRuleTimingBadge(r))}</span>
          </button>
        `).join('')}
      </div>

      <label class="field-label">Alertas recentes (${log.length})</label>
      ${log.length ? `
        <div class="reminder-list-card">
          ${log.slice(0, 10).map((n) => `
            <div class="notif-row ${n.read ? '' : 'unread'}">
              <div class="notif-row-head">
                <span class="notif-row-title">${escapeHtml(n.title)}</span>
                <span class="notif-row-time">${formatTimeShort(n.ts)}</span>
              </div>
              <div class="notif-row-body">${escapeHtml(n.body)}</div>
            </div>
          `).join('')}
        </div>
      ` : '<p style="font-size:12px;color:var(--muted)">Nenhum alerta disparado ainda.</p>'}
    </section>

    <section class="card">
      <div class="card-header">
        <span class="card-title">${ICONS.bookmark} Backup e Dados</span>
        <span class="card-badge">v${APP_VERSION}</span>
      </div>
      <p style="font-size:12px;color:var(--muted);margin-bottom:10px">
        Seus registros são salvos localmente no aparelho. Exporte um backup caso mude de aparelho ou navegador.
      </p>
      <div style="display:flex;gap:8px;flex-wrap:wrap">
        <button class="secondary-cta" id="cfg-export-backup">Exportar backup</button>
        <button class="secondary-cta" id="cfg-import-backup">Restaurar backup</button>
        <input type="file" id="cfg-import-file" accept=".json,application/json" style="display:none" />
      </div>
    </section>
  `;
}

function bindConfigEvents() {
  const fluidBtn = document.getElementById('cfg-toggle-fluid');
  if (fluidBtn) {
    fluidBtn.onclick = () => {
      haptic(8);
      if (state.themeMode === 'fluid') {
        state.themeMode = getFluidThemeByHour();
      } else {
        state.themeMode = 'fluid';
      }
      localStorage.setItem(THEME_MODE_KEY, state.themeMode);
      applyTheme(true);
      render();
    };
  }

  document.querySelectorAll('[data-theme-mode]').forEach((btn) => {
    btn.onclick = () => {
      if (state.themeMode === 'fluid') return;
      haptic(8);
      state.themeMode = btn.dataset.themeMode;
      localStorage.setItem(THEME_MODE_KEY, state.themeMode);
      applyTheme(true);
      render();
    };
  });

  const editSleepBtn = document.getElementById('cfg-edit-sleep');
  if (editSleepBtn) {
    editSleepBtn.onclick = () => {
      haptic(8);
      state.modal = { type: 'sleep-schedule' };
      renderModal();
    };
  }

  const reqBtn = document.getElementById('cfg-req-notif-perm');
  if (reqBtn) {
    reqBtn.onclick = async () => {
      const ln = getNativeLocalNotifications();
      if (ln) {
        const res = await ln.requestPermissions();
        state.nativeNotifPerm = res?.display === 'granted' ? 'granted' : res?.display === 'denied' ? 'denied' : 'default';
        if (state.nativeNotifPerm === 'granted') {
          await syncNativeScheduledNotifications();
        }
      } else if ('Notification' in window) {
        await Notification.requestPermission();
      }
      render();
    };
  }

  const testBtn = document.getElementById('cfg-test-notif');
  if (testBtn) {
    testBtn.onclick = async () => {
      const ln = getNativeLocalNotifications();
      if (ln && state.nativeNotifPerm !== 'granted') {
        const res = await ln.requestPermissions();
        state.nativeNotifPerm = res?.display === 'granted' ? 'granted' : 'denied';
      } else if (!ln && 'Notification' in window && Notification.permission === 'default') {
        await Notification.requestPermission();
      }
      pushNotification({
        id: `test-${Date.now()}`,
        title: 'Teste de Notificação',
        body: 'Tudo funcionando localmente no seu aparelho (mesmo offline).',
        force: true
      });
      render();
    };
  }

  document.querySelectorAll('[data-edit-notif-rule]').forEach((btn) => {
    btn.onclick = () => {
      haptic(8);
      state.modal = { type: 'edit-notif-rule', ruleId: btn.dataset.editNotifRule };
      renderModal();
    };
  });

  const addNotifRuleBtn = document.getElementById('cfg-add-notif-rule');
  if (addNotifRuleBtn) {
    addNotifRuleBtn.onclick = () => {
      haptic(8);
      state.modal = { type: 'edit-notif-rule', ruleId: null };
      renderModal();
    };
  }

  const exportBtn = document.getElementById('cfg-export-backup');
  if (exportBtn) {
    exportBtn.onclick = async () => {
      const allDays = await getAllDays();
      const areaEntries = {};
      for (const name of AREAS) {
        areaEntries[name] = await getArea(name);
      }
      const payload = {
        exportedAt: new Date().toISOString(),
        days: allDays,
        areas: areaEntries,
        notifRules: getNotifRules(),
        themeMode: state.themeMode
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `pessoalagender-backup-${toISODate(new Date())}.json`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Backup exportado', 'Arquivo JSON salvo com seus dados.');
    };
  }

  const importBtn = document.getElementById('cfg-import-backup');
  const importFile = document.getElementById('cfg-import-file');
  if (importBtn && importFile) {
    importBtn.onclick = () => importFile.click();
    importFile.onchange = async () => {
      const file = importFile.files?.[0];
      if (!file) return;
      try {
        const data = JSON.parse(await file.text());
        if (data.days && typeof data.days === 'object') {
          for (const d of Object.values(data.days)) {
            if (d?.date) await saveDay(d);
          }
        }
        if (data.areas && typeof data.areas === 'object') {
          for (const [name, areaObj] of Object.entries(data.areas)) {
            if (areaObj) await saveArea({ ...areaObj, name });
          }
        }
        if (Array.isArray(data.notifRules)) saveNotifRules(data.notifRules);
        showToast('Backup restaurado', 'Todos os seus registros foram importados.');
        render();
      } catch {
        showToast('Erro no backup', 'Arquivo JSON inválido.');
      }
    };
  }
}

async function renderModal() {
  let container = document.getElementById('modal-root');
  if (!container) {
    container = document.createElement('div');
    container.id = 'modal-root';
    container.className = 'modal-root';
    document.body.appendChild(container);
  }

  if (!state.modal) {
    container.innerHTML = '';
    container.classList.remove('no-anim');
    return;
  }

  const alreadyOpen = !!container.querySelector('.modal-backdrop');
  container.classList.toggle('no-anim', alreadyOpen);

  if (state.modal.type === 'add-leisure') {
    const activeItems = getAllLeisureItems();
    container.innerHTML = `
      <div class="modal-backdrop" id="modal-backdrop">
        <div class="modal-sheet">
          <div class="modal-header">
            <h2 class="modal-title">Gerenciar Lazer / Social</h2>
            <button class="modal-close" id="modal-close">${ICONS.x}</button>
          </div>
          ${activeItems.length ? `
            <div>
              <label class="field-label">Ativos (toque para remover)</label>
              <div class="reminder-list-card">
                ${activeItems.map((item) => `
                  <div class="reminder-item" style="align-items:center">
                    <div class="reminder-left" style="align-items:center">
                      <div class="reminder-icon-badge" style="background:${item.color}">${ICONS[item.icon] || ICONS.sparkles}</div>
                      <div class="reminder-text">${escapeHtml(item.label)}</div>
                    </div>
                    <button class="reminder-del" data-remove-leisure="${escapeHtml(item.key)}" aria-label="Remover ${escapeHtml(item.label)}">${ICONS.trash}</button>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}
          <div style="border-top:${activeItems.length ? '1px solid var(--border)' : 'none'};padding-top:${activeItems.length ? '12px' : '0'};display:flex;flex-direction:column;gap:12px">
            <div>
              <label class="field-label">Novo botão</label>
              <input class="field-input" id="leisure-name-input" placeholder="Ex.: Bike, Cinema, Trilha..." maxlength="20" />
            </div>
            <div>
              <label class="field-label">Escolha um ícone</label>
              <div class="icon-picker-grid">
                ${LEISURE_ICON_CHOICES.map((ic) => `
                  <button class="icon-pick-btn ${draftLeisureIcon === ic ? 'selected' : ''}" data-pick-l-icon="${ic}">
                    ${ICONS[ic]}
                  </button>
                `).join('')}
              </div>
            </div>
            <div>
              <label class="field-label">Cor do botão</label>
              <div class="color-picker-row">
                ${COLOR_CHOICES.map((c) => `
                  <button class="color-swatch ${draftLeisureColor === c ? 'selected' : ''}" style="background:${c}" data-pick-l-color="${c}"></button>
                `).join('')}
              </div>
            </div>
            <button class="primary-cta" id="save-new-leisure">Adicionar botão</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById('modal-backdrop').onclick = (e) => {
      if (e.target.id === 'modal-backdrop') { state.modal = null; renderModal(); }
    };
    document.getElementById('modal-close').onclick = () => { state.modal = null; renderModal(); };
    document.querySelectorAll('[data-remove-leisure]').forEach((btn) => {
      btn.onclick = async () => {
        const key = btn.dataset.removeLeisure;
        const isDefault = DEFAULT_LEISURE.some((d) => d.key === key);
        if (isDefault) {
          if (!state.hiddenDefaultLeisure.includes(key)) {
            state.hiddenDefaultLeisure.push(key);
          }
        } else {
          state.customLeisure = state.customLeisure.filter((c) => c.key !== key);
        }
        await saveLeisureSettings();
        render();
      };
    });
    const lIconBtns = document.querySelectorAll('[data-pick-l-icon]');
    lIconBtns.forEach((b) => {
      b.onclick = () => {
        draftLeisureIcon = b.dataset.pickLIcon;
        lIconBtns.forEach((x) => x.classList.toggle('selected', x === b));
      };
    });
    const lColorBtns = document.querySelectorAll('[data-pick-l-color]');
    lColorBtns.forEach((b) => {
      b.onclick = () => {
        draftLeisureColor = b.dataset.pickLColor;
        lColorBtns.forEach((x) => x.classList.toggle('selected', x === b));
      };
    });
    document.getElementById('save-new-leisure').onclick = async () => {
      const name = document.getElementById('leisure-name-input').value.trim();
      if (!name) return;
      const key = `custom-${Date.now()}`;
      state.customLeisure.push({ key, label: name, icon: draftLeisureIcon, color: draftLeisureColor });
      await saveLeisureSettings();
      state.modal = null;
      showToast('Lazer criado', `"${name}" foi adicionado.`);
      render();
    };
    return;
  }

  if (state.modal.type === 'day-detail') {
    const dateStr = state.modal.date;
    const showForm = !!state.modal.showRemForm;
    const day = await getDay(dateStr);
    const st = calcDayStats(day);
    const datePt = formatDatePt(dateStr);
    const leisureList = getAllLeisureItems();

    container.innerHTML = `
      <div class="modal-backdrop" id="modal-backdrop">
        <div class="modal-sheet">
          <div class="modal-header">
            <div>
              <h2 class="modal-title" style="text-transform:capitalize">${datePt.main}</h2>
              <p style="font-size:12px;color:var(--muted);text-transform:capitalize">${datePt.sub}</p>
            </div>
            <button class="modal-close" id="modal-close">${ICONS.x}</button>
          </div>

          <div class="summary-stats-row">
            <div class="summary-stat-box summary-ring-box">
              <div class="summary-ring" style="--pct:${st.pct};--ring-fill:${st.isPerfect ? '#10b981' : '#2563eb'}">
                <span>${st.pct}%</span>
              </div>
            </div>
            <div class="summary-stat-box">
              <strong style="color:#0284c7">${st.waterMl} ml</strong>
              <span>Água</span>
            </div>
            <div class="summary-stat-box">
              <strong style="color:${st.sleepOk ? '#059669' : '#4f46e5'}">${formatDuration(st.sleepMinutes)}</strong>
              <span>Sono ${st.sleepOk ? '(8h+)' : ''}</span>
            </div>
          </div>

          <div>
            <label class="field-label">Hábitos (toque para marcar)</label>
            <div class="summary-chip-row">
              ${HABITS.map((h) => `
                <button class="summary-pill ${day.habits[h.key] ? 'on' : ''}" style="--pill-color:${h.color};border:none;cursor:pointer" data-modal-toggle-habit="${h.key}">
                  ${ICONS[h.icon]} ${h.label}
                </button>
              `).join('')}
            </div>
          </div>

          <div>
            <label class="field-label">Alimentação (${st.mealsOk}/${MEALS.length})</label>
            <div class="summary-chip-row">
              ${MEALS.map((m) => `
                <button class="summary-pill ${day.meals[m.key] ? 'on' : ''}" style="--pill-color:${m.color};border:none;cursor:pointer" data-modal-toggle-meal="${escapeHtml(m.key)}">
                  ${ICONS[m.icon]} ${m.label}
                </button>
              `).join('')}
            </div>
          </div>

          <div>
            <label class="field-label">Lazer / Social neste dia (toque para marcar)</label>
            <div class="summary-chip-row">
              ${leisureList.map((l) => `
                <button class="summary-pill ${day.leisure[l.key] ? 'on' : ''}" style="--pill-color:${l.color};border:none;cursor:pointer" data-modal-toggle-leisure="${escapeHtml(l.key)}">
                  ${ICONS[l.icon] || ICONS.sparkles} ${escapeHtml(l.label)}
                </button>
              `).join('')}
            </div>
          </div>

          ${day.reminders.length ? `
            <div>
              <label class="field-label">Lembretes do dia</label>
              <div class="reminder-list-card">
                ${day.reminders.map((r, i) => `
                  <div class="reminder-item">
                    <div class="reminder-left">
                      <div class="reminder-icon-badge" style="background:${r.color || '#ec4899'}">${ICONS[r.icon] || ICONS.bell}</div>
                      <div>
                        <div class="reminder-text">${escapeHtml(r.text)}</div>
                        ${r.time ? `<div class="reminder-time">${escapeHtml(r.time)}</div>` : ''}
                      </div>
                    </div>
                    <button class="reminder-del" data-del-modal-rem="${i}" aria-label="Excluir">${ICONS.trash}</button>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : ''}

          ${showForm ? `
            <div style="border-top:1px solid var(--border);padding-top:12px;display:flex;flex-direction:column;gap:10px">
              <label class="field-label" style="margin:0">Novo lembrete, marcação ou observação</label>
              <input class="field-input" id="rem-text-input" placeholder="Ex.: Prova de Cálculo, Festa do João..." />
              <input class="field-input" id="rem-time-input" type="time" />
              <div class="icon-picker-grid">
                ${REMINDER_ICON_CHOICES.map((ic) => `
                  <button class="icon-pick-btn ${draftRemIcon === ic ? 'selected' : ''}" data-pick-r-icon="${ic}">
                    ${ICONS[ic]}
                  </button>
                `).join('')}
              </div>
              <div class="color-picker-row">
                ${COLOR_CHOICES.slice(0, 6).map((c) => `
                  <button class="color-swatch ${draftRemColor === c ? 'selected' : ''}" style="background:${c}" data-pick-r-color="${c}"></button>
                `).join('')}
              </div>
              <button class="primary-cta blue" id="save-new-reminder">${ICONS.plus} Salvar lembrete</button>
            </div>
          ` : `
            <button class="primary-cta blue" id="btn-expand-rem-form">${ICONS.bell} Adicionar lembrete</button>
          `}

          <button class="secondary-cta" id="btn-modal-open-daily">Abrir dia completo no Diário</button>
        </div>
      </div>
    `;

    document.getElementById('modal-backdrop').onclick = (e) => {
      if (e.target.id === 'modal-backdrop') { state.modal = null; renderModal(); }
    };
    document.getElementById('modal-close').onclick = () => { state.modal = null; renderModal(); };

    document.querySelectorAll('[data-modal-toggle-habit]').forEach((btn) => {
      btn.onclick = async () => {
        const key = btn.dataset.modalToggleHabit;
        const d = await getDay(dateStr);
        d.habits[key] = !d.habits[key];
        await saveDay(d);
        render();
      };
    });

    document.querySelectorAll('[data-modal-toggle-meal]').forEach((btn) => {
      btn.onclick = async () => {
        const key = btn.dataset.modalToggleMeal;
        const d = await getDay(dateStr);
        d.meals[key] = !d.meals[key];
        await saveDay(d);
        render();
      };
    });

    document.querySelectorAll('[data-modal-toggle-leisure]').forEach((btn) => {
      btn.onclick = async () => {
        const key = btn.dataset.modalToggleLeisure;
        const d = await getDay(dateStr);
        d.leisure[key] = !d.leisure[key];
        await saveDay(d);
        render();
      };
    });

    document.querySelectorAll('[data-del-modal-rem]').forEach((btn) => {
      btn.onclick = async () => {
        const d = await getDay(dateStr);
        d.reminders.splice(Number(btn.dataset.delModalRem), 1);
        await saveDay(d);
        showToast('Lembrete excluído', 'O lembrete foi removido.');
        render();
      };
    });

    const expandBtn = document.getElementById('btn-expand-rem-form');
    if (expandBtn) {
      expandBtn.onclick = () => {
        state.modal.showRemForm = true;
        renderModal();
      };
    }

    if (showForm) {
      const rIconBtns = document.querySelectorAll('[data-pick-r-icon]');
      rIconBtns.forEach((b) => {
        b.onclick = () => {
          draftRemIcon = b.dataset.pickRIcon;
          rIconBtns.forEach((x) => x.classList.toggle('selected', x === b));
        };
      });
      const rColorBtns = document.querySelectorAll('[data-pick-r-color]');
      rColorBtns.forEach((b) => {
        b.onclick = () => {
          draftRemColor = b.dataset.pickRColor;
          rColorBtns.forEach((x) => x.classList.toggle('selected', x === b));
        };
      });
      document.getElementById('save-new-reminder').onclick = async () => {
        const text = document.getElementById('rem-text-input').value.trim();
        const time = document.getElementById('rem-time-input').value;
        if (!text) return;
        const d = await getDay(dateStr);
        d.reminders.push({ text, time, icon: draftRemIcon, color: draftRemColor });
        await saveDay(d);
        state.modal.showRemForm = false;
        checkAndFireNotifications();
        showToast('Lembrete salvo', `"${text}" agendado para ${formatDatePt(dateStr).main}.`);
        render();
      };
    }

    document.getElementById('btn-modal-open-daily').onclick = () => {
      state.selectedDate = dateStr;
      state.modal = null;
      state.tab = 'calendario';
      state.calMode = 'diario';
      state.animateView = true;
      document.querySelectorAll('.nav-item').forEach((n) => n.classList.toggle('active', n.dataset.tab === 'calendario'));
      render();
    };
  }

  if (state.modal.type === 'sleep-schedule') {
    const cfg = getSleepConfig();
    const weekNames = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    const draft = JSON.parse(JSON.stringify(cfg));
    let selectedDow = state.sleepModalDow ?? new Date().getDay();

    container.innerHTML = `
      <div class="modal-backdrop" id="modal-backdrop">
        <div class="modal-sheet">
          <div class="modal-header">
            <h2 class="modal-title">Horário e Meta de Sono</h2>
            <button class="modal-close" id="modal-close">${ICONS.x}</button>
          </div>

          <div>
            <label class="field-label">Mínimo de sono por noite (mín. 7h)</label>
            <div style="display:flex;align-items:center;gap:10px">
              <input class="field-input" id="ss-min-hours" type="number" step="0.5" min="7" max="12" value="${(draft.minMinutes / 60).toFixed(1).replace('.0', '')}" />
              <span id="ss-min-label" style="font-size:12px;color:var(--muted);white-space:nowrap">horas (${formatDuration(draft.minMinutes)})</span>
            </div>
          </div>

          <div>
            <label class="field-label">Frequência semanal</label>
            <div class="segmented">
              <button type="button" class="seg-btn ${draft.mode === 'daily' ? 'active' : ''}" data-ss-mode="daily">Todos os dias</button>
              <button type="button" class="seg-btn ${draft.mode === 'weekdays' ? 'active' : ''}" data-ss-mode="weekdays">Dias úteis</button>
              <button type="button" class="seg-btn ${draft.mode === 'custom' ? 'active' : ''}" data-ss-mode="custom">Personalizado</button>
            </div>
          </div>

          <div id="ss-body"></div>

          <button class="primary-cta blue" id="ss-save">Salvar horário de sono</button>
        </div>
      </div>
    `;

    const renderSleepBody = () => {
      const bodyEl = document.getElementById('ss-body');
      if (!bodyEl) return;
      const dayCfg = draft.customDays[selectedDow] || { enabled: true, start: '23:00', end: '06:00' };

      if (draft.mode !== 'custom') {
        bodyEl.innerHTML = `
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
            <div>
              <label class="field-label">Dormir às</label>
              <input class="field-input" id="ss-start" type="time" value="${escapeHtml(draft.start)}" />
            </div>
            <div>
              <label class="field-label">Acordar às</label>
              <input class="field-input" id="ss-end" type="time" value="${escapeHtml(draft.end)}" />
            </div>
          </div>
          <p style="font-size:11.5px;color:var(--muted);margin-top:8px">
            ${draft.mode === 'weekdays'
              ? 'Aplicado de Segunda a Sexta. No fim de semana o déficit apenas avisa na aba Sono.'
              : 'Aplicado todos os dias da semana.'}
          </p>
        `;
        const startIn = document.getElementById('ss-start');
        const endIn = document.getElementById('ss-end');
        if (startIn) startIn.oninput = () => { draft.start = startIn.value || '23:00'; };
        if (endIn) endIn.oninput = () => { draft.end = endIn.value || '06:00'; };
        return;
      }

      bodyEl.innerHTML = `
        <div style="display:flex;flex-direction:column;gap:10px">
          <div>
            <label class="field-label">Toque no dia para personalizar</label>
            <div class="sleep-week-strip">
              ${weekNames.map((wName, idx) => {
                const dc = draft.customDays[idx] || { enabled: true };
                return `
                  <button type="button" class="sleep-week-day ${dc.enabled ? 'enabled' : ''} ${selectedDow === idx ? 'selected' : ''}" data-ss-dow="${idx}">
                    <span>${wName}</span>
                    <span class="sleep-week-day-dot"></span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <div style="padding:10px 12px;border-radius:14px;background:var(--surface-2);border:1px solid var(--border);display:flex;flex-direction:column;gap:8px">
            <div style="display:flex;justify-content:space-between;align-items:center">
              <strong style="font-size:13px">${weekNames[selectedDow]}</strong>
              <button type="button" class="cal-filter-clear" id="ss-day-toggle" style="${dayCfg.enabled ? 'background:#10b981;color:#fff' : ''}">
                ${dayCfg.enabled ? 'Ativo' : 'Dia livre'}
              </button>
            </div>
            ${dayCfg.enabled ? `
              <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px">
                <div>
                  <label class="field-label">Dormir às</label>
                  <input class="field-input" id="ss-day-start" type="time" value="${escapeHtml(dayCfg.start)}" />
                </div>
                <div>
                  <label class="field-label">Acordar às</label>
                  <input class="field-input" id="ss-day-end" type="time" value="${escapeHtml(dayCfg.end)}" />
                </div>
              </div>
            ` : '<p style="font-size:11.5px;color:var(--muted)">Sem horário fixo neste dia.</p>'}
          </div>
        </div>
      `;

      document.querySelectorAll('[data-ss-dow]').forEach((b) => {
        b.onclick = () => {
          selectedDow = Number(b.dataset.ssDow);
          state.sleepModalDow = selectedDow;
          renderSleepBody();
        };
      });

      const dayTog = document.getElementById('ss-day-toggle');
      if (dayTog) {
        dayTog.onclick = () => {
          draft.customDays[selectedDow].enabled = !draft.customDays[selectedDow].enabled;
          renderSleepBody();
        };
      }

      const dStart = document.getElementById('ss-day-start');
      const dEnd = document.getElementById('ss-day-end');
      if (dStart) dStart.oninput = () => { draft.customDays[selectedDow].start = dStart.value || '23:00'; };
      if (dEnd) dEnd.oninput = () => { draft.customDays[selectedDow].end = dEnd.value || '06:00'; };
    };

    document.getElementById('modal-backdrop').onclick = (e) => {
      if (e.target.id === 'modal-backdrop') { state.modal = null; renderModal(); }
    };
    document.getElementById('modal-close').onclick = () => { state.modal = null; renderModal(); };

    document.getElementById('ss-min-hours').oninput = (e) => {
      const hrs = Math.max(7, Math.min(12, Number(e.target.value) || 7));
      draft.minMinutes = Math.round(hrs * 60);
      const lbl = document.getElementById('ss-min-label');
      if (lbl) lbl.textContent = `horas (${formatDuration(draft.minMinutes)})`;
    };

    const modeBtns = document.querySelectorAll('[data-ss-mode]');
    modeBtns.forEach((b) => {
      b.onclick = () => {
        if (draft.mode === b.dataset.ssMode) return;
        draft.mode = b.dataset.ssMode;
        modeBtns.forEach((x) => x.classList.toggle('active', x === b));
        renderSleepBody();
      };
    });

    document.getElementById('ss-save').onclick = () => {
      draft.minMinutes = Math.max(420, draft.minMinutes);
      saveSleepConfig(draft);
      state.modal = null;
      showToast('Sono configurado', 'Horário e meta mínima salvos.');
      render();
    };

    renderSleepBody();
    return;
  }

  if (state.modal.type === 'edit-notif-rule') {
    const rules = getNotifRules();
    const existing = state.modal.ruleId ? rules.find((r) => r.id === state.modal.ruleId) : null;
    const isNew = !existing;
    const rule = existing || {
      id: `custom:${Date.now()}`,
      type: 'custom',
      enabled: true,
      title: '',
      body: '',
      scheduleMode: 'interval',
      time: '08:00',
      endTime: '22:00',
      intervalMinutes: 60
    };

    const isCustom = rule.type === 'custom';
    const isMeal = rule.type === 'meal';
    const isReminders = rule.type === 'reminders';
    const defaultFreqOptions = rule.type === 'water'
      ? [
          { label: 'A cada 1h', mins: 60 },
          { label: 'A cada 1h30', mins: 90 },
          { label: 'A cada 2h', mins: 120 },
          { label: 'A cada 3h', mins: 180 }
        ]
      : rule.type === 'habits'
        ? [
            { label: 'A cada 2h', mins: 120 },
            { label: 'A cada 3h', mins: 180 },
            { label: 'A cada 4h', mins: 240 },
            { label: 'A cada 6h', mins: 360 }
          ]
        : [];
    const reminderModes = [
      { key: '3d', label: '3d, 2d, 1d e no dia' },
      { key: '1d', label: '1 dia antes e no dia' },
      { key: '0d', label: 'Apenas no dia' }
    ];
    const curRemMode = rule.reminderRange || '3d';

    container.innerHTML = `
      <div class="modal-backdrop" id="modal-backdrop">
        <div class="modal-sheet">
          <div class="modal-header">
            <h2 class="modal-title">${isNew ? 'Nova Notificação' : (isCustom ? 'Editar Notificação' : escapeHtml(rule.title))}</h2>
            <button class="modal-close" id="modal-close">${ICONS.x}</button>
          </div>

          ${isCustom ? `
            <div>
              <label class="field-label">Nome / Título que aparece</label>
              <input class="field-input" id="nr-title" value="${escapeHtml(rule.title)}" placeholder="Ex.: Beber água, Pausa, Remédio..." maxlength="60" />
            </div>

            <div>
              <label class="field-label">Mensagem que aparece</label>
              <input class="field-input" id="nr-body" value="${escapeHtml(rule.body)}" placeholder="Ex.: Hora de fazer uma pausa!" maxlength="140" />
            </div>

            <div>
              <label class="field-label">Como repetir</label>
              <div class="segmented" style="margin-bottom:8px">
                <button type="button" class="seg-btn ${rule.scheduleMode === 'fixed' ? 'active' : ''}" id="nr-mode-fixed">Horário fixo</button>
                <button type="button" class="seg-btn ${rule.scheduleMode === 'interval' ? 'active' : ''}" id="nr-mode-interval">Em quanto em quanto tempo</button>
              </div>

              <div id="nr-fixed-box" style="display:${rule.scheduleMode === 'fixed' ? 'block' : 'none'}">
                <label class="field-label">Horário(s) (ex.: 08:00 ou 08:00, 14:00)</label>
                <input class="field-input" id="nr-fixed-time" value="${escapeHtml(rule.time || '09:00')}" placeholder="09:00" />
              </div>

              <div id="nr-interval-box" style="display:${rule.scheduleMode === 'interval' ? 'flex' : 'none'};flex-direction:column;gap:8px">
                <div style="display:grid;grid-template-columns:repeat(3, minmax(0, 1fr));gap:8px">
                  <div style="min-width:0">
                    <label class="field-label">A cada (min)</label>
                    <input class="field-input" id="nr-interval-mins" type="number" min="5" max="720" value="${Number(rule.intervalMinutes) || 60}" style="width:100%;min-width:0" />
                  </div>
                  <div style="min-width:0">
                    <label class="field-label">Início</label>
                    <input class="field-input" id="nr-start-time" type="time" value="${escapeHtml(rule.time || '08:00')}" style="width:100%;min-width:0" />
                  </div>
                  <div style="min-width:0">
                    <label class="field-label">Fim</label>
                    <input class="field-input" id="nr-end-time" type="time" value="${escapeHtml(rule.endTime || '22:00')}" style="width:100%;min-width:0" />
                  </div>
                </div>
                <p id="nr-preview-count" style="font-size:11.5px;color:var(--muted)"></p>
              </div>
            </div>
          ` : `
            <div style="padding:10px 12px;border-radius:12px;background:var(--surface-2);border:1px solid var(--border)">
              <div style="font-size:11px;font-weight:700;color:var(--muted);text-transform:uppercase;margin-bottom:3px">Notificação padrão</div>
              <div style="font-size:13px;font-weight:700;color:var(--text)">${escapeHtml(rule.title)}</div>
              <div style="font-size:12px;color:var(--muted);margin-top:2px">${escapeHtml(rule.body)}</div>
            </div>

            ${isMeal ? `
              <div>
                <label class="field-label">Horário da refeição</label>
                <input class="field-input" id="nr-fixed-time" type="time" value="${escapeHtml(rule.time || '08:00')}" />
              </div>
            ` : isReminders ? `
              <div>
                <label class="field-label">Frequência de aviso</label>
                <div style="display:flex;flex-direction:column;gap:6px" id="nr-default-choices">
                  ${reminderModes.map((rm) => `
                    <button type="button" class="cal-filter-clear nr-choice-btn" data-nr-rem-range="${rm.key}" style="padding:9px 12px;text-align:left;font-size:12px;${curRemMode === rm.key ? 'background:#2563eb;color:#fff' : ''}">
                      ${rm.label}
                    </button>
                  `).join('')}
                </div>
              </div>
            ` : `
              <div>
                <label class="field-label">Frequência</label>
                <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px" id="nr-default-choices">
                  ${defaultFreqOptions.map((opt) => `
                    <button type="button" class="cal-filter-clear nr-choice-btn" data-nr-choice-mins="${opt.mins}" style="padding:10px;font-size:12px;${Number(rule.intervalMinutes) === opt.mins ? 'background:#2563eb;color:#fff' : ''}">
                      ${opt.label}
                    </button>
                  `).join('')}
                </div>
              </div>
            `}
          `}

          <div style="display:flex;flex-direction:column;gap:8px">
            <div style="display:flex;gap:8px">
              ${!isNew && isCustom ? '<button class="secondary-cta" id="nr-delete" style="color:#ef4444;border-color:rgba(239,68,68,0.35)">Excluir</button>' : ''}
              <button class="primary-cta blue" id="nr-save">Salvar</button>
            </div>
            ${!isNew ? `
              <button type="button" class="secondary-cta" id="nr-toggle-enabled" style="${rule.enabled ? 'color:#ef4444;border-color:rgba(239,68,68,0.35)' : 'color:#2563eb;border-color:rgba(37,99,235,0.4)'}">
                ${rule.enabled ? 'Desativar' : 'Ativar'}
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    `;

    document.getElementById('modal-backdrop').onclick = (e) => {
      if (e.target.id === 'modal-backdrop') { state.modal = null; renderModal(); }
    };
    document.getElementById('modal-close').onclick = () => { state.modal = null; renderModal(); };

    let curMode = rule.scheduleMode;
    let selectedDefaultMins = Number(rule.intervalMinutes) || 90;
    let selectedRemRange = curRemMode;

    const updatePreview = () => {
      const prevEl = document.getElementById('nr-preview-count');
      if (!prevEl) return;
      const mins = Math.max(5, Number(document.getElementById('nr-interval-mins')?.value) || 60);
      const st = document.getElementById('nr-start-time')?.value || '08:00';
      const en = document.getElementById('nr-end-time')?.value || '22:00';
      const slots = getRuleSlotsForDay({ enabled: true, scheduleMode: 'interval', time: st, endTime: en, intervalMinutes: mins });
      prevEl.textContent = `Vai aparecer ${slots.length}x por dia (${slots.slice(0, 4).join(', ')}${slots.length > 4 ? '...' : ''}).`;
    };
    if (isCustom) updatePreview();

    const modeFixedBtn = document.getElementById('nr-mode-fixed');
    const modeIntervalBtn = document.getElementById('nr-mode-interval');
    if (modeFixedBtn && modeIntervalBtn) {
      modeFixedBtn.onclick = () => {
        curMode = 'fixed';
        modeFixedBtn.classList.add('active');
        modeIntervalBtn.classList.remove('active');
        document.getElementById('nr-fixed-box').style.display = 'block';
        document.getElementById('nr-interval-box').style.display = 'none';
      };
      modeIntervalBtn.onclick = () => {
        curMode = 'interval';
        modeIntervalBtn.classList.add('active');
        modeFixedBtn.classList.remove('active');
        document.getElementById('nr-fixed-box').style.display = 'none';
        document.getElementById('nr-interval-box').style.display = 'flex';
        updatePreview();
      };
      ['nr-interval-mins', 'nr-start-time', 'nr-end-time'].forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.oninput = updatePreview;
      });
    }

    document.querySelectorAll('[data-nr-choice-mins]').forEach((cb) => {
      cb.onclick = () => {
        selectedDefaultMins = Number(cb.dataset.nrChoiceMins);
        document.querySelectorAll('[data-nr-choice-mins]').forEach((x) => {
          x.style.background = x === cb ? '#2563eb' : '';
          x.style.color = x === cb ? '#fff' : '';
        });
      };
    });

    document.querySelectorAll('[data-nr-rem-range]').forEach((rb) => {
      rb.onclick = () => {
        selectedRemRange = rb.dataset.nrRemRange;
        document.querySelectorAll('[data-nr-rem-range]').forEach((x) => {
          x.style.background = x === rb ? '#2563eb' : '';
          x.style.color = x === rb ? '#fff' : '';
        });
      };
    });

    const delBtn = document.getElementById('nr-delete');
    if (delBtn) {
      delBtn.onclick = () => {
        const nextRules = getNotifRules().filter((r) => r.id !== rule.id);
        saveNotifRules(nextRules);
        state.modal = null;
        showToast('Notificação excluída', 'A notificação personalizada foi removida.');
        render();
      };
    }

    const toggleEnabledBtn = document.getElementById('nr-toggle-enabled');
    if (toggleEnabledBtn) {
      toggleEnabledBtn.onclick = () => {
        const all = getNotifRules();
        const idx = all.findIndex((r) => r.id === rule.id);
        const nextState = !rule.enabled;
        if (idx >= 0) {
          all[idx] = { ...all[idx], enabled: nextState };
          saveNotifRules(all);
        }
        state.modal = null;
        void checkAndFireNotifications();
        showToast(nextState ? 'Notificação ativada' : 'Notificação desativada', `"${rule.title}" atualizada.`);
        render();
      };
    }

    document.getElementById('nr-save').onclick = () => {
      const enabledVal = rule.enabled;
      let updated;
      if (isCustom) {
        const titleVal = document.getElementById('nr-title').value.trim();
        const bodyVal = document.getElementById('nr-body').value.trim();
        if (!titleVal) return;
        updated = {
          ...rule,
          enabled: enabledVal,
          title: titleVal,
          body: bodyVal || titleVal,
          scheduleMode: curMode,
          time: curMode === 'fixed'
            ? (document.getElementById('nr-fixed-time')?.value.trim() || '09:00')
            : (document.getElementById('nr-start-time')?.value || '08:00'),
          endTime: document.getElementById('nr-end-time')?.value || '22:00',
          intervalMinutes: Math.max(5, Number(document.getElementById('nr-interval-mins')?.value) || 60)
        };
      } else if (isMeal) {
        updated = {
          ...rule,
          enabled: enabledVal,
          time: document.getElementById('nr-fixed-time')?.value || rule.time
        };
      } else if (isReminders) {
        updated = {
          ...rule,
          enabled: enabledVal,
          reminderRange: selectedRemRange
        };
      } else {
        updated = {
          ...rule,
          enabled: enabledVal,
          intervalMinutes: selectedDefaultMins
        };
      }
      const all = getNotifRules();
      const idx = all.findIndex((r) => r.id === updated.id);
      if (idx >= 0) all[idx] = updated;
      else all.push(updated);
      saveNotifRules(all);
      state.modal = null;
      void checkAndFireNotifications();
      showToast('Notificação salva', `"${updated.title}" atualizada.`);
      render();
    };
    return;
  }

  if (state.modal.type === 'notifications') {
    const log = getNotifLog();
    const nativeLN = getNativeLocalNotifications();
    const perm = nativeLN
      ? (state.nativeNotifPerm || 'default')
      : ('Notification' in window ? Notification.permission : 'unsupported');
    if (nativeLN && !state.nativeNotifPermChecked) {
      state.nativeNotifPermChecked = true;
      nativeLN.checkPermissions().then((res) => {
        const mapped = res?.display === 'granted' ? 'granted' : res?.display === 'denied' ? 'denied' : 'default';
        if (mapped !== state.nativeNotifPerm) {
          state.nativeNotifPerm = mapped;
          if (state.modal?.type === 'notifications') renderModal();
        }
        if (mapped === 'granted') void syncNativeScheduledNotifications();
      }).catch(() => {});
    }
    container.innerHTML = `
      <div class="modal-backdrop" id="modal-backdrop">
        <div class="modal-sheet">
          <div class="modal-header">
            <h2 class="modal-title">Notificações (Offline)</h2>
            <button class="modal-close" id="modal-close">${ICONS.x}</button>
          </div>

          <div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center">
            ${perm === 'granted'
              ? '<span class="card-badge done">Notificações do aparelho ativas</span>'
              : perm === 'denied'
                ? '<span class="card-badge" style="color:#b91c1c;background:#fee2e2">Permissão bloqueada (usando aviso no app)</span>'
                : '<button class="primary-cta blue" id="btn-req-notif-perm">Ativar notificações do aparelho</button>'}
            <button class="secondary-cta" id="btn-test-notif">Testar notificação</button>
          </div>

          <div>
            <label class="field-label">Agenda diária automática</label>
            <div class="notif-schedule-grid">
              ${MEAL_SCHEDULE.map((m) => `<div class="notif-sched-chip"><span>${m.key}</span><span>${m.time}</span></div>`).join('')}
              <div class="notif-sched-chip"><span>Água (3/3/2)</span><span>8x/dia</span></div>
              <div class="notif-sched-chip"><span>Hábitos</span><span>3 períodos</span></div>
              <div class="notif-sched-chip"><span>Lembretes</span><span>3d/2d/1d/dia</span></div>
            </div>
          </div>

          <div>
            <label class="field-label">Alertas recentes (${log.length})</label>
            ${log.length ? `
              <div class="reminder-list-card">
                ${log.slice(0, 20).map((n) => `
                  <div class="notif-row ${n.read ? '' : 'unread'}">
                    <div class="notif-row-head">
                      <span class="notif-row-title">${escapeHtml(n.title)}</span>
                      <span class="notif-row-time">${formatTimeShort(n.ts)}</span>
                    </div>
                    <div class="notif-row-body">${escapeHtml(n.body)}</div>
                  </div>
                `).join('')}
              </div>
            ` : '<p style="font-size:12px;color:var(--muted)">Nenhum alerta disparado ainda.</p>'}
          </div>
        </div>
      </div>
    `;

    markAllNotifsRead();

    document.getElementById('modal-backdrop').onclick = (e) => {
      if (e.target.id === 'modal-backdrop') { state.modal = null; renderModal(); }
    };
    document.getElementById('modal-close').onclick = () => { state.modal = null; renderModal(); };

    const reqBtn = document.getElementById('btn-req-notif-perm');
    if (reqBtn) {
      reqBtn.onclick = async () => {
        const ln = getNativeLocalNotifications();
        if (ln) {
          const res = await ln.requestPermissions();
          state.nativeNotifPerm = res?.display === 'granted' ? 'granted' : res?.display === 'denied' ? 'denied' : 'default';
          if (state.nativeNotifPerm === 'granted') {
            await syncNativeScheduledNotifications();
          }
        } else if ('Notification' in window) {
          await Notification.requestPermission();
        }
        renderModal();
      };
    }

    document.getElementById('btn-test-notif').onclick = async () => {
      const ln = getNativeLocalNotifications();
      if (ln && state.nativeNotifPerm !== 'granted') {
        const res = await ln.requestPermissions();
        state.nativeNotifPerm = res?.display === 'granted' ? 'granted' : 'denied';
      } else if (!ln && 'Notification' in window && Notification.permission === 'default') {
        await Notification.requestPermission();
      }
      pushNotification({
        id: `test-${Date.now()}`,
        title: 'Teste de Notificação',
        body: 'Tudo funcionando localmente no seu aparelho (mesmo offline).',
        force: true
      });
      renderModal();
    };
  }

  if (state.modal.type === 'app-update') {
    const { remoteVersion, notes } = state.modal;
    container.innerHTML = `
      <div class="modal-backdrop" id="modal-backdrop">
        <div class="modal-sheet">
          <div class="modal-header">
            <h2 class="modal-title">Nova atualização (v${escapeHtml(remoteVersion)})</h2>
            <button class="modal-close" id="modal-close">${ICONS.x}</button>
          </div>
          <p style="font-size:13px;color:var(--text);line-height:1.45">
            Uma nova versão do <strong>PessoalAgender</strong> está disponível online. Deseja atualizar agora?
          </p>
          ${notes ? `<p style="font-size:12px;color:var(--muted);background:var(--surface-2);padding:10px 12px;border-radius:12px;border:1px solid var(--border)">${escapeHtml(notes)}</p>` : ''}
          <div style="display:flex;gap:8px">
            <button class="secondary-cta" id="btn-update-later">Depois</button>
            <button class="primary-cta blue" id="btn-update-now">Atualizar agora</button>
          </div>
        </div>
      </div>
    `;
    document.getElementById('modal-backdrop').onclick = (e) => {
      if (e.target.id === 'modal-backdrop') { state.updateDismissed = true; state.modal = null; renderModal(); }
    };
    document.getElementById('modal-close').onclick = () => { state.updateDismissed = true; state.modal = null; renderModal(); };
    document.getElementById('btn-update-later').onclick = () => { state.updateDismissed = true; state.modal = null; renderModal(); };
    document.getElementById('btn-update-now').onclick = async () => {
      const btn = document.getElementById('btn-update-now');
      if (btn) { btn.disabled = true; btn.textContent = 'Atualizando...'; }
      try {
        if ('serviceWorker' in navigator) {
          const reg = await navigator.serviceWorker.getRegistration();
          if (reg) await reg.update();
        }
        if ('caches' in window) {
          const keys = await caches.keys();
          await Promise.all(keys.map((k) => caches.delete(k)));
        }
      } catch {}
      window.location.reload();
    };
  }
}

/* =========================================================
 * Offline Notification Engine (inspired by geradorCampo)
 * Dedup by id + native Notification API + in-app Toast fallback
 * ========================================================= */
function getFiredNotifs() {
  try {
    return JSON.parse(localStorage.getItem(NOTIF_FIRED_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveFiredNotifs(map) {
  try {
    localStorage.setItem(NOTIF_FIRED_KEY, JSON.stringify(map));
  } catch {}
}

function getNotifLog() {
  try {
    return JSON.parse(localStorage.getItem(NOTIF_LOG_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveNotifLog(list) {
  try {
    localStorage.setItem(NOTIF_LOG_KEY, JSON.stringify(list.slice(0, MAX_NOTIF_LOG)));
  } catch {}
}

function updateNotifBadge() {
  const badge = document.getElementById('notif-badge');
  if (!badge) return;
  const unread = getNotifLog().filter((n) => !n.read).length;
  if (unread > 0) {
    badge.hidden = false;
    badge.textContent = unread > 9 ? '9+' : String(unread);
  } else {
    badge.hidden = true;
  }
}

function markAllNotifsRead() {
  const log = getNotifLog().map((n) => ({ ...n, read: true }));
  saveNotifLog(log);
  updateNotifBadge();
}

function showToast(title, body) {
  const stack = document.getElementById('toast-stack');
  if (!stack) return;
  const el = document.createElement('div');
  el.className = 'toast-item';
  el.innerHTML = `
    <div style="min-width:0">
      <div class="toast-title">${escapeHtml(title)}</div>
      <div class="toast-body">${escapeHtml(body)}</div>
    </div>
    <button class="toast-close" aria-label="Fechar">${ICONS.x}</button>
  `;
  const remove = () => el.remove();
  el.querySelector('.toast-close').onclick = remove;
  stack.appendChild(el);
  setTimeout(remove, 6000);
}

function getNativeLocalNotifications() {
  try {
    if (window.Capacitor?.isNativePlatform?.() && window.Capacitor?.Plugins?.LocalNotifications) {
      return window.Capacitor.Plugins.LocalNotifications;
    }
  } catch {}
  return null;
}

function stableNotifId(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash + str.charCodeAt(i)) | 0;
  }
  return Math.abs(hash) % 2147483000 || 1;
}

let nativeChannelReady = false;

async function ensureNativeNotifChannel(ln) {
  if (nativeChannelReady || !ln?.createChannel) return;
  try {
    await ln.createChannel({
      id: NATIVE_CHANNEL_ID,
      name: 'Alertas PessoalAgender',
      description: 'Lembretes, água, refeições e hábitos',
      importance: 5,
      visibility: 1,
      sound: 'default',
      vibration: true,
      lights: true
    });
    nativeChannelReady = true;
  } catch {}
}

async function syncNativeScheduledNotifications() {
  const ln = getNativeLocalNotifications();
  if (!ln) return;
  try {
    await ensureNativeNotifChannel(ln);
    const perm = await ln.checkPermissions();
    state.nativeNotifPerm = perm?.display === 'granted' ? 'granted' : perm?.display === 'denied' ? 'denied' : 'default';
    if (state.nativeNotifPerm !== 'granted') return;

    const pending = await ln.getPending();
    if (pending?.notifications?.length) {
      await ln.cancel({ notifications: pending.notifications.map((n) => ({ id: n.id })) });
    }

    const now = new Date();
    const todayIso = toISODate(now);
    const tomDate = new Date(now);
    tomDate.setDate(tomDate.getDate() + 1);
    const tomorrowIso = toISODate(tomDate);

    const allDays = await getAllDays();
    const todayData = allDays[todayIso] || normalizeDay(null, todayIso);
    const todayStats = calcDayStats(todayData);
    const toSchedule = [];

    const addIfFuture = (key, title, body, atDate) => {
      if (atDate.getTime() <= Date.now() + 5000) return;
      toSchedule.push({
        id: stableNotifId(key),
        title,
        body,
        channelId: NATIVE_CHANNEL_ID,
        schedule: { at: atDate, allowWhileIdle: true },
        smallIcon: 'ic_stat_pessoalagender',
        iconColor: '#312E81'
      });
    };

    const makeDateAt = (iso, hhmm) => {
      const [y, m, d] = iso.split('-').map(Number);
      const [hh, mm] = hhmm.split(':').map(Number);
      return new Date(y, m - 1, d, hh, mm, 0, 0);
    };

    const rules = getNotifRules();
    const remWater = Math.max(0, 2000 - todayStats.waterMl);
    const missingToday = HABITS.filter((h) => !todayData.habits[h.key]).map((h) => h.label);

    for (const rule of rules) {
      if (!rule.enabled) continue;
      if (rule.type === 'reminders') {
        for (const [dateStr, day] of Object.entries(allDays)) {
          if (dateStr < todayIso || !day.reminders || !day.reminders.length) continue;
          day.reminders.forEach((rem, idx) => {
            const t = rem.time || '09:00';
            addIfFuture(`rem-${dateStr}-${idx}-0d`, 'Hoje: lembrete', `${rem.text}${rem.time ? ` às ${rem.time}` : ''}`, makeDateAt(dateStr, t));
            const prevD = parseISODate(dateStr);
            prevD.setDate(prevD.getDate() - 1);
            const prevIso = toISODate(prevD);
            if (prevIso >= todayIso) {
              addIfFuture(`rem-${dateStr}-${idx}-1d`, 'Amanhã: lembrete', `${rem.text}${rem.time ? ` às ${rem.time}` : ''}`, makeDateAt(prevIso, '09:00'));
            }
          });
        }
        continue;
      }

      const slots = getRuleSlotsForDay(rule);
      for (const slotTime of slots) {
        if (rule.type === 'meal') {
          if (!todayData.meals[rule.mealKey]) {
            addIfFuture(`${rule.id}-${todayIso}-${slotTime}`, rule.title, rule.body, makeDateAt(todayIso, slotTime));
          }
          addIfFuture(`${rule.id}-${tomorrowIso}-${slotTime}`, rule.title, rule.body, makeDateAt(tomorrowIso, slotTime));
        } else if (rule.type === 'water') {
          if (remWater > 0) {
            addIfFuture(`${rule.id}-${todayIso}-${slotTime}`, rule.title, rule.body.replace('{remaining}', String(remWater)), makeDateAt(todayIso, slotTime));
          }
          addIfFuture(`${rule.id}-${tomorrowIso}-${slotTime}`, rule.title, rule.body.replace('{remaining}', '2000'), makeDateAt(tomorrowIso, slotTime));
        } else if (rule.type === 'habits') {
          if (missingToday.length > 0) {
            addIfFuture(`${rule.id}-${todayIso}-${slotTime}`, rule.title, rule.body.replace('{missing}', missingToday.join(', ')), makeDateAt(todayIso, slotTime));
          }
          addIfFuture(`${rule.id}-${tomorrowIso}-${slotTime}`, rule.title, rule.body.replace('{missing}', HABITS.map((h) => h.label).join(', ')), makeDateAt(tomorrowIso, slotTime));
        } else {
          addIfFuture(`${rule.id}-${todayIso}-${slotTime}`, rule.title, rule.body, makeDateAt(todayIso, slotTime));
          addIfFuture(`${rule.id}-${tomorrowIso}-${slotTime}`, rule.title, rule.body, makeDateAt(tomorrowIso, slotTime));
        }
      }
    }

    if (toSchedule.length > 0) {
      await ln.schedule({ notifications: toSchedule.slice(0, 60) });
    }
  } catch {
    // Silencioso se não suportado
  }
}

async function fireNativeNotification(id, title, body) {
  const ln = getNativeLocalNotifications();
  if (ln) {
    try {
      await ensureNativeNotifChannel(ln);
      const perm = await ln.checkPermissions();
      if (perm?.display === 'granted') {
        await ln.schedule({
          notifications: [{
            id: stableNotifId(id),
            title,
            body,
            channelId: NATIVE_CHANNEL_ID,
            schedule: { at: new Date(Date.now() + 500) },
            smallIcon: 'ic_stat_pessoalagender',
            iconColor: '#312E81'
          }]
        });
        return;
      }
    } catch {}
  }
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  try {
    if ('serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg && reg.showNotification) {
        await reg.showNotification(title, {
          body,
          tag: id,
          icon: './icon-192.png',
          badge: './icon-192.png',
          renotify: false
        });
        return;
      }
    }
    new Notification(title, { body, tag: id, icon: './icon-192.png' });
  } catch {
    // Fallback já ocorre via toast in-app
  }
}

function pushNotification({ id, title, body, force = false }) {
  const fired = getFiredNotifs();
  if (!force && fired[id]) return;
  fired[id] = new Date().toISOString();
  saveFiredNotifs(fired);

  const log = getNotifLog();
  log.unshift({ id, title, body, ts: new Date().toISOString(), read: false });
  saveNotifLog(log);

  void fireNativeNotification(id, title, body);
}

function hhmmToMin(hhmm) {
  const [h, m] = hhmm.split(':').map(Number);
  return h * 60 + m;
}

async function checkAndFireNotifications() {
  const now = new Date();
  const todayIso = toISODate(now);
  const nowMin = now.getHours() * 60 + now.getMinutes();
  const todayDate = parseISODate(todayIso);

  const allDays = await getAllDays();
  const today = allDays[todayIso] || normalizeDay(null, todayIso);
  const todayStats = calcDayStats(today);

  const rules = getNotifRules();
  const remainingWater = Math.max(0, 2000 - todayStats.waterMl);
  const missingHabits = HABITS.filter((h) => !today.habits[h.key]).map((h) => h.label);

  for (const rule of rules) {
    if (!rule.enabled) continue;

    if (rule.type === 'reminders') {
      const maxDiff = rule.reminderRange === '0d' ? 0 : rule.reminderRange === '1d' ? 1 : 3;
      for (const [dateStr, day] of Object.entries(allDays)) {
        if (!day.reminders || !day.reminders.length) continue;
        const targetDate = parseISODate(dateStr);
        const diffDays = Math.round((targetDate - todayDate) / 86400000);
        if (diffDays < 0 || diffDays > maxDiff) continue;
        const prefix = diffDays === 0 ? 'Hoje' : diffDays === 1 ? 'Amanhã' : `Em ${diffDays} dias`;
        day.reminders.forEach((rem, idx) => {
          pushNotification({
            id: `rem-${dateStr}-${idx}-${diffDays}d`,
            title: `${prefix}: lembrete`,
            body: `${rem.text}${rem.time ? ` às ${rem.time}` : ''}`
          });
        });
      }
      continue;
    }

    const dueSlots = getRuleSlotsForDay(rule).filter((s) => nowMin >= hhmmToMin(s));
    if (!dueSlots.length) continue;

    const latestSlot = dueSlots[dueSlots.length - 1];
    const fired = getFiredNotifs();
    for (const oldSlot of dueSlots.slice(0, -1)) {
      const oldId = `${rule.id}-${todayIso}-${oldSlot}`;
      fired[oldId] = fired[oldId] || new Date().toISOString();
    }
    saveFiredNotifs(fired);

    if (rule.type === 'meal' && today.meals[rule.mealKey]) continue;
    if (rule.type === 'water' && remainingWater <= 0) continue;
    if (rule.type === 'habits' && missingHabits.length === 0) continue;

    const bodyText = rule.body
      .replace('{remaining}', String(remainingWater))
      .replace('{missing}', missingHabits.join(', '));

    pushNotification({
      id: `${rule.id}-${todayIso}-${latestSlot}`,
      title: rule.title,
      body: bodyText
    });
  }
}

document.getElementById('btn-sleep-toggle').onclick = () => {
  void toggleSleepState();
};

// Request native system notification permission once on first user gesture
const nativeLNOnBoot = getNativeLocalNotifications();
if (nativeLNOnBoot) {
  nativeLNOnBoot.checkPermissions().then((res) => {
    state.nativeNotifPerm = res?.display === 'granted' ? 'granted' : res?.display === 'denied' ? 'denied' : 'default';
    if (state.nativeNotifPerm === 'granted') {
      void syncNativeScheduledNotifications();
    } else if (state.nativeNotifPerm === 'default') {
      const askNativeOnce = () => {
        nativeLNOnBoot.requestPermissions().then((r) => {
          state.nativeNotifPerm = r?.display === 'granted' ? 'granted' : 'denied';
          if (state.nativeNotifPerm === 'granted') void syncNativeScheduledNotifications();
        }).catch(() => {});
        document.removeEventListener('click', askNativeOnce);
      };
      document.addEventListener('click', askNativeOnce, { once: true });
    }
  }).catch(() => {});
} else if ('Notification' in window && Notification.permission === 'default') {
  const askOnce = () => {
    Notification.requestPermission().then(() => {
      void checkAndFireNotifications();
    });
    document.removeEventListener('click', askOnce);
  };
  document.addEventListener('click', askOnce, { once: true });
}

document.querySelectorAll('.nav-item').forEach((btn) => {
  btn.onclick = () => {
    haptic(10);
    state.tab = btn.dataset.tab;
    state.animateView = true;
    document.querySelectorAll('.nav-item').forEach((n) => n.classList.remove('active'));
    btn.classList.add('active');
    render();
  };
});

let swRegRef = null;

async function checkAppUpdate(manual = false) {
  if (!navigator.onLine) {
    if (manual) showToast('Sem conexão', 'Conecte-se à internet para verificar atualizações.');
    return;
  }
  try {
    if (swRegRef) {
      void swRegRef.update();
    }
    const res = await fetch(`./version.json?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) {
      if (manual) showToast('Atualização', 'Não foi possível verificar agora.');
      return;
    }
    const data = await res.json();
    if (data?.version && String(data.version) !== APP_VERSION) {
      if (!manual && state.updateDismissed) return;
      state.modal = {
        type: 'app-update',
        remoteVersion: String(data.version),
        notes: data.notes || ''
      };
      renderModal();
    } else if (manual) {
      showToast('Tudo atualizado', `Você já está na versão mais recente (v${APP_VERSION}).`);
    }
  } catch {
    if (manual) showToast('Atualização', 'Não foi possível verificar agora.');
  }
}

document.getElementById('btn-check-update').onclick = () => {
  void checkAppUpdate(true);
};

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js').then((reg) => {
    swRegRef = reg;
  }).catch(() => {});
}

window.addEventListener('online', () => {
  updateNetworkStatus();
  void checkAppUpdate(false);
});

window.addEventListener('focus', () => { void checkAndFireNotifications(); });
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) void checkAndFireNotifications();
});

function dismissSplash() {
  const splash = document.getElementById('splash-screen');
  if (!splash || splash.classList.contains('hide')) return;
  splash.classList.add('hide');
  setTimeout(() => splash.remove(), 520);
}

const splashEl = document.getElementById('splash-screen');
if (splashEl) {
  splashEl.onclick = dismissSplash;
  setTimeout(dismissSplash, 1950);
}

(async () => {
  applyTheme(true);
  if (navigator.storage?.persist) {
    void navigator.storage.persist().catch(() => {});
  }
  updateNetworkStatus();
  await loadSettings();
  updateSleepHeaderBtn();
  updateNotifBadge();
  await render();
  void checkAndFireNotifications();
  setTimeout(() => { void checkAppUpdate(false); }, 2500);
  setInterval(() => {
    const liveEl = document.getElementById('live-sleep-elapsed');
    if (liveEl && state.sleepState.isSleeping && state.sleepState.startIso) {
      const mins = Math.max(0, Math.round((Date.now() - new Date(state.sleepState.startIso).getTime()) / 60000));
      liveEl.textContent = formatDuration(mins);
    }
    if (state.themeMode === 'fluid') applyTheme(true);
    void checkAndFireNotifications();
  }, 15000);
})();
