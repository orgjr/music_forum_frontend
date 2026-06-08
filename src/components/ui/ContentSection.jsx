export function ContentSection({ action, children, meta, title }) {
  return (
    <section className="grid gap-4 rounded-lg border border-stone-200 bg-white p-5">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2 className="m-0 text-2xl font-extrabold text-slate-900">{title}</h2>
        {action || (meta ? <span className="font-extrabold text-slate-500">{meta}</span> : null)}
      </div>
      {children}
    </section>
  );
}
