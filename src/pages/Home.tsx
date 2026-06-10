import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect, useMemo } from "react";
import { getPublicEvents } from "../services/PublicService";
import type { Event } from "../types/Event";

export default function Home() {
  const [events, setEvents] = useState<Event[]>([]);
  const [current, setCurrent] = useState(0);
  const [loaded, setLoaded] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await getPublicEvents();
        setEvents(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchEvents();
  }, []);

  const featuredEvents = useMemo(() => {
    const featured = events.filter((event) => event.featured);
    return featured.length > 0 ? featured : events;
  }, [events]);

  const categories = useMemo(
    () =>
      Array.from(
        new Set(events.map((event) => event.category).filter(Boolean))
      ).slice(0, 5),
    [events]
  );

  const navigate = useNavigate();
  const activeEvent = featuredEvents[current];

  const activeTitleSize = activeEvent
    ? activeEvent.title.length > 70
      ? "text-3xl sm:text-4xl lg:text-5xl"
      : activeEvent.title.length > 50
      ? "text-4xl sm:text-5xl lg:text-6xl"
      : "text-5xl sm:text-6xl lg:text-7xl"
    : "text-5xl sm:text-6xl lg:text-7xl";

  useEffect(() => {
    if (current >= featuredEvents.length) {
      setCurrent(0);
    }
  }, [featuredEvents.length, current]);

  const nextSlide = () => {
    if (!featuredEvents.length) return;
    setCurrent((prev) => (prev + 1) % featuredEvents.length);
  };

  const prevSlide = () => {
    if (!featuredEvents.length) return;
    setCurrent(
      (prev) => (prev - 1 + featuredEvents.length) % featuredEvents.length
    );
  };

  useEffect(() => {
    if (featuredEvents.length <= 1) return;

    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % featuredEvents.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [featuredEvents.length]);

  useEffect(() => {
    setLoaded(false);

    const timeout = setTimeout(() => {
      setLoaded(true);
    }, 120);

    return () => clearTimeout(timeout);
  }, [current]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(255,0,170,0.15),transparent_30%),radial-gradient(circle_at_85%_55%,rgba(100,0,70,0.22),transparent_38%),linear-gradient(180deg,#020202,#000)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.11] bg-[linear-gradient(rgba(255,255,255,0.08)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:72px_72px]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.12] bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.07)_0px,rgba(255,255,255,0.07)_1px,transparent_1px,transparent_5px)]" />

      <section className="relative border-b border-[#ff00aa]/25">
        <div className="mx-auto grid min-h-[760px] max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[0.85fr_1.15fr] lg:items-center">
          <div className="relative">
            <div className="absolute -left-7 top-0 h-36 w-px bg-[#ff00aa]/40" />
            <div className="absolute -left-10 top-14 h-6 w-6 rotate-45 border border-[#ff00aa]/70 shadow-[0_0_20px_rgba(255,0,170,0.35)]" />

            <p className="mb-6 text-xs font-black uppercase tracking-[0.55em] text-[#ff00aa]">
              Plataforma underground
            </p>

            <h1 className="uppercase leading-[0.82]">
              <span
                className="block text-[4.2rem] font-black tracking-[-0.09em] text-white sm:text-[5.7rem] lg:text-[6.8rem]"
                style={{
                  fontFamily: "Arial Black, Impact, sans-serif",
                  textShadow: "0 0 24px rgba(255,255,255,0.18)",
                  transform: "skew(-6deg)",
                }}
              >
                Música
              </span>

              <span
                className="block text-[4.2rem] font-black tracking-[-0.08em] text-[#ff00aa] sm:text-[5.7rem] lg:text-[7.1rem]"
                style={{
                  fontFamily: "Arial Black, Impact, sans-serif",
                  textShadow: "0 0 34px rgba(255,0,170,0.75)",
                  transform: "skew(-6deg)",
                }}
              >
                Emergente
              </span>
            </h1>

            <p className="mt-8 max-w-xl border-l border-[#ff00aa]/50 pl-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
              Boghotic conecta artistas, eventos y espacios independientes en
              una experiencia inspirada en el cyber sigilism, la cultura rave y
              la escena alternativa de Bogotá.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <Link
                to="/events"
                className="border border-[#ff00aa] bg-[#ff00aa] px-8 py-4 text-center text-xs font-black uppercase tracking-[0.28em] text-white transition hover:-translate-y-1 hover:bg-white hover:text-black hover:shadow-[0_0_35px_rgba(255,0,170,0.75)]"
              >
                Explorar eventos →
              </Link>

              <Link
                to="/artists"
                className="border border-white/20 bg-black/40 px-8 py-4 text-center text-xs font-black uppercase tracking-[0.28em] text-white transition hover:-translate-y-1 hover:border-[#ff00aa] hover:text-[#ff00aa] hover:shadow-[0_0_25px_rgba(255,0,170,0.35)]"
              >
                Ver artistas
              </Link>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -right-5 -top-5 h-24 w-24 rotate-45 border border-[#ff00aa]/60 bg-black/70 shadow-[0_0_55px_rgba(255,0,170,0.45)]" />
            <div className="absolute right-4 top-4 z-10 h-4 w-4 rotate-45 bg-[#ff00aa] shadow-[0_0_22px_#ff00aa]" />

            <div className="relative h-[720px] overflow-hidden border border-[#ff00aa]/45 bg-black/70 p-5 shadow-[0_0_70px_rgba(255,0,170,0.20)] backdrop-blur-xl transition hover:-translate-y-1 hover:shadow-[0_0_95px_rgba(255,0,170,0.28)]">
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,0,170,0.18),transparent_35%)]" />
              <div className="pointer-events-none absolute inset-0 opacity-[0.10] bg-[repeating-linear-gradient(135deg,rgba(255,0,170,0.22)_0px,rgba(255,0,170,0.22)_1px,transparent_1px,transparent_14px)]" />

              <div className="relative z-10 mb-4 flex items-center justify-between gap-4">
                <p className="border border-[#ff00aa]/45 bg-black/80 px-4 py-3 text-xs font-black uppercase tracking-[0.4em] text-[#ff00aa]">
                  Evento destacado
                </p>
                <span className="h-px flex-1 bg-[#ff00aa]/25" />
              </div>

              {activeEvent ? (
                <div
                  onClick={() => navigate(`/events?event=${activeEvent.id}`)}
                  className={`relative z-10 flex h-[625px] cursor-pointer flex-col transition-all duration-700 ease-out ${
                    loaded
                      ? "translate-y-0 opacity-100 blur-0"
                      : "translate-y-3 opacity-0 blur-sm"
                  }`}
                >
                  <div className="relative h-[410px] min-h-[410px] overflow-hidden border border-[#ff00aa]/30 bg-zinc-950 flex-shrink-0">
                    {activeEvent.imageUrl ? (
                      <img
                        src={activeEvent.imageUrl}
                        alt={activeEvent.title}
                        className="h-full w-full object-cover object-center contrast-105 brightness-100 transition duration-700 hover:scale-105"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle,rgba(255,0,170,0.22),transparent_60%)]">
                        <div className="relative flex h-60 w-60 items-center justify-center">
                          <span className="absolute h-60 w-px bg-[#ff00aa]/60" />
                          <span className="absolute h-px w-60 bg-[#ff00aa]/60" />
                          <span className="absolute h-40 w-40 rotate-45 border border-[#ff00aa]/60" />
                          <span className="absolute h-20 w-20 rotate-45 border border-white/20" />
                          <span className="h-7 w-7 rotate-45 bg-[#ff00aa] shadow-[0_0_30px_#ff00aa]" />
                        </div>
                      </div>
                    )}

                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute inset-0 opacity-[0.08] bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.08)_0px,rgba(255,255,255,0.08)_1px,transparent_1px,transparent_5px)]" />

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        prevSlide();
                      }}
                      className="absolute left-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#ff00aa]/50 bg-black/80 text-3xl text-white shadow-[0_0_25px_rgba(255,0,170,0.30)] backdrop-blur transition hover:-translate-x-1 hover:border-[#ff00aa] hover:bg-[#ff00aa] hover:text-black"
                    >
                      ‹
                    </button>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        nextSlide();
                      }}
                      className="absolute right-4 top-1/2 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-[#ff00aa]/50 bg-black/80 text-3xl text-white shadow-[0_0_25px_rgba(255,0,170,0.30)] backdrop-blur transition hover:translate-x-1 hover:border-[#ff00aa] hover:bg-[#ff00aa] hover:text-black"
                    >
                      ›
                    </button>
                  </div>

                  <div className="relative flex flex-1 flex-col justify-between border-x border-b border-[#ff00aa]/25 bg-black/80 p-5">
                    <div>
                      <p className="mb-3 inline-flex border border-[#ff00aa]/45 bg-[#ff00aa]/10 px-4 py-2 text-[10px] font-black uppercase tracking-[0.3em] text-[#ff00aa]">
                        {activeEvent.category || "Sin categoría"}
                      </p>

                      <h2
                        className={`line-clamp-2 ${activeTitleSize} leading-[0.9] break-words text-white`}
                        style={{
                          fontFamily: "Arial Black, Impact, sans-serif",
                          textShadow: "0 0 24px rgba(255,0,170,0.45)",
                          letterSpacing: "-0.05em",
                          transform: "skew(-4deg)",
                        }}
                      >
                        {activeEvent.title}
                      </h2>

                      <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-zinc-300">
                        {activeEvent.description ||
                          "Sin descripción disponible."}
                      </p>
                      <Link
                        to={`/events?event=${activeEvent.id}`}
                        className="mt-5 inline-flex text-xs font-black uppercase tracking-[0.28em] text-[#ff00aa] transition hover:text-white"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Ver detalles →
                      </Link>
                    </div>

                    <div className="mt-5 grid gap-4 border-t border-[#ff00aa]/25 pt-4 sm:grid-cols-2">
                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500">
                          Fecha
                        </p>
                        <p className="mt-2 text-sm font-semibold text-white">
                          {new Date(activeEvent.date).toLocaleString()}
                        </p>
                      </div>

                      <div>
                        <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-500">
                          Lugar
                        </p>
                        <p className="mt-2 line-clamp-2 text-sm font-semibold text-white">
                          {activeEvent.location}
                        </p>
                      </div>
                    </div>

                    <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-3">
                      {featuredEvents.map((event, index) => (
                        <button
                          key={event.id}
                          onClick={() => setCurrent(index)}
                          aria-label={`Ir al evento ${index + 1}`}
                          className="flex h-3 w-12 items-center justify-center"
                        >
                          <span
                            className={`block h-2 w-2 origin-center rounded-full transition-all ${
                              index === current
                                ? "bg-[#ff00aa] shadow-[0_0_18px_#ff00aa]"
                                : "bg-white/30 hover:bg-[#ff00aa]/60"
                            }`}
                            style={{
                              transform:
                                index === current
                                  ? "scaleX(6)"
                                  : "scaleX(1)",
                            }}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              ) : (
                <div className="relative border border-white/10 bg-white/[0.025] p-8 text-zinc-500">
                  No hay eventos disponibles.
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="relative mx-auto grid max-w-7xl gap-6 px-6 py-16 md:grid-cols-3">
        {[
          { value: events.length, label: "Eventos activos" },
          { value: categories.length, label: "Géneros visibles" },
          { value: "100%", label: "Escena independiente" },
        ].map((item) => (
          <div
            key={item.label}
            className="group relative overflow-hidden border border-white/10 bg-black/70 p-8 shadow-[0_0_45px_rgba(255,0,170,0.06)] transition hover:-translate-y-1 hover:border-[#ff00aa]/60 hover:shadow-[0_0_45px_rgba(255,0,170,0.18)]"
          >
            <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#ff00aa]/10 blur-3xl transition group-hover:bg-[#ff00aa]/20" />

            <p className="text-6xl font-black text-[#ff00aa] drop-shadow-[0_0_18px_rgba(255,0,170,0.45)]">
              {item.value}
            </p>

            <p className="mt-3 text-xs font-bold uppercase tracking-[0.32em] text-zinc-400">
              {item.label}
            </p>
          </div>
        ))}
      </section>

      <section className="relative mx-auto max-w-7xl px-6 pb-20">
        <div className="border-y border-[#ff00aa]/25 py-10">
          <p className="text-xs font-black uppercase tracking-[0.45em] text-[#ff00aa]">
            Géneros encontrados
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {categories.length > 0 ? (
              categories.map((category) => (
                <span
                  key={category}
                  className="border border-white/10 bg-black/60 px-5 py-3 text-xs font-bold uppercase tracking-[0.25em] text-zinc-200 transition hover:border-[#ff00aa] hover:text-[#ff00aa] hover:shadow-[0_0_18px_rgba(255,0,170,0.25)]"
                >
                  {category}
                </span>
              ))
            ) : (
              <span className="text-zinc-500">Sin categorías todavía.</span>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}