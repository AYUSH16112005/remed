import { Bell } from 'lucide-react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import { formatTime } from '../../utils/timeUtils';
import { handleReminderAction } from '../../services/reminderService';

export default function ReminderAlert({ reminder, onDismiss, onActionComplete }) {
  if (!reminder) return null;

  const handleAction = (action) => {
    handleReminderAction(
      reminder.reminderKey,
      reminder.medicine.id,
      reminder.medicine.name,
      reminder.scheduledTime,
      action
    );
    onActionComplete(action);
    onDismiss();
  };

  return (
    <Modal
      isOpen={!!reminder}
      onClose={() => {}}
      size="medium"
      showCloseButton={false}
    >
      <div className="text-center py-4">
        <div className="mx-auto w-20 h-20 bg-sky-100 rounded-full flex items-center justify-center mb-6">
          <Bell size={40} className="text-sky-600" />
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Time for your medicine
        </h2>

        <div className="bg-gray-50 rounded-xl p-6 my-6">
          <p className="text-2xl font-bold text-gray-900 mb-2">
            {reminder.medicine.name}
          </p>
          <p className="text-xl text-gray-600 mb-2">
            {reminder.medicine.dosage}
          </p>
          <p className="text-lg text-gray-500">
            Scheduled for {formatTime(reminder.scheduledTime)}
          </p>
        </div>

        <div className="space-y-3">
          <Button
            variant="success"
            size="large"
            fullWidth
            onClick={() => handleAction('taken')}
          >
            Taken
          </Button>

          <div className="grid grid-cols-2 gap-3">
            <Button
              variant="warning"
              size="large"
              fullWidth
              onClick={() => handleAction('snoozed')}
            >
              Snooze 10 min
            </Button>

            <Button
              variant="ghost"
              size="large"
              fullWidth
              onClick={() => handleAction('skipped')}
            >
              Skip
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
}
