
export const HOURS = [
  { open: '08:00', close: '14:00' },
  { open: '07:30', close: '21:00' },
  null,
  { open: '07:30', close: '21:00' },
  { open: '07:30', close: '21:00' },
  { open: '07:30', close: '23:00' },
  { open: '08:00', close: '23:00' },
];

export const DAY_NAMES = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

export const SOON = 30;

export function formatTime(time) {
  const [h, m] = time.split(':').map(Number);
  const hour = h % 12 === 0 ? 12 : h % 12;
  return `${hour}:${String(m).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
}

export function toMinutes(time) {
  if (typeof time !== 'string' || !/^([01]\d|2[0-3]):([0-5]\d)$/.test(time)) {
    throw new Error('Invalid time');
  }

  const [hours, minutes] = time.split(':').map(Number);
  return hours * 60 + minutes;
}

export function isOpen(hours, date) {
  const today = hours[date.getDay()];

  if (!today) {
    return false;
  }

  const currentMinutes = date.getHours() * 60 + date.getMinutes();
  const openMinutes = toMinutes(today.open);
  const closeMinutes = toMinutes(today.close);

  return currentMinutes >= openMinutes && currentMinutes < closeMinutes;
}

export function statusText(hours, date) {
  const today = hours[date.getDay()];
  const currentMinutes = date.getHours() * 60 + date.getMinutes();

  if (isOpen(hours, date)) {
    const remaining = toMinutes(today.close) - currentMinutes;

    if (remaining <= SOON) {
      return `Closing soon, at ${formatTime(today.close)}`;
    }

    return `Open now, until ${formatTime(today.close)}`;
  }

  for (let offset = 0; offset <= 7; offset++) {
    const day = (date.getDay() + offset) % 7;
    const schedule = hours[day];

    if (schedule) {
      const openMinutes = toMinutes(schedule.open);

      if (offset === 0 && currentMinutes >= openMinutes) {
        continue;
      }

      if (offset === 0) {
        return `Closed now, opens at ${formatTime(schedule.open)}`;
      }

      if (offset === 1) {
        return `Closed now, opens tomorrow at ${formatTime(schedule.open)}`;
      }

      return `Closed now, opens ${DAY_NAMES[day]} at ${formatTime(schedule.open)}`;
    }
  }

  return 'Closed for now';
}
