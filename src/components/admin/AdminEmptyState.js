export function AdminEmptyState({ title }) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm">
      <h2 className="text-lg font-semibold text-slate-900">{title}</h2>
      <p className="mt-2 text-sm text-slate-600">
        Live database data is not available for this view yet. No sample records or statistics are shown.
      </p>
    </section>
  );
}
