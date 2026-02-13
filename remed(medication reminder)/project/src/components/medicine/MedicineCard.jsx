import { Clock, Calendar, Trash2 } from 'lucide-react';
import { formatTime, formatDate, sortTimesByNearest } from '../../utils/timeUtils';
import Button from '../common/Button';

export default function MedicineCard({ medicine, onDelete }) {
  const sortedTimes = sortTimesByNearest(medicine.times);
  const nextDose = sortedTimes[0];

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-2xl font-bold text-gray-900 mb-1">{medicine.name}</h3>
          <p className="text-lg text-gray-600">{medicine.dosage}</p>
        </div>
        <button
          onClick={() => onDelete(medicine.id)}
          className="text-gray-400 hover:text-red-500 transition-colors p-2"
          aria-label="Delete medicine"
        >
          <Trash2 size={20} />
        </button>
      </div>

      <div className="space-y-3">
        <div className="flex items-center gap-2 text-gray-700">
          <Clock size={20} className="text-sky-500" />
          <span className="font-semibold text-base">Next: {formatTime(nextDose)}</span>
        </div>

        <div className="flex items-start gap-2 text-gray-600">
          <Clock size={18} className="mt-1 flex-shrink-0" />
          <div className="flex flex-wrap gap-2">
            {medicine.times.map((time, index) => (
              <span
                key={index}
                className="px-3 py-1 bg-gray-100 rounded-full text-sm font-medium"
              >
                {formatTime(time)}
              </span>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-2 text-gray-600 text-sm">
          <Calendar size={18} className="flex-shrink-0" />
          <span>
            {formatDate(medicine.startDate)}
            {medicine.endDate && ` - ${formatDate(medicine.endDate)}`}
          </span>
        </div>
      </div>
    </div>
  );
}
