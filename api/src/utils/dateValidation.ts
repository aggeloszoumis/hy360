/**
 * date validation utilities for rules.
 * enforces hire/start date constraints and termination timing
 */
export function isFirstOfMonth(date: Date): boolean {
  return date.getDate() === 1;
}

/** checks if a date is the last day of its month */
export function isLastDayOfMonth(date: Date): boolean {
  const nextDay = new Date(date);
  nextDay.setDate(date.getDate() + 1);
  return nextDay.getDate() === 1;
}

/** checks if a date is in the past (before today) */
export function isRetroactive(date: Date): boolean {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const checkDate = new Date(date);
  checkDate.setHours(0, 0, 0, 0);
  return checkDate < today;
}

export function isTodayLastDayOfMonth(): boolean {
  return isLastDayOfMonth(new Date());
}

export function formatDate(date: Date): string {
  return date.toISOString().split("T")[0];
}
