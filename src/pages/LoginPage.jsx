import { useState } from 'react';
import { Link } from 'react-router-dom';

export function LoginPage({ auth }) {
  const [credentials, setCredentials] = useState({ email: '', password: '' });

  function handleSubmit(event) {
    event.preventDefault();
    auth.login(credentials.email, credentials.password);
  }

  return (
    <section className="flex justify-center items-center grid h-full text-[#edf4f2]">
      <div className="w-full max-w-md rounded-3xl border border-[#31434f] bg-[#101820]/95 p-8 shadow-[0_25px_60px_rgba(0,0,0,0.25)] backdrop-blur-sm">
        <div className="mb-8 text-center">
          <p className="text-sm font-extrabold uppercase tracking-[0.3em] text-[#f2c14e]">
            Music Forum
          </p>
          <h1 className="mt-4 text-3xl font-extrabold leading-tight text-white">
            Entrar na sua conta
          </h1>
          <p className="mt-2 text-sm text-[#b7c7c1]">
            Use seu email e senha para acessar o painel do fórum.
          </p>
        </div>

        <form className="grid gap-5" onSubmit={handleSubmit}>
          <label className="grid gap-2 text-sm font-semibold text-[#edf4f2]">
            Email
            <input
              className="min-h-11 rounded-2xl border border-[#31434f] bg-[#101820] px-4 py-3 text-[#edf4f2] outline-none transition focus:border-[#f2c14e] focus:ring-2 focus:ring-[#f2c14e]/25"
              onChange={(event) =>
                setCredentials((current) => ({
                  ...current,
                  email: event.target.value,
                }))
              }
              placeholder="seu@email.com"
              type="email"
              value={credentials.email}
              required
            />
          </label>

          <label className="grid gap-2 text-sm font-semibold text-[#edf4f2]">
            Senha
            <input
              className="min-h-11 rounded-2xl border border-[#31434f] bg-[#101820] px-4 py-3 text-[#edf4f2] outline-none transition focus:border-[#f2c14e] focus:ring-2 focus:ring-[#f2c14e]/25"
              onChange={(event) =>
                setCredentials((current) => ({
                  ...current,
                  password: event.target.value,
                }))
              }
              placeholder="********"
              type="password"
              value={credentials.password}
              required
            />
          </label>

          {auth.error ? (
            <p className="rounded-2xl bg-red-600/10 px-4 py-3 text-sm text-red-100">
              {auth.error}
            </p>
          ) : null}

          <button
            className="min-h-11 rounded-2xl bg-[#f2c14e] px-5 py-3 text-sm font-extrabold uppercase tracking-[0.12em] text-[#101820] transition hover:bg-[#e0b14f]"
            type="submit"
          >
            Entrar
          </button>
        </form>
        <div>
          <Link
            className="m-2 flex justify-center text-sm text-blue-400 hover:text-blue-500 hover:underline"
            to="/create-account"
          >
            Crie sua conta
          </Link>
        </div>
        <div className="mt-6 rounded-2xl border border-[#31434f] bg-[#18212c] p-4 text-sm text-[#b7c7c1]">
          <p className="font-semibold text-[#edf4f2]">Status atual</p>
          <p>{auth.status || 'Aguardando ação do usuário.'}</p>
        </div>
      </div>
    </section>
  );
}
