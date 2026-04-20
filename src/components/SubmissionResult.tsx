import { VehicleApiResponse } from '@/types/vehicle';

type SubmissionResultProps = {
  result: VehicleApiResponse;
};

export default function SubmissionResult({ result }: SubmissionResultProps) {
  return (
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
      <h2 className="text-lg font-semibold text-emerald-900">Submission Result</h2>
      <div className="mt-4 grid gap-2 text-sm text-slate-800">
        <p>
          <span className="font-semibold">Make:</span> {result.make}
        </p>
        <p>
          <span className="font-semibold">Model:</span> {result.model}
        </p>
        <p>
          <span className="font-semibold">Badge:</span> {result.badge}
        </p>
      </div>
      <div className="mt-4">
        <p className="mb-2 text-sm font-semibold text-slate-800">Logbook Content</p>
        <pre className="overflow-x-auto rounded-lg bg-white p-4 text-sm text-slate-700">
          {result.logbookContent}
        </pre>
      </div>
    </div>
  );
}