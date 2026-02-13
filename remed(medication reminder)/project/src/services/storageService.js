const STORAGE_KEYS = {
  MEDICINES: 'dosetime_medicines',
  DOSE_LOG: 'dosetime_dose_log',
  SETTINGS: 'dosetime_settings'
};

export function saveMedicines(medicines) {
  try {
    localStorage.setItem(STORAGE_KEYS.MEDICINES, JSON.stringify(medicines));
    return true;
  } catch (error) {
    console.error('Error saving medicines:', error);
    return false;
  }
}

export function loadMedicines() {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.MEDICINES);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading medicines:', error);
    return [];
  }
}

export function addMedicine(medicine) {
  const medicines = loadMedicines();
  const newMedicine = {
    ...medicine,
    id: Date.now().toString(),
    createdAt: new Date().toISOString()
  };
  medicines.push(newMedicine);
  saveMedicines(medicines);
  return newMedicine;
}

export function updateMedicine(id, updates) {
  const medicines = loadMedicines();
  const index = medicines.findIndex(m => m.id === id);
  if (index !== -1) {
    medicines[index] = { ...medicines[index], ...updates };
    saveMedicines(medicines);
    return medicines[index];
  }
  return null;
}

export function deleteMedicine(id) {
  const medicines = loadMedicines();
  const filtered = medicines.filter(m => m.id !== id);
  saveMedicines(filtered);
  return true;
}

export function saveDoseLog(log) {
  try {
    localStorage.setItem(STORAGE_KEYS.DOSE_LOG, JSON.stringify(log));
    return true;
  } catch (error) {
    console.error('Error saving dose log:', error);
    return false;
  }
}

export function loadDoseLog() {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.DOSE_LOG);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading dose log:', error);
    return [];
  }
}

export function logDose(medicineId, medicineName, scheduledTime, action, timestamp = new Date().toISOString()) {
  const log = loadDoseLog();
  const entry = {
    id: Date.now().toString(),
    medicineId,
    medicineName,
    scheduledTime,
    action,
    timestamp
  };
  log.push(entry);
  saveDoseLog(log);
  return entry;
}

export function getDoseLogForMedicine(medicineId, date = new Date()) {
  const log = loadDoseLog();
  const dateStr = date.toISOString().split('T')[0];
  return log.filter(entry => {
    const entryDate = entry.timestamp.split('T')[0];
    return entry.medicineId === medicineId && entryDate === dateStr;
  });
}

export function saveSettings(settings) {
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    return true;
  } catch (error) {
    console.error('Error saving settings:', error);
    return false;
  }
}

export function loadSettings() {
  try {
    const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return data ? JSON.parse(data) : {
      soundEnabled: true,
      snoozeMinutes: 10,
      missedDoseThreshold: 30
    };
  } catch (error) {
    console.error('Error loading settings:', error);
    return {
      soundEnabled: true,
      snoozeMinutes: 10,
      missedDoseThreshold: 30
    };
  }
}
