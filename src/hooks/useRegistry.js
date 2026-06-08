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
      const data = await response.json();

      setError(data.detail || JSON.stringify(data));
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
