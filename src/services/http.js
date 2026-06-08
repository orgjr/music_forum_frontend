const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '';

export async function request(path, options = {}, config = {}) {
  const headers = {
    Accept: 'application/json',
    ...(options.body ? { 'Content-Type': 'application/json' } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    credentials: 'include',
    headers,
  });

  if (response.status === 401 && !config.skipAuthRefresh) {
    const refreshed = await refreshAccessToken();

    if (refreshed) {
      return request(path, options, { skipAuthRefresh: true });
    }
  }

  if (!response.ok) {
    throw new Error(await getErrorMessage(response));
  }

  if (response.status === 204) {
    return null;
  }

  return response.json();
}

async function refreshAccessToken() {
  const response = await fetch(`${API_BASE_URL}/api/token/refresh/`, {
    credentials: 'include',
    headers: {
      Accept: 'application/json',
    },
    method: 'POST',
  });

  return response.ok;
}

async function getErrorMessage(response) {
  try {
    const data = await response.json();
    return data.detail || data.message || JSON.stringify(data);
  } catch {
    return response.statusText || `Erro ${response.status}`;
  }
}
