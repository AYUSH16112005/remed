export function getCurrentTime() {
  const now = new Date();
  return {
    hours: now.getHours(),
    minutes: now.getMinutes(),
    time: `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`
  };
}

export function formatTime(timeString) {
  const [hours, minutes] = timeString.split(':');
  const h = parseInt(hours);
  const m = parseInt(minutes);
  const period = h >= 12 ? 'PM' : 'AM';
  const displayHour = h === 0 ? 12 : h > 12 ? h - 12 : h;
  return `${displayHour}:${String(m).padStart(2, '0')} ${period}`;
}

export function parseTime(timeString) {
  const [hours, minutes] = timeString.split(':').map(Number);
  return { hours, minutes };
}

export function isSameTime(time1, time2) {
  return time1 === time2;
}

export function addMinutes(timeString, minutesToAdd) {
  const [hours, minutes] = timeString.split(':').map(Number);
  const date = new Date();
  date.setHours(hours);
  date.setMinutes(minutes + minutesToAdd);
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
}

export function formatDate(dateString) {
  const date = new Date(dateString);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  });
}

export function isTimeInFuture(timeString) {
  const [hours, minutes] = timeString.split(':').map(Number);
  const now = new Date();
  const targetTime = new Date();
  targetTime.setHours(hours, minutes, 0, 0);
  return targetTime > now;
}

export function sortTimesByNearest(times) {
  const now = getCurrentTime();
  const currentMinutes = now.hours * 60 + now.minutes;

  return [...times].sort((a, b) => {
    const [aHours, aMinutes] = a.split(':').map(Number);
    const [bHours, bMinutes] = b.split(':').map(Number);
    const aTotal = aHours * 60 + aMinutes;
    const bTotal = bHours * 60 + bMinutes;

    const aDiff = aTotal >= currentMinutes ? aTotal - currentMinutes : (1440 - currentMinutes) + aTotal;
    const bDiff = bTotal >= currentMinutes ? bTotal - currentMinutes : (1440 - currentMinutes) + bTotal;

    return aDiff - bDiff;
  });
}
