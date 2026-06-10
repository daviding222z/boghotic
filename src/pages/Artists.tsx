import { useEffect, useMemo, useState } from "react";
import { getApprovedArtists } from "../services/PublicService";
import type { Artist } from "../types/Artists";

export default function Artists() {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedArtist, setSelectedArtist] = useState<Artist | null>(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("Todos");

  useEffect(() => {
    const fetchArtists = async () => {
      try {
        const data = await getApprovedArtists();
        setArtists(data);
      } catch (err) {
        console.error(err);
        setError("No se pudieron cargar los artistas");
      } finally {
        setLoading(false);
      }
    };

    fetchArtists();
  }, []);

 const genres = useMemo(() => {
  const normalizedGenres = artists
    .map((artist) => artist.genre?.trim())
    .filter((genre): genre is string => Boolean(genre))
    .map(
      (genre) =>
        genre.charAt(0).toUpperCase() + genre.slice(1).toLowerCase()
    );

  const uniqueGenres = Array.from(new Set(normalizedGenres));

  return ["Todos", ...uniqueGenres];
}, [artists]);

  const filteredArtists = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();

    return artists.filter((artist) => {
      const normalizedArtistGenre = artist.genre
  ? artist.genre.charAt(0).toUpperCase() +
    artist.genre.slice(1).toLowerCase()
  : "";

const matchesGenre =
  selectedGenre === "Todos" ||
  normalizedArtistGenre === selectedGenre;

      const matchesSearch =
        !search ||
        `${artist.name} ${artist.genre} ${artist.city}`
          .toLowerCase()
          .includes(search);

      return matchesGenre && matchesSearch;
    });
  }, [artists, selectedGenre, searchTerm]);

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedGenre("Todos");
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-black px-6 py-16 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,0,170,0.10),transparent_28%),radial-gradient(circle_at_80%_70%,rgba(90,0,60,0.18),transparent_35%),linear-gradient(180deg,#020202,#000)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:70px_70px]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.05)_0px,rgba(255,255,255,0.05)_1px,transparent_1px,transparent_5px)]" />

      <section className="relative mx-auto max-w-7xl">
        <div className="mb-10 border-b border-[#ff00aa]/20 pb-10">
          <p className="text-xs font-black uppercase tracking-[0.55em] text-[#ff00aa]">
            Boghotic artists
          </p>

          <h1 className="font-logo mt-5 text-7xl font-normal leading-[0.85] text-white sm:text-8xl lg:text-[9rem]">
            Artistas
            <span className="block text-[#ff00aa] drop-shadow-[0_0_22px_rgba(255,0,170,0.45)]">
              Emergentes
            </span>
          </h1>

          <p className="mt-6 max-w-2xl border-l border-[#ff00aa]/30 pl-5 text-zinc-400">
            Explora perfiles aprobados dentro de la escena musical independiente.
            Filtra por género o busca directamente el nombre del artista.
          </p>
        </div>

        <div className="mb-10 border border-white/10 bg-black/70 p-5">
          <div className="grid gap-5 lg:grid-cols-[1fr_0.7fr_auto] lg:items-end">
            <div>
              <label className="mb-2 block text-[10px] font-black uppercase tracking-[0.3em] text-[#ff00aa]">
                Buscar artista
              </label>

              <input
                type="text"
                placeholder="Escribe un nombre, género o ciudad..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border border-white/10 bg-black/70 px-4 py-4 text-white outline-none transition placeholder:text-zinc-700 focus:border-[#ff00aa]"
              />
            </div>

            <div>
              <label className="mb-2 block text-[10px] font-black uppercase tracking-[0.3em] text-[#ff00aa]">
                Filtrar género
              </label>

              <select
                value={selectedGenre}
                onChange={(e) => setSelectedGenre(e.target.value)}
                className="w-full border border-white/10 bg-black/70 px-4 py-4 text-white outline-none transition focus:border-[#ff00aa]"
              >
                {genres.map((genre) => (
                  <option key={genre} value={genre} className="bg-black">
                    {genre}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="button"
              onClick={clearFilters}
              className="border border-[#ff00aa]/50 bg-[#ff00aa]/10 px-5 py-4 text-xs font-black uppercase tracking-[0.22em] text-[#ff00aa] transition hover:bg-[#ff00aa] hover:text-white"
            >
              Limpiar
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-3 border-t border-white/10 pt-5">
            <span className="text-[10px] font-black uppercase tracking-[0.28em] text-zinc-600">
              Géneros
            </span>

            {genres.map((genre) => (
              <button
                key={genre}
                type="button"
                onClick={() => setSelectedGenre(genre)}
                className={`border px-4 py-2 text-[10px] font-black uppercase tracking-[0.22em] transition ${
                  selectedGenre === genre
                    ? "border-[#ff00aa] bg-[#ff00aa] text-white shadow-[0_0_18px_rgba(255,0,170,0.35)]"
                    : "border-white/10 bg-white/[0.03] text-zinc-400 hover:border-[#ff00aa]/50 hover:text-[#ff00aa]"
                }`}
              >
                {genre}
              </button>
            ))}

            <span className="ml-auto text-[10px] font-black uppercase tracking-[0.28em] text-zinc-600">
              {filteredArtists.length} resultados
            </span>
          </div>
        </div>

        {loading && (
          <div className="border border-white/10 bg-black/60 p-8 text-zinc-400">
            Cargando artistas...
          </div>
        )}

        {error && (
          <div className="border border-[#ff00aa]/30 bg-[#ff00aa]/10 p-8 text-[#ff00aa]">
            {error}
          </div>
        )}

        {!loading && !error && filteredArtists.length === 0 && (
          <div className="relative overflow-hidden border border-white/10 bg-black/70 p-12 text-center text-zinc-500">
            <div className="absolute inset-0 opacity-[0.08] bg-[repeating-linear-gradient(135deg,rgba(255,0,170,0.25)_0px,rgba(255,0,170,0.25)_1px,transparent_1px,transparent_14px)]" />

            <p className="relative text-sm uppercase tracking-[0.35em]">
              No se encontraron artistas con esos filtros.
            </p>
          </div>
        )}

        <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
          {filteredArtists.map((artist) => (
            <article
              key={artist.id}
              onClick={() => setSelectedArtist(artist)}
              className="group relative overflow-hidden border border-white/10 bg-black/70 transition duration-300 hover:-translate-y-1 hover:border-[#ff00aa]/40"
            >
              <div className="absolute right-4 top-4 z-20 h-10 w-10 rotate-45 border border-[#ff00aa]/40 bg-black/80" />
              <div className="absolute right-[29px] top-[29px] z-30 h-2.5 w-2.5 rotate-45 bg-[#ff00aa]" />

              <div className="relative h-64 overflow-hidden border-b border-white/10 bg-zinc-950">
                {artist.imageUrl ? (
                  <img
                    src={artist.imageUrl}
                    alt={artist.name}
                    className="h-full w-full object-cover grayscale contrast-125 brightness-75 transition duration-500 group-hover:scale-105 group-hover:grayscale-0 group-hover:brightness-90"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-[radial-gradient(circle,rgba(255,0,170,0.18),transparent_60%)]">
                    <div className="relative flex h-32 w-32 items-center justify-center">
                      <span className="absolute h-32 w-px bg-[#ff00aa]/50" />
                      <span className="absolute h-px w-32 bg-[#ff00aa]/50" />
                      <span className="absolute h-20 w-20 rotate-45 border border-[#ff00aa]/50" />

                      <span className="font-logo text-7xl text-white/70">
                        {artist.name?.charAt(0)}
                      </span>
                    </div>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
                <div className="absolute inset-0 opacity-[0.08] bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.08)_0px,rgba(255,255,255,0.08)_1px,transparent_1px,transparent_5px)]" />

                <span className="absolute bottom-4 left-4 border border-[#ff00aa]/50 bg-black/80 px-4 py-2 text-[10px] font-black uppercase tracking-[0.3em] text-[#ff00aa]">
                  {artist.genre || "Sin género"}
                </span>
              </div>

              <div className="relative p-6">
                <p className="text-[10px] font-black uppercase tracking-[0.35em] text-zinc-600">
                  Artist file
                </p>

                <h2 className="font-logo mt-3 text-5xl leading-none text-white">
                  {artist.name}
                </h2>

                <p className="mt-3 text-xs font-bold uppercase tracking-[0.28em] text-[#ff00aa]">
                  {artist.city || "Ciudad no registrada"}
                </p>

                <p className="mt-5 line-clamp-4 min-h-[96px] text-sm leading-relaxed text-zinc-400">
                  {artist.bio || "Este artista aún no ha agregado biografía."}
                </p>

                <div className="mt-6 flex flex-wrap gap-3 border-t border-white/10 pt-5">
                  {artist.instagram && (
                    <a
                      href={artist.instagram}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-zinc-300 transition hover:border-[#ff00aa] hover:text-[#ff00aa]"
                    >
                      Instagram
                    </a>
                  )}

                  {artist.spotify && (
                    <a
                      href={artist.spotify}
                      target="_blank"
                      rel="noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="border border-white/10 bg-white/[0.03] px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-zinc-300 transition hover:border-[#ff00aa] hover:text-[#ff00aa]"
                    >
                      Spotify
                    </a>
                  )}

                  {!artist.instagram && !artist.spotify && (
                    <span className="text-xs uppercase tracking-[0.25em] text-zinc-600">
                      Sin enlaces externos
                    </span>
                  )}
                </div>
              </div>

              <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#ff00aa]/40 to-transparent opacity-0 transition group-hover:opacity-100" />
            </article>
          ))}
        </div>
      </section>

      {selectedArtist && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center bg-black/90 px-6 py-10 backdrop-blur-md">
          <div className="relative w-full max-w-5xl overflow-hidden rounded-[2rem] border border-[#ff00aa]/40 bg-[#050505] p-8 shadow-[0_0_80px_rgba(255,0,170,0.25)]">
            <button
              onClick={() => setSelectedArtist(null)}
              className="absolute right-5 top-5 z-20 rounded-full border border-white/10 bg-black/80 px-4 py-2 text-xl text-white transition hover:border-[#ff00aa] hover:text-[#ff00aa]"
            >
              ×
            </button>

            <div className="relative grid gap-8 lg:grid-cols-[0.95fr_1.3fr]">
              <div className="relative min-h-[420px] overflow-hidden rounded-3xl border border-white/10 bg-zinc-950">
                {selectedArtist.imageUrl ? (
                  <img
                    src={selectedArtist.imageUrl}
                    alt={selectedArtist.name}
                    className="h-full w-full object-cover contrast-105 brightness-100"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center bg-[radial-gradient(circle,rgba(255,0,170,0.24),transparent_60%)]">
                    <span className="font-logo text-8xl text-white/70">
                      {selectedArtist.name?.charAt(0)}
                    </span>
                  </div>
                )}

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              </div>

              <div>
                <p className="text-[10px] font-black uppercase tracking-[0.45em] text-[#ff00aa]">
                  Artist profile
                </p>

                <h2 className="font-logo mt-4 text-6xl leading-none text-white sm:text-7xl">
                  {selectedArtist.name}
                </h2>

                <p className="mt-5 text-xs font-bold uppercase tracking-[0.28em] text-[#ff00aa]">
                  {selectedArtist.genre || "Sin género"} · {selectedArtist.city || "Ciudad no registrada"}
                </p>

                <p className="mt-6 leading-relaxed text-zinc-300">
                  {selectedArtist.bio || "Este artista aún no ha agregado biografía."}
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

                  {!selectedArtist.instagram && !selectedArtist.spotify && (
                    <span className="text-xs uppercase tracking-[0.25em] text-zinc-600">
                      Sin enlaces externos
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}