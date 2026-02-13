import { useState, useEffect } from 'react';
import { Plus, Clock } from 'lucide-react';
import MedicineList from '../components/medicine/MedicineList';
import Button from '../components/common/Button';
import { loadMedicines, deleteMedicine, loadDoseLog } from '../services/storageService';
import { formatTime, sortTimesByNearest, getCurrentTime } from '../utils/timeUtils';

export default function Dashboard({ onNavigate }) {
  const [medicines, setMedicines] = useState([]);
  const [upcomingReminders, setUpcomingReminders] = useState([]);

  useEffect(() => {
    loadData();
    const interval = setInterval(loadData, 60000);
    return () => clearInterval(interval);
  }, []);

  const loadData = () => {
    const loadedMedicines = loadMedicines();
    setMedicines(loadedMedicines);

    const today = new Date().toISOString().split('T')[0];
    const currentTime = getCurrentTime();
    const reminders = [];

    loadedMedicines.forEach(medicine => {
      const startDate = new Date(medicine.startDate).toISOString().split('T')[0];
      const endDate = medicine.endDate ? new Date(medicine.endDate).toISOString().split('T')[0] : null;

      if (today >= startDate && (!endDate || today <= endDate)) {
        const sortedTimes = sortTimesByNearest(medicine.times);
        const nextTime = sortedTimes[0];

        reminders.push({
          medicineName: medicine.name,
          dosage: medicine.dosage,
          time: nextTime,
          medicineId: medicine.id
        });
      }
    });

    reminders.sort((a, b) => {
      const [aHours, aMinutes] = a.time.split(':').map(Number);
      const [bHours, bMinutes] = b.time.split(':').map(Number);
      const aTotal = aHours * 60 + aMinutes;
      const bTotal = bHours * 60 + bMinutes;
      const currentMinutes = currentTime.hours * 60 + currentTime.minutes;

      const aDiff = aTotal >= currentMinutes ? aTotal - currentMinutes : (1440 - currentMinutes) + aTotal;
      const bDiff = bTotal >= currentMinutes ? bTotal - currentMinutes : (1440 - currentMinutes) + bTotal;

      return aDiff - bDiff;
    });

    setUpcomingReminders(reminders.slice(0, 5));
  };

  const handleDelete = (id) => {
    if (confirm('Are you sure you want to delete this medicine?')) {
      deleteMedicine(id);
      loadData();
    }
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-4xl font-bold text-gray-900">Your Medicines</h1>
          <p className="text-lg text-gray-600 mt-2">
            {medicines.length} {medicines.length === 1 ? 'medicine' : 'medicines'} active
          </p>
        </div>
        <Button
          variant="primary"
          size="large"
          onClick={() => onNavigate('add')}
        >
          <Plus size={24} className="inline mr-2" />
          Add Medicine
        </Button>
      </div>

      {upcomingReminders.length > 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-4">
            <Clock size={24} className="text-sky-500" />
            <h2 className="text-2xl font-bold text-gray-900">Upcoming Reminders</h2>
          </div>
          <div className="space-y-3">
            {upcomingReminders.map((reminder, index) => (
              <div
                key={index}
                className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
              >
                <div>
                  <p className="text-lg font-semibold text-gray-900">{reminder.medicineName}</p>
                  <p className="text-gray-600">{reminder.dosage}</p>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-sky-600">{formatTime(reminder.time)}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <MedicineList medicines={medicines} onDelete={handleDelete} />
    </div>
  );
}
