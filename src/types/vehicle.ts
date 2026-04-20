export type VehicleMap = Record<string, Record<string, string[]>>;

export type VehicleSelection = {
  make: string;
  model: string;
  badge: string;
};

export type VehicleApiResponse = VehicleSelection & {
  logbookContent: string;
};

export type ApiErrorResponse = {
  message: string;
};