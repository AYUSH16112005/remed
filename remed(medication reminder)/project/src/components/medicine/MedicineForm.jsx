import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import Button from '../common/Button';
import {
  validateMedicineName,
  validateDosage,
  validateTimes,
  validateDateRange
} from '../../utils/validation';

export default function MedicineForm({ onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    name: '',
    dosage: '',
    times: ['09:00'],
    startDate: new Date().toISOString().split('T')[0],
    endDate: ''
  });

  const [errors, setErrors] = useState({});

  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }
  };

  const handleAddTime = () => {
    setFormData(prev => ({
      ...prev,
      times: [...prev.times, '09:00']
    }));
  };

  const handleRemoveTime = (index) => {
    if (formData.times.length > 1) {
      setFormData(prev => ({
        ...prev,
        times: prev.times.filter((_, i) => i !== index)
      }));
    }
  };

  const handleTimeChange = (index, value) => {
    const newTimes = [...formData.times];
    newTimes[index] = value;
    setFormData(prev => ({ ...prev, times: newTimes }));
    if (errors.times) {
      setErrors(prev => ({ ...prev, times: null }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};

    const nameValidation = validateMedicineName(formData.name);
    if (!nameValidation.valid) {
      newErrors.name = nameValidation.error;
    }

    const dosageValidation = validateDosage(formData.dosage);
    if (!dosageValidation.valid) {
      newErrors.dosage = dosageValidation.error;
    }

    const timesValidation = validateTimes(formData.times);
    if (!timesValidation.valid) {
      newErrors.times = timesValidation.error;
    }

    const dateValidation = validateDateRange(formData.startDate, formData.endDate);
    if (!dateValidation.valid) {
      newErrors.startDate = dateValidation.error;
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    onSubmit(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="name" className="block text-lg font-semibold text-gray-700 mb-2">
          Medicine Name
        </label>
        <input
          type="text"
          id="name"
          value={formData.name}
          onChange={(e) => handleChange('name', e.target.value)}
          className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
          placeholder="e.g., Aspirin"
        />
        {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="dosage" className="block text-lg font-semibold text-gray-700 mb-2">
          Dosage
        </label>
        <input
          type="text"
          id="dosage"
          value={formData.dosage}
          onChange={(e) => handleChange('dosage', e.target.value)}
          className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
          placeholder="e.g., 1 tablet, 5ml"
        />
        {errors.dosage && <p className="mt-1 text-sm text-red-600">{errors.dosage}</p>}
      </div>

      <div>
        <label className="block text-lg font-semibold text-gray-700 mb-2">
          Reminder Times
        </label>
        <div className="space-y-3">
          {formData.times.map((time, index) => (
            <div key={index} className="flex gap-3">
              <input
                type="time"
                value={time}
                onChange={(e) => handleTimeChange(index, e.target.value)}
                className="flex-1 px-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
              />
              {formData.times.length > 1 && (
                <button
                  type="button"
                  onClick={() => handleRemoveTime(index)}
                  className="px-4 py-3 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <X size={24} />
                </button>
              )}
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={handleAddTime}
          className="mt-3 flex items-center gap-2 text-sky-600 hover:text-sky-700 font-medium"
        >
          <Plus size={20} />
          Add another time
        </button>
        {errors.times && <p className="mt-1 text-sm text-red-600">{errors.times}</p>}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="startDate" className="block text-lg font-semibold text-gray-700 mb-2">
            Start Date
          </label>
          <input
            type="date"
            id="startDate"
            value={formData.startDate}
            onChange={(e) => handleChange('startDate', e.target.value)}
            className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
          />
          {errors.startDate && <p className="mt-1 text-sm text-red-600">{errors.startDate}</p>}
        </div>

        <div>
          <label htmlFor="endDate" className="block text-lg font-semibold text-gray-700 mb-2">
            End Date (Optional)
          </label>
          <input
            type="date"
            id="endDate"
            value={formData.endDate}
            onChange={(e) => handleChange('endDate', e.target.value)}
            className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
          />
        </div>
      </div>

      <div className="flex gap-4 pt-4">
        <Button type="submit" variant="primary" size="large" fullWidth>
          Add Medicine
        </Button>
        {onCancel && (
          <Button type="button" variant="secondary" size="large" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </form>
  );
}
