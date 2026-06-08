import { useState } from 'react';
import { ContentSection } from '../components/ui/ContentSection';

const initialForm = {
  group: '',
  title: '',
  body: '',
  is_pinned: false,
  is_locked: false,
};

export function NewTopicPage({ groups, isLoggedIn, onCreateTopic }) {
  const [form, setForm] = useState(initialForm);
  const selectedGroup = form.group || String(groups[0]?.id || '');

  async function handleSubmit(event) {
    event.preventDefault();
    await onCreateTopic({ ...form, group: selectedGroup });
    setForm((current) => ({
      ...current,
      title: '',
      body: '',
      is_pinned: false,
      is_locked: false,
    }));
  }

  function updateField(field, value) {
    setForm((current) => ({
      ...current,
      [field]: value,
    }));
  }

  return (
    <ContentSection
      meta={isLoggedIn ? 'autenticado' : 'login necessario'}
      title="Novo topico"
    >
      <form className="grid max-w-3xl gap-4" onSubmit={handleSubmit}>
        <label className="grid gap-2 text-sm font-extrabold text-slate-600">
          Grupo
          <select
            className="min-h-11 rounded-lg border border-stone-300 bg-white px-3 py-2 text-base font-normal text-slate-900"
            onChange={(event) => updateField('group', event.target.value)}
            required
            value={selectedGroup}
          >
            <option value="">Selecione</option>
            {groups.map((group) => (
              <option key={group.id} value={group.id}>
                {group.name}
              </option>
            ))}
          </select>
        </label>

        <label className="grid gap-2 text-sm font-extrabold text-slate-600">
          Titulo
          <input
            className="min-h-11 rounded-lg border border-stone-300 bg-white px-3 py-2 text-base font-normal text-slate-900"
            maxLength="180"
            onChange={(event) => updateField('title', event.target.value)}
            required
            value={form.title}
          />
        </label>

        <label className="grid gap-2 text-sm font-extrabold text-slate-600">
          Corpo
          <textarea
            className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-base font-normal text-slate-900"
            onChange={(event) => updateField('body', event.target.value)}
            required
            rows="7"
            value={form.body}
          />
        </label>

        <div className="flex flex-wrap gap-5">
          <label className="flex items-center gap-2 text-sm font-extrabold text-slate-600">
            <input
              checked={form.is_pinned}
              onChange={(event) =>
                updateField('is_pinned', event.target.checked)
              }
              type="checkbox"
            />
            Fixado
          </label>
          <label className="flex items-center gap-2 text-sm font-extrabold text-slate-600">
            <input
              checked={form.is_locked}
              onChange={(event) =>
                updateField('is_locked', event.target.checked)
              }
              type="checkbox"
            />
            Bloqueado
          </label>
        </div>

        <button
          className="min-h-11 w-fit rounded-lg bg-[#f2c14e] px-4 py-2 font-extrabold text-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
          disabled={!isLoggedIn}
          type="submit"
        >
          Publicar
        </button>
      </form>
    </ContentSection>
  );
}
