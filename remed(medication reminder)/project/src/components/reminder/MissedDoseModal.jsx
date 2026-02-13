import { AlertCircle } from 'lucide-react';
import Modal from '../common/Modal';
import Button from '../common/Button';
import { formatTime } from '../../utils/timeUtils';

export default function MissedDoseModal({ missedDose, onClose }) {
  if (!missedDose) return null;

  return (
    <Modal
      isOpen={!!missedDose}
      onClose={onClose}
      size="medium"
    >
      <div className="text-center py-4">
        <div className="mx-auto w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6">
          <AlertCircle size={40} className="text-red-600" />
        </div>

        <h2 className="text-3xl font-bold text-gray-900 mb-2">
          Missed Dose
        </h2>

        <div className="bg-gray-50 rounded-xl p-6 my-6">
          <p className="text-2xl font-bold text-gray-900 mb-2">
            {missedDose.medicine.name}
          </p>
          <p className="text-xl text-gray-600 mb-2">
            {missedDose.medicine.dosage}
          </p>
          <p className="text-lg text-gray-500">
            Scheduled for {formatTime(missedDose.scheduledTime)}
          </p>
        </div>

        <p className="text-gray-600 mb-6">
          This dose was marked as missed because no action was taken within the time window.
        </p>

        <Button
          variant="primary"
          size="large"
          fullWidth
          onClick={onClose}
        >
          Got it
        </Button>
      </div>
    </Modal>
  );
}
