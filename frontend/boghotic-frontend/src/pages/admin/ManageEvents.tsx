import { useEffect, useMemo, useState } from "react";
import {
  deleteEvent,
  updateEvent,
  updateEventArtists,
} from "../../services/adminService";
import {
  getApprovedArtists,
  getPublicEvents,
} from "../../services/PublicService";
import type { Event } from "../../types/Event";
import type { Artist } from "../../types/Artists";

export default function ManageEvents() {
  const [events, setEvents] = useState<Event[]>([]);
  const [approvedArtists, setApprovedArtists] = useState<Artist[]>([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [artistSearch, setArtistSearch] = useState("");
  const [selectedArtists, setSelectedArtists] = useState<Artist[]>([]);

  const [editForm, setEditForm] = useState({
    title: "",
    description: "",
    location: "",
    category: "",
    date: "",
    free: true,
    featured: false,
    latitude: null as number | null,
    longitude: null as number | null,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [eventsData, artistsData] = await Promise.all([
          getPublicEvents(),
          getApprovedArtists(),
        ]);

        setEvents(eventsData);
        setApprovedArtists(artistsData);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const now = new Date();

  const activeEvents = useMemo(
    () => events.filter((event) => new Date(event.date) >= now),
    [events]
  );

  const pastEvents = useMemo(
    () => events.filter((event) => new Date(event.date) < now),
    [events]
  );

  const suggestedArtists = useMemo(() => {
    const search = artistSearch.trim().toLowerCase();

    if (!search) return [];

    return approvedArtists
      .filter((artist) => {
        const alreadySelected = selectedArtists.some(
          (selected) => selected.id === artist.id
        );

        return (
          !alreadySelected &&
          `${artist.name} ${artist.genre} ${artist.city}`
            .toLowerCase()
            .includes(search)
        );
      })
      .slice(0, 5);
  }, [artistSearch, approvedArtists, selectedArtists]);

  const openEditModal = (event: Event) => {
    setEditingEvent(event);
    setSelectedArtists(event.artists || []);
    setArtistSearch("");

    setEditForm({
      title: event.title || "",
      description: event.description || "",
      location: event.location || "",
      category: event.category || "",
      date: event.date ? event.date.slice(0, 16) : "",
      free: event.free,
      featured: event.featured,
      latitude: event.latitude ?? null,
      longitude: event.longitude ?? null,
    });
  };

  const handleEditChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target as HTMLInputElement;

    setEditForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const addArtist = (artist: Artist) => {
    setSelectedArtists((prev) => [...prev, artist]);
    setArtistSearch("");
  };

  const removeArtist = (id: number) => {
    setSelectedArtists((prev) => prev.filter((artist) => artist.id !== id));
  };

const handleUpdate = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!editingEvent) return;

  try {
    const updatedEvent = await updateEvent(
      editingEvent.id,
      editForm
    );

    await updateEventArtists(
      editingEvent.id,
      selectedArtists.map((artist) => artist.id)
    );

    const finalUpdatedEvent: Event = {
      ...updatedEvent,
      artists: selectedArtists,
    };

    setEvents((prev) =>
      prev.map((event) =>
        event.id === editingEvent.id
          ? finalUpdatedEvent
          : event
      )
    );

    setEditingEvent(null);

    setMessage("Evento actualizado correctamente");
  } catch (err) {
    console.error(err);
    setMessage("No se pudo actualizar el evento");
  }
};

  const handleDelete = async (id: number) => {
    const confirmed = confirm("¿Seguro que deseas eliminar este evento?");
    if (!confirmed) return;

    try {
      await deleteEvent(id);
      setEvents((prev) => prev.filter((event) => event.id !== id));
      setMessage("Evento eliminado correctamente");
    } catch (err) {
      console.error(err);
      setMessage("No se pudo eliminar el evento");
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-black p-10 text-white">
        Cargando eventos...
      </main>
    );
  }

  const renderEventCard = (event: Event) => (
    <article
      key={event.id}
      className="relative overflow-hidden border border-white/10 bg-black/70 p-6 transition hover:border-[#ff00aa]/50 hover:shadow-[0_0_30px_rgba(255,0,170,0.14)]"
    >
      <div className="absolute right-5 top-5 h-10 w-10 rotate-45 border border-[#ff00aa]/40" />
      <div className="absolute right-[34px] top-[34px] h-2 w-2 rotate-45 bg-[#ff00aa]" />

      <p className="text-[10px] font-black uppercase tracking-[0.35em] text-zinc-600">
        Event file
      </p>

      <h2 className="font-logo mt-4 text-5xl leading-none text-white">
        {event.title}
      </h2>

      <p className="mt-4 text-xs font-bold uppercase tracking-[0.25em] text-[#ff00aa]">
        {event.category || "Sin categoría"}
      </p>

      <p className="mt-4 line-clamp-3 text-sm leading-relaxed text-zinc-400">
        {event.description || "Sin descripción"}
      </p>

      <div className="mt-6 grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-2">
        <div>
          <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-600">
            Fecha
          </p>
          <p className="mt-2 text-sm text-zinc-300">
            {new Date(event.date).toLocaleString()}
          </p>
        </div>

        <div>
          <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-600">
            Lugar
          </p>
          <p className="mt-2 text-sm text-zinc-300">{event.location}</p>
        </div>
      </div>

      <div className="mt-5 flex flex-wrap gap-2">
        {event.featured && (
          <span className="border border-[#ff00aa]/50 bg-[#ff00aa]/10 px-3 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-[#ff00aa]">
            Destacado
          </span>
        )}

        <span className="border border-white/10 px-3 py-2 text-[10px] uppercase tracking-[0.22em] text-zinc-400">
          {event.artists.length} artistas
        </span>

        <span className="border border-white/10 px-3 py-2 text-[10px] uppercase tracking-[0.22em] text-zinc-400">
          {event.free ? "Gratis" : "Pago"}
        </span>
      </div>

      <div className="mt-7 flex flex-wrap gap-3">
        <button
          onClick={() => openEditModal(event)}
          className="border border-[#ff00aa]/50 bg-[#ff00aa]/10 px-5 py-3 text-xs font-black uppercase tracking-[0.22em] text-[#ff00aa] transition hover:bg-[#ff00aa] hover:text-white"
        >
          Editar evento
        </button>

        <button
          onClick={() => handleDelete(event.id)}
          className="border border-red-500/40 bg-red-500/10 px-5 py-3 text-xs font-black uppercase tracking-[0.22em] text-red-400 transition hover:bg-red-500 hover:text-white"
        >
          Eliminar evento
        </button>
      </div>
    </article>
  );

  return (
    <main className="relative min-h-screen overflow-hidden bg-black px-6 py-16 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,0,170,0.10),transparent_28%),linear-gradient(180deg,#020202,#000)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:70px_70px]" />

      <section className="relative mx-auto max-w-7xl">
        <div className="mb-12 border-b border-[#ff00aa]/20 pb-10">
          <p className="text-xs font-black uppercase tracking-[0.55em] text-[#ff00aa]">
            Event administration
          </p>

          <h1 className="font-logo mt-5 text-7xl leading-[0.85] text-white sm:text-8xl lg:text-[9rem]">
            Gestionar
            <span className="block text-[#ff00aa]">Eventos</span>
          </h1>
        </div>

        {message && (
          <div className="mb-8 border border-[#ff00aa]/30 bg-[#ff00aa]/10 p-5 text-sm text-[#ff00aa]">
            {message}
          </div>
        )}

        <div className="space-y-16">
          <section>
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-2xl font-black uppercase text-white">
                Eventos activos
              </h2>

              <span className="text-sm uppercase tracking-[0.25em] text-zinc-500">
                {activeEvents.length} activos
              </span>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {activeEvents.map(renderEventCard)}
            </div>
          </section>

          <section>
            <div className="mb-8 flex items-center justify-between">
              <h2 className="text-2xl font-black uppercase text-white">
                Eventos pasados
              </h2>

              <span className="text-sm uppercase tracking-[0.25em] text-zinc-500">
                {pastEvents.length} archivados
              </span>
            </div>

            <div className="grid gap-6 lg:grid-cols-2">
              {pastEvents.map(renderEventCard)}
            </div>
          </section>
        </div>
      </section>

      {editingEvent && (
        <div className="fixed inset-0 z-[999] flex items-center justify-center bg-black/85 px-6 backdrop-blur-md">
          <form
            onSubmit={handleUpdate}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-[#ff00aa]/40 bg-black p-8 shadow-[0_0_60px_rgba(255,0,170,0.25)]"
          >
            <button
              type="button"
              onClick={() => setEditingEvent(null)}
              className="absolute right-5 top-5 border border-white/20 px-4 py-2 text-xl text-white transition hover:border-[#ff00aa] hover:text-[#ff00aa]"
            >
              ×
            </button>

            <p className="text-xs font-black uppercase tracking-[0.45em] text-[#ff00aa]">
              Edit event
            </p>

            <h2 className="font-logo mt-4 text-6xl leading-none text-white">
              Editar evento
            </h2>

            <div className="mt-8 grid gap-5">
              <input
                name="title"
                value={editForm.title}
                onChange={handleEditChange}
                placeholder="Título"
                className="border border-white/10 bg-black/70 px-4 py-4 text-white outline-none focus:border-[#ff00aa]"
              />

              <textarea
                name="description"
                value={editForm.description}
                onChange={handleEditChange}
                placeholder="Descripción"
                className="min-h-32 resize-none border border-white/10 bg-black/70 px-4 py-4 text-white outline-none focus:border-[#ff00aa]"
              />

              <div className="grid gap-5 md:grid-cols-2">
                <input
                  name="location"
                  value={editForm.location}
                  onChange={handleEditChange}
                  placeholder="Lugar"
                  className="border border-white/10 bg-black/70 px-4 py-4 text-white outline-none focus:border-[#ff00aa]"
                />

                <input
                  name="category"
                  value={editForm.category}
                  onChange={handleEditChange}
                  placeholder="Categoría"
                  className="border border-white/10 bg-black/70 px-4 py-4 text-white outline-none focus:border-[#ff00aa]"
                />
              </div>

              <input
                type="datetime-local"
                name="date"
                value={editForm.date}
                onChange={handleEditChange}
                className="border border-white/10 bg-black/70 px-4 py-4 text-white outline-none focus:border-[#ff00aa]"
              />

              <div>
                <p className="mb-2 text-[10px] font-black uppercase tracking-[0.3em] text-[#ff00aa]">
                  Artistas del evento
                </p>

                <div className="relative">
                  <input
                    value={artistSearch}
                    onChange={(e) => setArtistSearch(e.target.value)}
                    placeholder="Escribe para buscar artista..."
                    className="w-full border border-white/10 bg-black/70 px-4 py-4 text-white outline-none placeholder:text-zinc-700 focus:border-[#ff00aa]"
                  />

                  {suggestedArtists.length > 0 && (
                    <div className="absolute z-50 mt-2 w-full border border-[#ff00aa]/30 bg-black shadow-[0_0_30px_rgba(255,0,170,0.2)]">
                      {suggestedArtists.map((artist) => (
                        <button
                          key={artist.id}
                          type="button"
                          onClick={() => addArtist(artist)}
                          className="block w-full border-b border-white/10 px-4 py-4 text-left transition hover:bg-[#ff00aa]/10"
                        >
                          <span className="block text-sm font-bold text-white">
                            {artist.name}
                          </span>

                          <span className="mt-1 block text-xs uppercase tracking-[0.22em] text-zinc-500">
                            {artist.genre || "Sin género"} ·{" "}
                            {artist.city || "Sin ciudad"}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {selectedArtists.length > 0 ? (
                    selectedArtists.map((artist) => (
                      <button
                        key={artist.id}
                        type="button"
                        onClick={() => removeArtist(artist.id)}
                        className="border border-[#ff00aa]/40 bg-[#ff00aa]/10 px-3 py-2 text-[10px] font-black uppercase tracking-[0.22em] text-[#ff00aa] transition hover:bg-[#ff00aa] hover:text-white"
                      >
                        {artist.name} ×
                      </button>
                    ))
                  ) : (
                    <span className="text-xs uppercase tracking-[0.25em] text-zinc-600">
                      Sin artistas asociados
                    </span>
                  )}
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <input
                  name="latitude"
                  value={editForm.latitude ?? ""}
                  onChange={(e) =>
                    setEditForm((prev) => ({
                      ...prev,
                      latitude: e.target.value ? Number(e.target.value) : null,
                    }))
                  }
                  placeholder="Latitud"
                  className="border border-white/10 bg-black/70 px-4 py-4 text-white outline-none focus:border-[#ff00aa]"
                />

                <input
                  name="longitude"
                  value={editForm.longitude ?? ""}
                  onChange={(e) =>
                    setEditForm((prev) => ({
                      ...prev,
                      longitude: e.target.value ? Number(e.target.value) : null,
                    }))
                  }
                  placeholder="Longitud"
                  className="border border-white/10 bg-black/70 px-4 py-4 text-white outline-none focus:border-[#ff00aa]"
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="flex items-center gap-3 border border-white/10 bg-white/[0.03] p-4 text-zinc-300">
                  <input
                    type="checkbox"
                    name="free"
                    checked={editForm.free}
                    onChange={handleEditChange}
                    className="accent-[#ff00aa]"
                  />
                  Evento gratis
                </label>

                <label className="flex items-center gap-3 border border-white/10 bg-white/[0.03] p-4 text-zinc-300">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={editForm.featured}
                    onChange={handleEditChange}
                    className="accent-[#ff00aa]"
                  />
                  Evento destacado
                </label>
              </div>

              <button
                type="submit"
                className="border border-[#ff00aa] bg-[#ff00aa] px-8 py-4 text-xs font-black uppercase tracking-[0.28em] text-white transition hover:bg-white hover:text-black"
              >
                Guardar cambios
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}