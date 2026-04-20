import {
  getBadgesByMakeAndModel,
  getMakes,
  getModelsByMake,
  isValidVehicleSelection
} from '@/lib/vehicle';

describe('vehicle helpers', () => {
  it('returns all makes', () => {
    expect(getMakes()).toEqual(['ford', 'bmw', 'tesla']);
  });

  it('returns models for a selected make', () => {
    expect(getModelsByMake('tesla')).toEqual(['Model 3']);
  });

  it('returns empty array for invalid make', () => {
    expect(getModelsByMake('audi')).toEqual([]);
  });

  it('returns empty array for empty make', () => {
    expect(getModelsByMake('')).toEqual([]);
  });

  it('returns badges for a selected make and model', () => {
    expect(getBadgesByMakeAndModel('ford', 'Ranger')).toEqual([
      'Raptor',
      'Ranger Raptor'
    ]);
  });

  it('returns empty array for invalid model', () => {
    expect(getBadgesByMakeAndModel('tesla', 'Model X')).toEqual([]);
  });

  it('returns empty array for empty values', () => {
    expect(getBadgesByMakeAndModel('', '')).toEqual([]);
  });

  it('validates a correct vehicle selection', () => {
    expect(isValidVehicleSelection('tesla', 'Model 3', 'Performance')).toBe(true);
  });

  it('rejects an incorrect vehicle selection', () => {
    expect(isValidVehicleSelection('tesla', 'Model 3', 'XR8')).toBe(false);
  });
});