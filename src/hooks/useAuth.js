import { useEffect, useState } from 'react';
import {
  getSession,
  login as loginRequest,
  logout as logoutRequest,
} from '../services/authService';
import { useNavigate } from 'react-router-dom';

export function useAuth() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [status, setStatus] = useState('Verificando sessao...');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    let isMounted = true;

    async function loadSession() {
      try {
        const session = await getSession();

        if (isMounted) {
          setIsLoggedIn(Boolean(session.authenticated));
          setStatus(session.authenticated ? 'Sessao ativa.' : '');
        }
      } catch {
        if (isMounted) {
          setIsLoggedIn(false);
          setStatus('');
        }
      }
    }

    loadSession();

    return () => {
      isMounted = false;
    };
  }, []);

  async function login(email, password) {
    setError('');
    setStatus('Autenticando...');

    try {
      await loginRequest(email, password);
      setIsLoggedIn(true);
      setStatus('Login realizado.');
      navigate('/');
    } catch (requestError) {
      setError(requestError.message);
      setStatus('Falha no login.');
    }
  }

  async function logout() {
    setError('');

    try {
      await logoutRequest();
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setIsLoggedIn(false);
      setStatus('Sessao encerrada.');
    }
  }

  return {
    error,
    isLoggedIn,
    login,
    logout,
    status,
  };
}
