import { VehicleMap } from '@/types/vehicle';

export const VEHICLE_DATA: VehicleMap = {
  ford: {
    Ranger: ['Raptor', 'Ranger Raptor'],
    Falcon: ['XR6', 'XR8'],
    FalconUte: ['XR6', 'XR6 Turbo']
  },
  bmw: {
    '130i': ['xDrive 26d', 'xDrive 30d'],
    '240i': ['xDrive 30d', 'xDrive 50d'],
    '320i': ['xDrive 75d', 'xDrive 80d', 'xDrive 85d']
  },
  tesla: {
    'Model 3': ['Performance', 'Long Range']
  }
};

export const QUICK_SELECTIONS = [
  {
    label: 'Tesla Model 3 Performance',
    make: 'tesla',
    model: 'Model 3',
    badge: 'Performance'
  },
  {
    label: 'Ford Ranger Raptor',
    make: 'ford',
    model: 'Ranger',
    badge: 'Raptor'
  }
] as const;