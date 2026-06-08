import { request } from './http';

export function login(email, password) {
  return request(
    '/api/token/',
    {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    },
    { skipAuthRefresh: true },
  );
}

export function logout() {
  return request(
    '/api/token/logout/',
    {
      method: 'POST',
    },
    { skipAuthRefresh: true },
  );
}

export function getSession() {
  return request('/api/auth/session/', {}, { skipAuthRefresh: true });
}

export function createAccount(email, password, repassword) {
  return request('/api/user/', {
    method: 'POST',
    body: JSON.stringify({ email, password, repassword }),
  });
}
