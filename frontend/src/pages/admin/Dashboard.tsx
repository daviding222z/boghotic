import { Link } from "react-router-dom";

export default function Dashboard() {
  const cards = [
    {
      title: "Aprobar artistas",
      description: "Revisa solicitudes pendientes y aprueba perfiles.",
      path: "/admin/pending-artists",
      action: "Ver solicitudes",
    },
    {
      title: "Crear evento",
      description: "Publica nuevos eventos para la escena Boghotic.",
      path: "/admin/create-event",
      action: "Crear evento",
    },
    {
      title: "Asociar artistas",
      description: "Conecta artistas aprobados con eventos existentes.",
      path: "/admin/assign-artist",
      action: "Asociar",
    },
    {
  title: "Gestionar eventos",
  description: "Visualiza, organiza y elimina eventos.",
  path: "/admin/manage-events",
  action: "Gestionar",
},
  ];

  return (
    <main className="relative min-h-screen overflow-hidden bg-black px-6 py-16 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,0,170,0.10),transparent_28%),linear-gradient(180deg,#020202,#000)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:70px_70px]" />

      <section className="relative mx-auto max-w-7xl">
        <div className="mb-12 border-b border-[#ff00aa]/20 pb-10">
          <p className="text-xs font-black uppercase tracking-[0.55em] text-[#ff00aa]">
            Admin control
          </p>

          <h1 className="font-logo mt-5 text-7xl font-normal leading-[0.85] text-white sm:text-8xl lg:text-[9rem]">
            Panel
            <span className="block text-[#ff00aa]">Admin</span>
          </h1>

          <p className="mt-6 max-w-2xl border-l border-[#ff00aa]/30 pl-5 text-zinc-400">
            Gestiona artistas, eventos y asociaciones dentro de Boghotic.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {cards.map((card) => (
            <Link
              key={card.path}
              to={card.path}
              className="group relative overflow-hidden border border-white/10 bg-black/70 p-7 transition hover:-translate-y-1 hover:border-[#ff00aa]/60 hover:shadow-[0_0_35px_rgba(255,0,170,0.16)]"
            >
              <div className="absolute right-5 top-5 h-10 w-10 rotate-45 border border-[#ff00aa]/40" />
              <div className="absolute right-[34px] top-[34px] h-2 w-2 rotate-45 bg-[#ff00aa]" />

              <p className="text-[10px] font-black uppercase tracking-[0.35em] text-zinc-600">
                Module
              </p>

              <h2 className="mt-5 text-2xl font-black uppercase text-white">
                {card.title}
              </h2>

              <p className="mt-4 min-h-[72px] text-sm leading-relaxed text-zinc-400">
                {card.description}
              </p>

              <span className="mt-6 inline-flex border border-[#ff00aa]/50 px-4 py-3 text-xs font-black uppercase tracking-[0.22em] text-[#ff00aa] transition group-hover:bg-[#ff00aa] group-hover:text-white">
                {card.action}
              </span>
            </Link>
          ))}
        </div>
      </section>
    </main>
  );
}