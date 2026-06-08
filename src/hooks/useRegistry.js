import { useState } from 'react';
import { createAccount } from '../services/authService';

export function useRegistry() {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  async function registry(email, password, repassword) {
    setError('');
    setMessage('');

    try {
      await createAccount(email, password, repassword);

      setMessage('Account created. Check your email.');
    } catch (err) {
      setError(err.message);
    }
  }
  return {
    registry,
    message,
    error,
  };
}
