export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-2xl flex-col justify-center px-6 py-16">
      <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
        UrBudget
      </p>
      <h1 className="mt-2 text-3xl font-bold tracking-tight text-white">
        Canadian Personal Finance Hub
      </h1>
      <p className="mt-3 text-sm text-slate-400">
        Phase 1 scaffold ready. Core domain, ports, and services are being built
        inside-out in <code>src/core</code>.
      </p>
    </main>
  );
}
