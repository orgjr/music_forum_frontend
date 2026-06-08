import { useState } from 'react';
import { createAccount } from '../services/authService';

export function useRegistry() {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [responseStatus, setResponseStatus] = useState(null);

  async function registry(email, password, repassword) {
    setError('');
    setMessage('');

    const response = await createAccount(email, password, repassword);

    if (!response.ok) {
      let errorMessage = 'Ocorreu um erro ao criar a conta.';
      try {
        const data = await response.json();
        errorMessage = data.detail || data.message || JSON.stringify(data);
      } catch (e) {
        errorMessage = `Erro ${response.status}: ${response.statusText}`;
      }

      setError(errorMessage);
      setResponseStatus(response.status);
      return;
    }
    setMessage('Account created. Check your email.');
    setResponseStatus(response.status);
  }
  return {
    registry,
    message,
    responseStatus,
    error,
  };
}
