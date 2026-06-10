import { useEffect, useState } from "react";
import { getPublicEvents } from "../services/PublicService";
import type { Event } from "../types/Event";
import type { Artist } from "../types/Artists";
import { MapContainer, Marker, TileLayer } from "react-leaflet";
import L from "leaflet";
import {useSearchParams} from "react-router-dom";

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

export default function Events() {
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedEvent, setSelectedEvent] = useState<Event | null>(null);
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("Todos");
  const [searchParams] = useSearchParams();

  const genres = [
    "Todos",
    ...Array.from(
      new Set(events.map((event) => event.category).filter(Boolean))
    ),
  ];

  const filteredEvents =
    selectedGenre === "Todos"
      ? events
      : events.filter((event) => event.category === selectedGenre);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await getPublicEvents();
        setEvents(data);
      } catch (err) {
        console.error(err);
        setError("No se pudieron cargar los eventos");
      } finally {
        setLoading(false);
      }
    };
    fetchEvents();
  }, []);
   useEffect(() => {
    const eventId = searchParams.get("event");

    if (!eventId || events.length === 0) return;

    const foundEvent = events.find(
      (event) => String(event.id) === String(eventId)
    );

    if (foundEvent) {
      setSelectedEvent(foundEvent);
      const target = document.getElementById(`event-${eventId}`);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    }
  }, [searchParams, events]);

  return (
    <main className="relative min-h-screen overflow-hidden bg-black px-6 py-16 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_15%_10%,rgba(255,0,170,0.11),transparent_30%),radial-gradient(circle_at_85%_65%,rgba(90,0,60,0.2),transparent_38%),linear-gradient(180deg,#020202,#000)]" />

      <section className="relative mx-auto max-w-7xl">
        <div className="mb-14 border-b border-[#ff00aa]/20 pb-10">
          <p className="text-xs font-black uppercase tracking-[0.55em] text-[#ff00aa]">
            Boghotic events
          </p>

          <h1 className="font-logo mt-5 text-7xl font-normal leading-[0.85] text-white sm:text-8xl lg:text-[9rem]">
            Eventos
            <span className="block text-[#ff00aa]">
              Underground
            </span>
          </h1>
        </div>

        <div className="mb-8 flex flex-wrap gap-4">
          {genres.map((genre) => (
            <button
              key={genre}
              onClick={() => setSelectedGenre(genre)}
              className={`rounded-full border px-4 py-2 text-sm font-bold uppercase tracking-[0.3em] transition duration-300 ${
                selectedGenre === genre
                  ? "border-[#ff00aa] bg-[#ff00aa] text-black"
                  : "border-white/10 bg-black/70 text-zinc-400 hover:border-[#ff00aa]/50"
              }`}
            >
              {genre}
            </button>
          ))}
        </div>

{loading && (
  <div className="border border-white/10 bg-black/60 p-8 text-zinc-400">
    Cargando eventos...
  </div>
)}

{error && (
  <div className="border border-[#ff00aa]/30 bg-[#ff00aa]/10 p-8 text-[#ff00aa]">
    {error}
  </div>
)}
{!loading && !error &&(
        <div className="grid gap-7 lg:grid-cols-2">
          {filteredEvents.map((event) => (
            <article
              id={`event-${event.id}`}
              key={event.id}
              onClick={() => setSelectedEvent(event)}
              className="group relative cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-black/70 p-6 transition duration-300 hover:-translate-y-1 hover:border-[#ff00aa]/50 hover:shadow-[0_0_45px_rgba(255,0,170,0.15)]"
            >
              <div className="relative grid gap-6 md:grid-cols-[0.75fr_1.25fr]">
                <div className="relative min-h-[260px] overflow-hidden rounded-2xl border border-white/10 bg-zinc-950">
                  {event.imageUrl ? (
                    <img
                      src={event.imageUrl}
                      alt={event.title}
                      loading="lazy"
                      className="h-full min-h-[260px] w-full object-cover grayscale contrast-125 brightness-75 transition duration-500 group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-90"
                    />
                  ) : (
                    <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle,rgba(255,0,170,0.2),transparent_60%)]">
                      <span className="text-[#ff00aa]">
                        Sin flyer
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />

                  <span className="absolute bottom-4 left-4 rounded-full border border-[#ff00aa]/50 bg-black/80 px-4 py-2 text-[10px] font-black uppercase tracking-[0.3em] text-[#ff00aa]">
                    {event.category || "Sin categoría"}
                  </span>
                </div>

                <div>
                  <p className="text-[10px] font-black uppercase tracking-[0.35em] text-zinc-600">
                    Click para abrir
                  </p>

                  <h2 className="font-logo mt-3 text-5xl leading-none text-white">
                    {event.title}
                  </h2>

                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.28em] text-[#ff00aa]">
                    {event.location}
                  </p>

                  <p className="mt-5 line-clamp-4 text-sm leading-relaxed text-zinc-400">
                    {event.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
)}
      </section>

      {selectedEvent && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/85 px-6 backdrop-blur-md">
          <div className="relative max-h-[90vh] w-full max-w-6xl overflow-y-auto rounded-[2rem] border border-[#ff00aa]/40 bg-[#050505] p-8 shadow-[0_0_60px_rgba(255,0,170,0.25)]">
            <button
              onClick={() => setSelectedEvent(null)}
              className="absolute right-5 top-5 z-20 rounded-full border border-white/20 px-4 py-2 text-xl text-white transition hover:border-[#ff00aa] hover:text-[#ff00aa]"
            >
              ×
            </button>

            <div className="relative grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
              <div className="relative min-h-[420px] overflow-hidden rounded-3xl border border-white/10 bg-zinc-950">
                {selectedEvent.imageUrl ? (
                  <img
                    src={selectedEvent.imageUrl}
                    alt={selectedEvent.title}
                    className="h-full min-h-[420px] w-full object-cover contrast-105 brightness-100"
                  />
                ) : (
                  <div className="absolute inset-0 flex items-center justify-center bg-[radial-gradient(circle,rgba(255,0,170,0.24),transparent_60%)]">
                    <span className="text-[#ff00aa]">
                      Sin flyer
                    </span>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
              </div>

              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.45em] text-[#ff00aa]">
                  Event detail
                </p>

                <h2 className="font-logo mt-4 text-6xl leading-none text-white sm:text-7xl">
                  {selectedEvent.title}
                </h2>

                <p className="mt-5 text-xs font-bold uppercase tracking-[0.28em] text-[#ff00aa]">
                  {selectedEvent.location}
                </p>

                <p className="mt-6 leading-relaxed text-zinc-300">
                  {selectedEvent.description}
                </p>

                <div className="mt-7">
                  <p className="text-[10px] font-black uppercase tracking-[0.35em] text-[#ff00aa]">
                    Line up
                  </p>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {selectedEvent.artists.map((artist) => (
                      <button
                        key={artist.id}
                        type="button"
                        onClick={() => setSelectedArtist(artist)}
                        className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-3 text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-300 transition hover:border-[#ff00aa] hover:text-[#ff00aa]"
                      >
                        {artist.name}
                      </button>
                    ))}
                  </div>
                </div>

                {selectedEvent.latitude && selectedEvent.longitude && (
                  <div className="mt-7 overflow-hidden rounded-3xl border border-[#ff00aa]/30 bg-black">
                    <div className="border-b border-white/10 p-4">
                      <p className="text-[10px] font-black uppercase tracking-[0.35em] text-[#ff00aa]">
                        Ubicación del evento
                      </p>
                    </div>

                    <div className="h-[320px]">
                      <MapContainer
                        center={[
                          selectedEvent.latitude,
                          selectedEvent.longitude,
                        ]}
                        zoom={15}
                        scrollWheelZoom={false}
                        className="h-full w-full"
                      >
                        <TileLayer
                          attribution='&copy; OpenStreetMap contributors'
                          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                        />

                        <Marker
                          position={[
                            selectedEvent.latitude,
                            selectedEvent.longitude,
                          ]}
                          icon={markerIcon}
                        />
                      </MapContainer>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {selectedArtist && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/90 px-6 backdrop-blur-md">
          <div className="relative w-full max-w-4xl overflow-hidden rounded-[2rem] border border-[#ff00aa]/40 bg-black p-8 shadow-[0_0_60px_rgba(255,0,170,0.25)]">
            <button
              onClick={() => setSelectedArtist(null)}
              className="absolute right-5 top-5 z-20 rounded-full border border-white/20 px-4 py-2 text-xl text-white transition hover:border-[#ff00aa] hover:text-[#ff00aa]"
            >
              ×
            </button>

            <div className="relative grid gap-8 md:grid-cols-[0.8fr_1.2fr]">
              <div className="relative min-h-[360px] overflow-hidden rounded-3xl border border-white/10 bg-zinc-950">
                {selectedArtist.imageUrl ? (
                  <img
                    src={selectedArtist.imageUrl}
                    alt={selectedArtist.name}
                    className="h-full w-full object-cover contrast-105 brightness-100"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-[radial-gradient(circle,rgba(255,0,170,0.22),transparent_60%)]">
                    <span className="font-logo text-8xl text-white/70">
                      {selectedArtist.name?.charAt(0)}
                    </span>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
              </div>

              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.45em] text-[#ff00aa]">
                  Artist profile
                </p>

                <h2 className="font-logo mt-4 text-6xl leading-none text-white sm:text-7xl">
                  {selectedArtist.name}
                </h2>

                <p className="mt-5 text-xs font-bold uppercase tracking-[0.28em] text-[#ff00aa]">
                  {selectedArtist.genre} · {selectedArtist.city}
                </p>

                <p className="mt-6 leading-relaxed text-zinc-300">
                  {selectedArtist.bio}
                </p>

                <div className="mt-8 flex flex-wrap gap-3 border-t border-white/10 pt-6">
                  {selectedArtist.instagram && (
                    <a
                      href={selectedArtist.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-xs font-bold uppercase tracking-[0.22em] text-zinc-300 transition hover:border-[#ff00aa] hover:text-[#ff00aa]"
                    >
                      Instagram
                    </a>
                  )}

                  {selectedArtist.spotify && (
                    <a
                      href={selectedArtist.spotify}
                      target="_blank"
                      rel="noreferrer"
                      className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-xs font-bold uppercase tracking-[0.22em] text-zinc-300 transition hover:border-[#ff00aa] hover:text-[#ff00aa]"
                    >
                      Spotify
                    </a>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      {selectedEvent && (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 px-6">
    <div className="relative max-w-2xl border border-[#ff00aa] bg-black p-6 text-white shadow-[0_0_60px_rgba(255,0,170,0.35)]">
      <button
        onClick={() => setSelectedEvent(null)}
        className="absolute right-4 top-4 text-[#ff00aa]"
      >
        ✕
      </button>

      {selectedEvent.imageUrl && (
        <img
          src={selectedEvent.imageUrl}
          alt={selectedEvent.title}
          className="mb-5 h-72 w-full object-cover"
        />
      )}

      <p className="text-xs font-black uppercase tracking-[0.3em] text-[#ff00aa]">
        {selectedEvent.category || "Sin categoría"}
      </p>

      <h2 className="mt-3 text-5xl font-black">
        {selectedEvent.title}
      </h2>

      <p className="mt-4 text-zinc-300">
        {selectedEvent.description || "Sin descripción disponible."}
      </p>

      <div className="mt-6 border-t border-[#ff00aa]/30 pt-4 text-sm text-zinc-300">
        <p>Fecha: {new Date(selectedEvent.date).toLocaleString()}</p>
        <p>Lugar: {selectedEvent.location}</p>
      </div>
    </div>
  </div>
)}
    </main>
  );
}