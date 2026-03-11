export const DAYS_ORDER = [
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
  'Sunday',
] as const;

export const SHORT_DAYS: Record<string, string> = {
  Monday: 'Mon',
  Tuesday: 'Tue',
  Wednesday: 'Wed',
  Thursday: 'Thu',
  Friday: 'Fri',
  Saturday: 'Sat',
  Sunday: 'Sun',
};

export type ScheduleEntry = {
  day: string;
  short: string;
  hours: string;
  isToday: boolean;
};

function getTodayKey(): string {
  return new Date().toLocaleDateString('en-US', { weekday: 'long' });
}

export function parseWorkingHours(
  raw: Record<string, any> | undefined,
): ScheduleEntry[] | null {
  if (!raw || typeof raw !== 'object') return null;

  const schedule: ScheduleEntry[] = [];
  const today = getTodayKey();

  for (const day of DAYS_ORDER) {
    const val = raw[day];
    let hours = 'Closed';
    if (Array.isArray(val) && val.length > 0) {
      hours = val.filter(Boolean).join(', ');
    } else if (typeof val === 'string' && val.trim()) {
      hours = val.trim();
    }
    schedule.push({ day, short: SHORT_DAYS[day] ?? day, hours, isToday: day === today });
  }

  return schedule.length > 0 ? schedule : null;
}
