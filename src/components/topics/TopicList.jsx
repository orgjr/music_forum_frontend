import { formatDate } from '../../helpers/date';

export function TopicList({ topics }) {
  if (!topics.length) {
    return <p className="m-0 text-slate-500">Nenhum topico encontrado.</p>;
  }

  return (
    <div className="grid gap-3.5">
      {topics.map((topic) => (
        <article
          className="grid gap-3.5 rounded-lg border border-stone-200 bg-white p-4"
          key={topic.id}
        >
          <div>
            <h3 className="mb-2 text-lg font-extrabold text-slate-900">
              {topic.title}
            </h3>
            <p className="m-0 text-slate-600">{topic.body}</p>
          </div>
          <footer className="flex flex-wrap gap-2">
            <Badge>{topic.group_name || 'sem grupo'}</Badge>
            <Badge>{topic.author_email || 'autor desconhecido'}</Badge>
            <Badge as="time" dateTime={topic.created_at}>
              {formatDate(topic.created_at)}
            </Badge>
            {topic.is_pinned ? <HighlightBadge>Fixado</HighlightBadge> : null}
            {topic.is_locked ? <HighlightBadge>Bloqueado</HighlightBadge> : null}
          </footer>
        </article>
      ))}
    </div>
  );
}

function Badge({ as: Component = 'span', children, ...props }) {
  return (
    <Component
      className="rounded-full bg-stone-100 px-2.5 py-1 text-xs font-extrabold text-slate-600"
      {...props}
    >
      {children}
    </Component>
  );
}

function HighlightBadge({ children }) {
  return (
    <strong className="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-extrabold text-amber-900">
      {children}
    </strong>
  );
}
