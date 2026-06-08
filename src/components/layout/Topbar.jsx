export function Topbar({ onSearchChange, search }) {
  return (
    <header className="gap-2 lg:flex-row lg:items-end lg:justify-between">
      <div className="flex flex-col gap-2">
        <div className="flex flex-col">
          <span className="text-sm font-extrabold text-slate-600">Buscar</span>
          <input
            id="search"
            className="min-h-11 rounded-lg border border-stone-300 bg-white px-3 py-2 text-slate-900"
            onChange={(event) => onSearchChange(event.target.value)}
            placeholder="Topicos, grupos, autores..."
            type="search"
            value={search}
          />
        </div>
      </div>
    </header>
  );
}
