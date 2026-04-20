import { isValidVehicleSelection } from '@/lib/vehicle';

type ValidationResult = {
  isValid: boolean;
  message?: string;
};

export const validateSubmission = (
  make: string,
  model: string,
  badge: string,
  logbookFile: File | null
): ValidationResult => {
  if (!make || !model || !badge) {
    return {
      isValid: false,
      message: 'Make, model and badge are required.'
    };
  }

  if (!isValidVehicleSelection(make, model, badge)) {
    return {
      isValid: false,
      message: 'Selected make, model and badge combination is invalid.'
    };
  }

  if (!logbookFile) {
    return {
      isValid: false,
      message: 'Please upload a logbook text file.'
    };
  }

  if (logbookFile.type !== 'text/plain') {
    return {
      isValid: false,
      message: 'Only plain text logbook files are allowed.'
    };
  }

  return { isValid: true };
};