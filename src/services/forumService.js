import { request } from './http';

export function getApiIndex() {
  return request('/api/');
}

export function getGroups(search = '') {
  const query = search ? `?search=${encodeURIComponent(search)}` : '';
  return request(`/api/groups/${query}`);
}

export function getTopics(search = '') {
  const params = new URLSearchParams({
    ordering: '-is_pinned,-created_at',
  });

  if (search) {
    params.set('search', search);
  }

  return request(`/api/topics/?${params.toString()}`);
}

export function createTopic(payload) {
  return request('/api/topics/', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}
