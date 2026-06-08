import { Sidebar } from './Sidebar';

export function AppLayout({ children, error, status, auth }) {
  return (
    <main className="flex flex-col max-w-screen grid grid-cols-1 bg-stone-100 text-slate-900">
      <div>
        <Sidebar status={status} auth={auth} />
      </div>
      <div>
        <section className="max-w-screen h-screen ml-70 grid grid-rows-[auto_1fr] p-5 sm:p-7">
          <div>
            {error ? (
              <div className="mt-2">
                <p className="rounded-lg border border-red-300 bg-red-100 px-4 py-3 text-red-800">
                  {error}
                </p>
              </div>
            ) : null}
          </div>
          <div>{children}</div>
        </section>
      </div>
    </main>
  );
}
