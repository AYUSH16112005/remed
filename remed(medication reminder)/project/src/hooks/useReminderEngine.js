import { useState, useEffect, useCallback } from 'react';
import { startReminderEngine, stopReminderEngine } from '../services/reminderService';

export function useReminderEngine() {
  const [currentReminder, setCurrentReminder] = useState(null);

  const handleReminderTrigger = useCallback((reminder) => {
    setCurrentReminder(reminder);
  }, []);

  useEffect(() => {
    startReminderEngine(handleReminderTrigger);

    return () => {
      stopReminderEngine();
    };
  }, [handleReminderTrigger]);

  const dismissReminder = useCallback(() => {
    setCurrentReminder(null);
  }, []);

  return {
    currentReminder,
    dismissReminder
  };
}
