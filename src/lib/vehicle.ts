import { VEHICLE_DATA } from '@/lib/constants';

export const getMakes = (): string[] => Object.keys(VEHICLE_DATA);

export const getModelsByMake = (make: string): string[] => {
  if (!make || !VEHICLE_DATA[make]) {
    return [];
  }

  return Object.keys(VEHICLE_DATA[make]);
};

export const getBadgesByMakeAndModel = (make: string, model: string): string[] => {
  if (!make || !model || !VEHICLE_DATA[make]?.[model]) {
    return [];
  }

  return VEHICLE_DATA[make][model];
};

export const isValidVehicleSelection = (
  make: string,
  model: string,
  badge: string
): boolean => {
  const badges = getBadgesByMakeAndModel(make, model);
  return badges.includes(badge);
};