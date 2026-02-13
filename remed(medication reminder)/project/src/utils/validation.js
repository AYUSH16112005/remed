export function validateMedicineName(name) {
  if (!name || name.trim().length === 0) {
    return { valid: false, error: 'Medicine name is required' };
  }
  if (name.length < 2) {
    return { valid: false, error: 'Medicine name must be at least 2 characters' };
  }
  if (name.length > 100) {
    return { valid: false, error: 'Medicine name is too long' };
  }
  return { valid: true };
}

export function validateDosage(dosage) {
  if (!dosage || dosage.trim().length === 0) {
    return { valid: false, error: 'Dosage is required' };
  }
  if (dosage.length > 50) {
    return { valid: false, error: 'Dosage description is too long' };
  }
  return { valid: true };
}

export function validateTimes(times) {
  if (!times || times.length === 0) {
    return { valid: false, error: 'At least one reminder time is required' };
  }
  for (const time of times) {
    const timeRegex = /^([0-1]?[0-9]|2[0-3]):[0-5][0-9]$/;
    if (!timeRegex.test(time)) {
      return { valid: false, error: 'Invalid time format' };
    }
  }
  return { valid: true };
}

export function validateDateRange(startDate, endDate) {
  if (!startDate) {
    return { valid: false, error: 'Start date is required' };
  }
  const start = new Date(startDate);
  if (isNaN(start.getTime())) {
    return { valid: false, error: 'Invalid start date' };
  }
  if (endDate) {
    const end = new Date(endDate);
    if (isNaN(end.getTime())) {
      return { valid: false, error: 'Invalid end date' };
    }
    if (end < start) {
      return { valid: false, error: 'End date must be after start date' };
    }
  }
  return { valid: true };
}
