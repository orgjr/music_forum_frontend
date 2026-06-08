export function GroupGrid({ groups }) {
  if (!groups.length) {
    return <p className="m-0 text-slate-500">Nenhum grupo encontrado.</p>;
  }

  return (
    <div className="grid gap-3.5 sm:grid-cols-[repeat(auto-fit,minmax(220px,1fr))]">
      {groups.map((group) => (
        <article
          className="grid gap-3 rounded-lg border border-stone-200 bg-white p-4"
          key={group.id}
        >
          <h3 className="text-lg font-extrabold text-slate-900">{group.name}</h3>
          <p className="m-0 text-slate-600">
            {group.description || 'Sem descricao.'}
          </p>
          <small className="w-fit rounded-full bg-stone-100 px-2.5 py-1 text-xs font-extrabold text-slate-600">
            {group.owner_email || 'sem proprietario'}
          </small>
        </article>
      ))}
    </div>
  );
}
