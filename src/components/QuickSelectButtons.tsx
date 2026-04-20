import { QUICK_SELECTIONS } from '@/lib/constants';
import { VehicleSelection } from '@/types/vehicle';

type QuickSelectButtonsProps = {
  onSelect: (selection: VehicleSelection) => void;
};

export default function QuickSelectButtons({ onSelect }: QuickSelectButtonsProps) {
  return (
    <div className="flex flex-wrap gap-3">
      {QUICK_SELECTIONS.map((item) => (
        <button
          key={item.label}
          type="button"
          onClick={() =>
            onSelect({
              make: item.make,
              model: item.model,
              badge: item.badge
            })
          }
          className="rounded-lg border border-blue-200 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700 transition hover:bg-blue-100"
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}