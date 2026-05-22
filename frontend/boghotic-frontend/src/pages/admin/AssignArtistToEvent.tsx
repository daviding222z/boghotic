import { useEffect, useState } from "react";
import { addArtistToEvent } from "../../services/adminService";
import { getApprovedArtists, getPublicEvents } from "../../services/PublicService";
import type { Artist } from "../../types/Artists";
import type { Event } from "../../types/Event";

export default function AssignArtistToEvent() {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedArtistId, setSelectedArtistId] = useState("");
  const [selectedEventId, setSelectedEventId] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [artistsData, eventsData] = await Promise.all([
          getApprovedArtists(),
          getPublicEvents(),
        ]);

        setArtists(artistsData);
        setEvents(eventsData);
      } catch (err) {
        console.error(err);
        setError("No se pudieron cargar los artistas o eventos");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleAssign = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!selectedArtistId || !selectedEventId) {
      setError("Debes seleccionar un artista y un evento");
      return;
    }

    try {
      await addArtistToEvent(Number(selectedEventId), {
        artistId: Number(selectedArtistId),
      });

      setMessage("Artista asociado al evento correctamente");
      setSelectedArtistId("");
      setSelectedEventId("");
    } catch (err) {
      console.error(err);
      setError("No se pudo asociar el artista al evento");
    }
  };

  if (loading) return <p>Cargando datos...</p>;

  return (
    <div style={{ padding: "20px", maxWidth: "600px" }}>
      <h1>Asociar artista a evento</h1>

      <form onSubmit={handleAssign}>
        <div style={{ marginBottom: "12px" }}>
          <label>Evento</label>
          <select
            value={selectedEventId}
            onChange={(e) => setSelectedEventId(e.target.value)}
            style={{ display: "block", width: "100%", padding: "10px", marginTop: "6px" }}
          >
            <option value="">Selecciona un evento</option>
            {events.map((event) => (
              <option key={event.id} value={event.id}>
                {event.title} - {event.location}
              </option>
            ))}
          </select>
        </div>

        <div style={{ marginBottom: "12px" }}>
          <label>Artista</label>
          <select
            value={selectedArtistId}
            onChange={(e) => setSelectedArtistId(e.target.value)}
            style={{ display: "block", width: "100%", padding: "10px", marginTop: "6px" }}
          >
            <option value="">Selecciona un artista</option>
            {artists.map((artist) => (
              <option key={artist.id} value={artist.id}>
                {artist.name} - {artist.genre}
              </option>
            ))}
          </select>
        </div>

        <button type="submit">Asociar</button>
      </form>

      {message && <p style={{ color: "green", marginTop: "12px" }}>{message}</p>}
      {error && <p style={{ color: "red", marginTop: "12px" }}>{error}</p>}
    </div>
  );
}