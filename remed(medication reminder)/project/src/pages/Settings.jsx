import { useState, useEffect } from 'react';
import { ArrowLeft, Save } from 'lucide-react';
import Button from '../components/common/Button';
import Toast from '../components/common/Toast';
import { loadSettings, saveSettings } from '../services/storageService';

export default function Settings({ onNavigate }) {
  const [settings, setSettings] = useState({
    soundEnabled: true,
    snoozeMinutes: 10,
    missedDoseThreshold: 30
  });
  const [toast, setToast] = useState({ show: false, message: '', type: 'success' });

  useEffect(() => {
    const loadedSettings = loadSettings();
    setSettings(loadedSettings);
  }, []);

  const handleChange = (field, value) => {
    setSettings(prev => ({ ...prev, [field]: value }));
  };

  const handleSave = () => {
    saveSettings(settings);
    setToast({
      show: true,
      message: 'Settings saved successfully!',
      type: 'success'
    });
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
        <h1 className="text-4xl font-bold text-gray-900">Settings</h1>
        <p className="text-lg text-gray-600 mt-2">
          Customize your reminder preferences
        </p>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8 space-y-6">
        <div className="flex items-center justify-between py-4 border-b border-gray-200">
          <div>
            <h3 className="text-xl font-semibold text-gray-900">Sound Notifications</h3>
            <p className="text-gray-600 mt-1">Play a sound when reminders trigger</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={settings.soundEnabled}
              onChange={(e) => handleChange('soundEnabled', e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-14 h-8 bg-gray-300 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-sky-300 rounded-full peer peer-checked:after:translate-x-6 peer-checked:after:border-white after:content-[''] after:absolute after:top-1 after:left-1 after:bg-white after:border-gray-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-sky-500"></div>
          </label>
        </div>

        <div className="py-4 border-b border-gray-200">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Snooze Duration</h3>
          <p className="text-gray-600 mb-4">How long to snooze reminders</p>
          <select
            value={settings.snoozeMinutes}
            onChange={(e) => handleChange('snoozeMinutes', parseInt(e.target.value))}
            className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
          >
            <option value={5}>5 minutes</option>
            <option value={10}>10 minutes</option>
            <option value={15}>15 minutes</option>
            <option value={30}>30 minutes</option>
          </select>
        </div>

        <div className="py-4">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Missed Dose Threshold</h3>
          <p className="text-gray-600 mb-4">
            Mark dose as missed if no action is taken within this time
          </p>
          <select
            value={settings.missedDoseThreshold}
            onChange={(e) => handleChange('missedDoseThreshold', parseInt(e.target.value))}
            className="w-full px-4 py-3 text-lg border border-gray-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-transparent"
          >
            <option value={15}>15 minutes</option>
            <option value={30}>30 minutes</option>
            <option value={60}>1 hour</option>
            <option value={120}>2 hours</option>
          </select>
        </div>

        <div className="pt-4">
          <Button
            variant="primary"
            size="large"
            fullWidth
            onClick={handleSave}
          >
            <Save size={20} className="inline mr-2" />
            Save Settings
          </Button>
        </div>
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
