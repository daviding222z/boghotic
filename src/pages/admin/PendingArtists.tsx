import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { approveArtist, getPendingArtists, deleteArtist } from "../../services/adminService";
import type { Artist } from "../../types/Artists";

export default function PendingArtists() {
  const navigate = useNavigate();

  const [artists, setArtists] = useState<Artist[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const fetchPendingArtists = async () => {
    try {
      const data = await getPendingArtists();
      setArtists(data);
    } catch (err) {
      console.error(err);
      setError("No se pudieron cargar los artistas pendientes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPendingArtists();
  }, []);

  const handleApprove = async (id: number) => {
    try {
      await approveArtist(id);
      setSuccessMessage("Artista aprobado correctamente");
      setArtists((prev) => prev.filter((artist) => artist.id !== id));
    } catch (err) {
      console.error(err);
      setError("No se pudo aprobar el artista");
    }
  };

  const handleDelete = async (id: number) => {
  const confirmed = confirm("¿Seguro que deseas eliminar este artista?");
  if (!confirmed) return;

  try {
    await deleteArtist(id);
    setSuccessMessage("Artista eliminado correctamente");
    setArtists((prev) => prev.filter((artist) => artist.id !== id));
  } catch (err) {
    console.error(err);
    setError("No se pudo eliminar el artista");
  }
};

  if (loading) {
    return (
      <main className="min-h-screen bg-black px-6 py-16 text-white">
        <div className="mx-auto max-w-7xl border border-white/10 bg-black/70 p-8 text-zinc-400">
          Cargando artistas pendientes...
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-black px-6 py-16 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,0,170,0.10),transparent_28%),linear-gradient(180deg,#020202,#000)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:70px_70px]" />

      <section className="relative mx-auto max-w-7xl">
        <div className="mb-12 border-b border-[#ff00aa]/20 pb-10">
          <p className="text-xs font-black uppercase tracking-[0.55em] text-[#ff00aa]">
            Artist approval
          </p>

          <h1 className="font-logo mt-5 text-7xl leading-[0.85] text-white sm:text-8xl lg:text-[9rem]">
            Artistas
            <span className="block text-[#ff00aa]">Pendientes</span>
          </h1>

          <p className="mt-6 max-w-2xl border-l border-[#ff00aa]/30 pl-5 text-zinc-400">
            Revisa las solicitudes de artistas antes de hacerlas públicas dentro
            de Boghotic. Haz click en una tarjeta para ver su perfil.
          </p>
        </div>

        {successMessage && (
          <div className="mb-8 border border-[#ff00aa]/30 bg-[#ff00aa]/10 p-5 text-sm text-[#ff00aa]">
            {successMessage}
          </div>
        )}

        {error && (
          <div className="mb-8 border border-red-500/30 bg-red-500/10 p-5 text-sm text-red-400">
            {error}
          </div>
        )}

        {artists.length === 0 ? (
          <div className="relative overflow-hidden border border-white/10 bg-black/70 p-12 text-center text-zinc-500">
            <div className="absolute inset-0 opacity-[0.08] bg-[repeating-linear-gradient(135deg,rgba(255,0,170,0.25)_0px,rgba(255,0,170,0.25)_1px,transparent_1px,transparent_14px)]" />
            <p className="relative text-sm uppercase tracking-[0.35em]">
              No hay artistas pendientes de aprobación.
            </p>
          </div>
        ) : (
          <div className="grid gap-7 md:grid-cols-2 xl:grid-cols-3">
            {artists.map((artist) => (
              <article
                key={artist.id}
                onClick={() => navigate(`/artists/${artist.id}`)}
                className="group relative cursor-pointer overflow-hidden border border-white/10 bg-black/70 transition duration-300 hover:-translate-y-1 hover:border-[#ff00aa]/40 hover:shadow-[0_0_45px_rgba(255,0,170,0.14)]"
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
                      <span className="font-logo text-8xl text-white/70">
                        {artist.name?.charAt(0) || "B"}
                      </span>
                    </div>
                  )}

                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />

                  <span className="absolute bottom-4 left-4 border border-[#ff00aa]/50 bg-black/80 px-4 py-2 text-[10px] font-black uppercase tracking-[0.3em] text-[#ff00aa]">
                    {artist.genre || "Sin género"}
                  </span>
                </div>

                <div className="relative p-6">
                  <p className="text-[10px] font-black uppercase tracking-[0.35em] text-zinc-600">
                    Pending artist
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

                  <div className="mt-6 grid gap-3 border-t border-white/10 pt-5">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleApprove(artist.id);
                      }}
                      className="border border-[#ff00aa] bg-[#ff00aa] px-5 py-3 text-xs font-black uppercase tracking-[0.22em] text-white transition hover:bg-white hover:text-black"
                    >
                      Aprobar artista
                    </button>
                    <button
  onClick={(e) => {
    e.stopPropagation();
    handleDelete(artist.id);
  }}
  className="border border-red-500/40 bg-red-500/10 px-5 py-3 text-xs font-black uppercase tracking-[0.22em] text-red-400 transition hover:bg-red-500 hover:text-white"
>
  Eliminar artista
</button>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#ff00aa]/40 to-transparent opacity-0 transition group-hover:opacity-100" />
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}