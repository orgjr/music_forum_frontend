import { useMemo, useState } from 'react';
import { Navigate, Route, Routes, useNavigate } from 'react-router-dom';
import { routePaths } from './routes/routes';
import { useAuth } from './hooks/useAuth';
import { useForumData } from './hooks/useForumData';
import { AppLayout } from './components/layout/AppLayout';
import { DashboardPage } from './pages/DashboardPage';
import { GroupsPage } from './pages/GroupsPage';
import { LoginPage } from './pages/LoginPage';
import { NewTopicPage } from './pages/NewTopicPage';
import { TopicsPage } from './pages/TopicsPage';
import { AccountCreation } from './pages/AccountCreation';

function App() {
  const [search, setSearch] = useState('');
  const navigate = useNavigate();
  const auth = useAuth();
  const forum = useForumData(search);

  const stats = useMemo(
    () => [
      { label: 'Topicos', value: forum.topics.length },
      { label: 'Grupos', value: forum.groups.length },
      { label: 'API', value: forum.apiInfo ? 'online' : '...' },
    ],
    [forum.apiInfo, forum.groups.length, forum.topics.length],
  );

  return (
    <AppLayout
      error={forum.error || auth.error}
      status={forum.status || auth.status}
      auth={auth}
    >
      <Routes>
        <Route
          element={
            <DashboardPage
              onCreateTopic={() => navigate(routePaths.newTopic)}
              stats={stats}
              topics={forum.topics.slice(0, 4)}
              onSearchChange={setSearch}
            />
          }
          path={routePaths.dashboard}
        />
        <Route
          element={
            <TopicsPage
              onRefresh={() => forum.refreshData(search)}
              topics={forum.topics}
            />
          }
          path={routePaths.topics}
        />
        <Route
          element={<GroupsPage groups={forum.groups} />}
          path={routePaths.groups}
        />
        <Route
          element={
            <NewTopicPage
              groups={forum.groups}
              isLoggedIn={auth.isLoggedIn}
              onCreateTopic={(payload) =>
                forum.createTopicAndRefresh(payload, search, () =>
                  navigate(routePaths.topics),
                )
              }
            />
          }
          path={routePaths.newTopic}
        />
        <Route element={<LoginPage auth={auth} />} path={routePaths.login} />
        <Route
          element={<AccountCreation />}
          path={routePaths.createAccount}
        ></Route>
        <Route
          element={<Navigate replace to={routePaths.dashboard} />}
          path="*"
        />
      </Routes>
    </AppLayout>
  );
}

export default App;
