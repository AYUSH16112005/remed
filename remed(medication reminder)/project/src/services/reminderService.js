import { getCurrentTime, isSameTime, addMinutes } from '../utils/timeUtils';
import { loadMedicines, logDose, getDoseLogForMedicine, loadSettings } from './storageService';

let reminderCheckInterval = null;
let activeReminders = new Set();
let snoozedReminders = new Map();

export function startReminderEngine(onReminderTrigger) {
  if (reminderCheckInterval) {
    clearInterval(reminderCheckInterval);
  }

  const checkReminders = () => {
    const currentTime = getCurrentTime().time;
    const medicines = loadMedicines();
    const today = new Date().toISOString().split('T')[0];

    medicines.forEach(medicine => {
      const startDate = new Date(medicine.startDate).toISOString().split('T')[0];
      const endDate = medicine.endDate ? new Date(medicine.endDate).toISOString().split('T')[0] : null;

      if (today < startDate || (endDate && today > endDate)) {
        return;
      }

      medicine.times.forEach(scheduledTime => {
        const reminderKey = `${medicine.id}-${scheduledTime}-${today}`;

        const snoozedTime = snoozedReminders.get(reminderKey);
        if (snoozedTime && isSameTime(currentTime, snoozedTime)) {
          snoozedReminders.delete(reminderKey);
          activeReminders.delete(reminderKey);
        }

        const checkTime = snoozedTime || scheduledTime;

        if (isSameTime(currentTime, checkTime) && !activeReminders.has(reminderKey)) {
          const doseLog = getDoseLogForMedicine(medicine.id);
          const alreadyTaken = doseLog.some(entry =>
            entry.scheduledTime === scheduledTime &&
            (entry.action === 'taken' || entry.action === 'skipped')
          );

          if (!alreadyTaken) {
            activeReminders.add(reminderKey);
            onReminderTrigger({
              medicine,
              scheduledTime,
              reminderKey
            });
          }
        }
      });
    });
  };

  checkReminders();
  reminderCheckInterval = setInterval(checkReminders, 60000);
}

export function stopReminderEngine() {
  if (reminderCheckInterval) {
    clearInterval(reminderCheckInterval);
    reminderCheckInterval = null;
  }
  activeReminders.clear();
  snoozedReminders.clear();
}

export function handleReminderAction(reminderKey, medicineId, medicineName, scheduledTime, action) {
  const settings = loadSettings();

  if (action === 'taken') {
    logDose(medicineId, medicineName, scheduledTime, 'taken');
    activeReminders.delete(reminderKey);
    snoozedReminders.delete(reminderKey);
  } else if (action === 'snoozed') {
    const snoozedTime = addMinutes(getCurrentTime().time, settings.snoozeMinutes);
    snoozedReminders.set(reminderKey, snoozedTime);
    logDose(medicineId, medicineName, scheduledTime, 'snoozed');
  } else if (action === 'skipped') {
    logDose(medicineId, medicineName, scheduledTime, 'skipped');
    activeReminders.delete(reminderKey);
    snoozedReminders.delete(reminderKey);
  }
}

export function markDoseAsMissed(medicineId, medicineName, scheduledTime, reminderKey) {
  logDose(medicineId, medicineName, scheduledTime, 'missed');
  activeReminders.delete(reminderKey);
  snoozedReminders.delete(reminderKey);
}

export function getActiveReminders() {
  return Array.from(activeReminders);
}

export function clearReminderForKey(reminderKey) {
  activeReminders.delete(reminderKey);
  snoozedReminders.delete(reminderKey);
}
