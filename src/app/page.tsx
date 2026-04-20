'use client';

import { FormEvent, useMemo, useState } from 'react';
import FileUpload from '@/components/FileUpload';
import QuickSelectButtons from '@/components/QuickSelectButtons';
import SelectField from '@/components/SelectField';
import SubmissionResult from '@/components/SubmissionResult';
import { validateSubmission } from '@/lib/validation';
import { getBadgesByMakeAndModel, getMakes, getModelsByMake } from '@/lib/vehicle';
import { ApiErrorResponse, VehicleApiResponse, VehicleSelection } from '@/types/vehicle';

export default function HomePage() {
  const [make, setMake] = useState('');
  const [model, setModel] = useState('');
  const [badge, setBadge] = useState('');
  const [logbookFile, setLogbookFile] = useState<File | null>(null);
  const [result, setResult] = useState<VehicleApiResponse | null>(null);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const makeOptions = useMemo(() => getMakes(), []);
  const modelOptions = useMemo(() => getModelsByMake(make), [make]);
  const badgeOptions = useMemo(() => getBadgesByMakeAndModel(make, model), [make, model]);

  const handleMakeChange = (value: string) => {
    setMake(value);
    setModel('');
    setBadge('');
    setResult(null);
    setError('');
  };

  const handleModelChange = (value: string) => {
    setModel(value);
    setBadge('');
    setResult(null);
    setError('');
  };

  const handleQuickSelection = (selection: VehicleSelection) => {
    setMake(selection.make);
    setModel(selection.model);
    setBadge(selection.badge);
    setResult(null);
    setError('');
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError('');
    setResult(null);

    const validation = validateSubmission(make, model, badge, logbookFile);

    if (!validation.isValid) {
      setError(validation.message ?? 'Validation failed.');
      return;
    }

    const formData = new FormData();
    formData.append('make', make);
    formData.append('model', model);
    formData.append('badge', badge);

    if (logbookFile) {
      formData.append('logbook', logbookFile);
    }

    try {
      setIsSubmitting(true);

      const response = await fetch('/api/vehicle', {
        method: 'POST',
        body: formData
      });

      const data = (await response.json()) as VehicleApiResponse | ApiErrorResponse;

      if (!response.ok) {
        setError('message' in data ? data.message : 'Submission failed.');
        return;
      }

      setResult(data as VehicleApiResponse);
    } catch {
      setError('Something went wrong while submitting the form.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <main className="min-h-screen px-4 py-10">
      <div className="mx-auto max-w-3xl rounded-3xl bg-white p-6 shadow-lg md:p-8">
        <div className="mb-8 rounded-2xl bg-blue-700 px-6 py-8 text-white">
          <h1 className="text-3xl font-bold">Vehicle Selection Form</h1>
          <p className="mt-2 text-sm text-blue-100">
            Select a vehicle, upload a plain text logbook, and submit the data.
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          <QuickSelectButtons onSelect={handleQuickSelection} />

          <div className="grid gap-6 md:grid-cols-3">
            <SelectField
              id="make"
              label="Make"
              value={make}
              placeholder="Select make"
              options={makeOptions}
              onChange={handleMakeChange}
            />

            <SelectField
              id="model"
              label="Model"
              value={model}
              placeholder="Select model"
              options={modelOptions}
              onChange={handleModelChange}
              disabled={!make}
            />

            <SelectField
              id="badge"
              label="Badge"
              value={badge}
              placeholder="Select badge"
              options={badgeOptions}
              onChange={setBadge}
              disabled={!make || !model}
            />
          </div>

          <FileUpload onChange={setLogbookFile} />

          {error ? (
            <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          ) : null}

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex h-11 items-center justify-center rounded-lg bg-slate-900 px-5 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:bg-slate-400"
          >
            {isSubmitting ? 'Submitting...' : 'Submit'}
          </button>
        </form>

        {result ? (
          <div className="mt-8">
            <SubmissionResult result={result} />
          </div>
        ) : null}
      </div>
    </main>
  );
}