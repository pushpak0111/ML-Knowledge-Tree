type ValidationScreenProps = {
  errors: string[];
};

export function ValidationScreen({ errors }: ValidationScreenProps) {
  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <h1 className="text-lg font-semibold text-red-300">Knowledge base validation failed</h1>
      <p className="mt-2 text-sm text-zinc-400">{errors.length} problem{errors.length === 1 ? '' : 's'} in tree.json or src/content.</p>
      <ul className="mt-4 space-y-2 font-mono text-sm text-zinc-200">
        {errors.map((error) => (
          <li key={error} className="rounded border border-red-900/60 bg-red-950/40 px-3 py-2">
            {error}
          </li>
        ))}
      </ul>
    </main>
  );
}
