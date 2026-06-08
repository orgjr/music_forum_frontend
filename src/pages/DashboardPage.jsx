import { Topbar } from '../components/layout/Topbar';
import { TopicList } from '../components/topics/TopicList';
import { ContentSection } from '../components/ui/ContentSection';

export function DashboardPage({
  onCreateTopic,
  stats,
  topics,
  onSearchChange,
}) {
  return (
    <div className="flex flex-col gap-6">
      <Topbar onSearchChange={onSearchChange} />
      <section className="grid gap-6">
        <div className="grid gap-4 sm:grid-cols-3">
          {stats.map((item) => (
            <article
              className="grid gap-2 rounded-lg border border-stone-200 bg-white p-5"
              key={item.label}
            >
              <span className="font-bold text-slate-500">{item.label}</span>
              <strong className="text-3xl font-extrabold leading-none text-slate-900">
                {item.value}
              </strong>
            </article>
          ))}
        </div>

        <ContentSection
          action={
            <button
              className="min-h-11 rounded-lg bg-[#f2c14e] px-4 py-2 font-extrabold text-slate-950"
              onClick={onCreateTopic}
              type="button"
            >
              Novo topico
            </button>
          }
          title="Topicos recentes"
        >
          <TopicList topics={topics} />
        </ContentSection>
      </section>
    </div>
  );
}
