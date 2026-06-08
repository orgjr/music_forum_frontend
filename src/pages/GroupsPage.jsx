import { GroupGrid } from '../components/groups/GroupGrid';
import { ContentSection } from '../components/ui/ContentSection';

export function GroupsPage({ groups }) {
  return (
    <ContentSection meta={`${groups.length} encontrados`} title="Grupos">
      <GroupGrid groups={groups} />
    </ContentSection>
  );
}
