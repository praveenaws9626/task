type FileUploadProps = {
  onChange: (file: File | null) => void;
};

export default function FileUpload({ onChange }: FileUploadProps) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor="logbook" className="text-sm font-semibold text-slate-700">
        Logbook (plain text)
      </label>
      <input
        id="logbook"
        type="file"
        accept=".txt,text/plain"
        onChange={(event) => onChange(event.target.files?.[0] ?? null)}
        className="block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 file:mr-4 file:rounded-md file:border-0 file:bg-blue-600 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white"
      />
    </div>
  );
}