import { TopicList } from '../components/topics/TopicList';
import { ContentSection } from '../components/ui/ContentSection';

export function TopicsPage({ onRefresh, topics }) {
  return (
    <ContentSection
      action={
        <button
          className="min-h-11 rounded-lg bg-[#f2c14e] px-4 py-2 font-extrabold text-slate-950"
          onClick={onRefresh}
          type="button"
        >
          Atualizar
        </button>
      }
      title="Topicos"
    >
      <TopicList topics={topics} />
    </ContentSection>
  );
}
