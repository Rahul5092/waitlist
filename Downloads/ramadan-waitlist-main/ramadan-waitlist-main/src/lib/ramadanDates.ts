// Ramadan 2026: Feb 17 - Mar 20
// Only Fri, Sat, Sun are valid dates

export const RAMADAN_START = new Date(2026, 1, 17); // Feb 17, 2026
export const RAMADAN_END = new Date(2026, 2, 20); // Mar 20, 2026

export const getRamadanDates = (): Date[] => {
  const dates: Date[] = [];
  const current = new Date(RAMADAN_START);
  
  while (current <= RAMADAN_END) {
    const dayOfWeek = current.getDay();
    // 0 = Sunday, 5 = Friday, 6 = Saturday
    if (dayOfWeek === 0 || dayOfWeek === 5 || dayOfWeek === 6) {
      dates.push(new Date(current));
    }
    current.setDate(current.getDate() + 1);
  }
  
  return dates;
};

export const isValidRamadanDate = (date: Date): boolean => {
  if (date < RAMADAN_START || date > RAMADAN_END) return false;
  const dayOfWeek = date.getDay();
  return dayOfWeek === 0 || dayOfWeek === 5 || dayOfWeek === 6;
};

export const formatDate = (date: Date): string => {
  return date.toLocaleDateString('en-US', {
    weekday: 'short',
    month: 'short',
    day: 'numeric',
  });
};

export const formatDateForDB = (date: Date): string => {
  return date.toISOString().split('T')[0];
};
