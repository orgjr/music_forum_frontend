import { NavLink } from 'react-router-dom';
import { routes } from '../../routes/routes';

export function Sidebar({ status, auth }) {
  const authLinkClass =
    'min-h-11 rounded-lg px-4 py-2 text-left font-bold transition bg-transparent text-[#d9e4e0] hover:bg-[#22313a] hover:text-white';

  return (
    <aside
      aria-label="Navegacao principal"
      className="fixed w-70 flex flex-col h-screen justify-between gap-8 bg-[#101820] p-6 text-[#edf4f2] sm:p-8"
    >
      <div className="grid gap-8">
        <div>
          <p className="mb-3 text-xs font-extrabold uppercase text-[#f2c14e]">
            Music Forum
          </p>
          <h1 className="text-3xl font-extrabold leading-tight text-white text-center">
            Seu fórum de música
          </h1>
        </div>

        <nav className="grid gap-2">
          {routes.map((item) => (
            <NavLink
              className={({ isActive }) =>
                `min-h-11 rounded-lg px-4 py-2 text-left font-bold transition ${
                  isActive
                    ? 'bg-[#22313a] text-white'
                    : 'bg-transparent text-[#d9e4e0] hover:bg-[#22313a] hover:text-white'
                }`
              }
              key={item.path}
              to={item.path}
            >
              {item.label}
            </NavLink>
          ))}
          {auth.isLoggedIn ? (
            <button onClick={auth.logout} className={authLinkClass}>
              Logout
            </button>
          ) : (
            <NavLink className={authLinkClass} to="/login">
              Login
            </NavLink>
          )}
        </nav>
      </div>

      <section
        aria-label="Status da API"
        className="grid gap-2 rounded-lg border border-[#31434f] p-4"
      >
        <span className="font-extrabold">{status}</span>
        <small className="break-words text-[#b7c7c1]">
          Django: http://127.0.0.1:8000
        </small>
      </section>
    </aside>
  );
}
