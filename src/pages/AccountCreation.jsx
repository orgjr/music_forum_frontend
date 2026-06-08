import { useState } from 'react';
import { ContentSection } from '../components/ui/ContentSection';
import { useRegistry } from '../hooks/useRegistry';

export function AccountCreation() {
  const [accountData, setAccountData] = useState({
    email: '',
    password: '',
    repassword: '',
  });
  const createAccount = useRegistry();

  async function handleSubmit(e) {
    e.preventDefault();

    try {
      await createAccount.registry(
        accountData.email,
        accountData.password,
        accountData.repassword,
      );
    } catch (err) {
      console.log((await createAccount.error) || 'sal');
      console.error('Erro na submissão:', err);
    }
  }

  return (
    <div className="flex items-center justify-center">
      <ContentSection>
        <div className="grid gap-4">
          <form className="grid min-w-3xl gap-4" onSubmit={handleSubmit}>
            <label className="grid gap-2 text-sm font-extrabold text-slate-600">
              E-mail
              <input
                type="email"
                className="min-h-11 rounded-lg border border-stone-300 bg-white px-3 py-2 text-base font-normal text-slate-900"
                onChange={(e) =>
                  setAccountData((current) => ({
                    ...current,
                    email: e.target.value,
                  }))
                }
                value={accountData.email}
                required
              />
            </label>

            <label className="grid gap-2 text-sm font-extrabold text-slate-600">
              Senha
              <input
                type="password"
                className="min-h-11 rounded-lg border border-stone-300 bg-white px-3 py-2 text-base font-normal text-slate-900"
                maxLength="128"
                onChange={(e) =>
                  setAccountData((current) => ({
                    ...current,
                    password: e.target.value,
                  }))
                }
                value={accountData.password}
                required
              />
            </label>

            <label className="grid gap-2 text-sm font-extrabold text-slate-600">
              Digite a senha novamente
              <input
                type="password"
                className="rounded-lg border border-stone-300 bg-white px-3 py-2 text-base font-normal text-slate-900"
                maxLength="128"
                onChange={(e) =>
                  setAccountData((current) => ({
                    ...current,
                    repassword: e.target.value,
                  }))
                }
                value={accountData.repassword}
                required
              />
            </label>

            <button
              className="min-h-11 w-fit rounded-lg bg-[#f2c14e] px-4 py-2 font-extrabold text-slate-950 disabled:cursor-not-allowed disabled:opacity-50"
              type="submit"
            >
              Criar conta
            </button>
          </form>

          {createAccount.error ? (
            <div className="rounded bg-red-100 p-3 text-red-700">
              {createAccount.error}
            </div>
          ) : null}

          {createAccount.message ? (
            <div className="rounded bg-green-100 p-3 text-green-700">
              {createAccount.message}
            </div>
          ) : null}
        </div>
      </ContentSection>
    </div>
  );
}
