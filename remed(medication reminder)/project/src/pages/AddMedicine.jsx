import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import MedicineForm from '../components/medicine/MedicineForm';
import Toast from '../components/common/Toast';
import Button from '../components/common/Button';
import { addMedicine } from '../services/storageService';

export default function AddMedicine({ onNavigate }) {
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  const handleSubmit = (formData) => {
    try {
      addMedicine(formData);
      setToast({
        show: true,
        message: 'Medicine added successfully!',
        type: 'success'
      });

      setTimeout(() => {
        onNavigate('dashboard');
      }, 1500);
    } catch (error) {
      setToast({
        show: true,
        message: 'Failed to add medicine. Please try again.',
        type: 'error'
      });
    }
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="mb-8">
        <Button
          variant="ghost"
          size="medium"
          onClick={() => onNavigate('dashboard')}
          className="mb-4"
        >
          <ArrowLeft size={20} className="inline mr-2" />
          Back to Dashboard
        </Button>
        <h1 className="text-4xl font-bold text-gray-900">Add New Medicine</h1>
        <p className="text-lg text-gray-600 mt-2">
          Fill in the details below to set up your medicine reminders
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
        <MedicineForm
          onSubmit={handleSubmit}
          onCancel={() => onNavigate('dashboard')}
        />
      </div>

      <Toast
        message={toast.message}
        type={toast.type}
        isVisible={toast.show}
        onClose={() => setToast({ ...toast, show: false })}
        position="top-center"
      />
    </div>
  );
}
