import { useCallback, useEffect, useState } from 'react';
import { normalizeList } from '../helpers/api';
import {
  createTopic,
  getApiIndex,
  getGroups,
  getTopics,
} from '../services/forumService';

export function useForumData(search) {
  const [apiInfo, setApiInfo] = useState(null);
  const [groups, setGroups] = useState([]);
  const [topics, setTopics] = useState([]);
  const [status, setStatus] = useState('Carregando dados do Django...');
  const [error, setError] = useState('');

  const refreshData = useCallback(async (term = '') => {
    try {
      const [indexData, groupsData, topicsData] = await Promise.all([
        getApiIndex(),
        getGroups(term),
        getTopics(term),
      ]);

      setError('');
      setApiInfo(indexData);
      setGroups(normalizeList(groupsData));
      setTopics(normalizeList(topicsData));
      setStatus('Dados atualizados.');
    } catch (requestError) {
      setError(requestError.message);
      setStatus('Nao foi possivel carregar a API.');
    }
  }, []);

  useEffect(() => {
    async function loadData() {
      await refreshData(search);
    }

    loadData();
  }, [refreshData, search]);

  async function createTopicAndRefresh(payload, term = '', onSuccess) {
    setError('');
    setStatus('Criando topico...');

    try {
      await createTopic({
        ...payload,
        group: Number(payload.group),
      });
      await refreshData(term);
      setStatus('Topico publicado.');
      onSuccess?.();
    } catch (requestError) {
      setError(requestError.message);
      setStatus('Nao foi possivel criar o topico.');
    }
  }

  return {
    apiInfo,
    createTopicAndRefresh,
    error,
    groups,
    refreshData,
    status,
    topics,
  };
}
