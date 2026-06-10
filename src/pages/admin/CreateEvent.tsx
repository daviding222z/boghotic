import { useEffect, useMemo, useState } from "react";
import {
  MapContainer,
  Marker,
  TileLayer,
  useMap,
  useMapEvents,
} from "react-leaflet";
import L from "leaflet";
import { addArtistToEvent, createEvent } from "../../services/adminService";
import { getApprovedArtists } from "../../services/PublicService";
import { uploadImage } from "../../services/uploadServices";
import type { Artist } from "../../types/Artists";

const bogotaCenter: [number, number] = [4.711, -74.0721];

const markerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function LocationPicker({
  position,
  onSelect,
}: {
  position: [number, number] | null;
  onSelect: (lat: number, lng: number) => void;
}) {
  useMapEvents({
    click(e) {
      onSelect(e.latlng.lat, e.latlng.lng);
    },
  });

  return position ? <Marker position={position} icon={markerIcon} /> : null;
}

function MapFocus({ position }: { position: [number, number] | null }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.flyTo(position, 16, {
        duration: 1,
      });
    }
  }, [position, map]);

  return null;
}

export default function CreateEvent() {
  const [artists, setArtists] = useState<Artist[]>([]);
  const [artistSearch, setArtistSearch] = useState("");
  const [selectedArtists, setSelectedArtists] = useState<Artist[]>([]);

  const [form, setForm] = useState({
    title: "",
    description: "",
    location: "",
    category: "",
    date: "",
    free: true,
    featured: false,
    latitude: null as number | null,
    longitude: null as number | null,
    imageUrl: "",
    imagePublicId: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [uploading, setUploading] = useState(false);
  const [searchingAddress, setSearchingAddress] = useState(false);

  useEffect(() => {
    const fetchArtists = async () => {
      try {
        const data = await getApprovedArtists();
        setArtists(data);
      } catch (err) {
        console.error(err);
      }
    };

    fetchArtists();
  }, []);

  const suggestedArtists = useMemo(() => {
    const search = artistSearch.trim().toLowerCase();
    if (!search) return [];

    return artists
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
  }, [artistSearch, artists, selectedArtists]);

  const selectedPosition: [number, number] | null =
    form.latitude && form.longitude ? [form.latitude, form.longitude] : null;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target as HTMLInputElement;

    setForm((prev) => ({
      ...prev,
      [name]:
        type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }));
  };

  const handleFlyerUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setMessage("");
    setError("");

    try {
      const data = await uploadImage(file);

      setForm((prev) => ({
        ...prev,
        imageUrl: data.imageUrl,
        imagePublicId: data.publicId,
      }));

      setMessage("Flyer subido correctamente. Ahora puedes crear el evento.");
    } catch (err) {
      console.error(err);
      setError("No se pudo subir el flyer");
    } finally {
      setUploading(false);
    }
  };

  const searchAddressOnMap = async () => {
    if (!form.location.trim()) {
      setError("Escribe una dirección primero");
      return;
    }

    setSearchingAddress(true);
    setMessage("");
    setError("");

    try {
      const query = encodeURIComponent(`${form.location}, Bogotá, Colombia`);

      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${query}&limit=1`
      );

      const data = await response.json();

      if (!data.length) {
        setError("No se encontró esa dirección. Intenta ser más específico.");
        return;
      }

      const lat = Number(data[0].lat);
      const lng = Number(data[0].lon);

      setForm((prev) => ({
        ...prev,
        latitude: lat,
        longitude: lng,
      }));

      setMessage("Dirección encontrada en el mapa");
    } catch (err) {
      console.error(err);
      setError("No se pudo buscar la dirección");
    } finally {
      setSearchingAddress(false);
    }
  };

  const handleLocationSelect = (lat: number, lng: number) => {
    setForm((prev) => ({
      ...prev,
      latitude: lat,
      longitude: lng,
    }));
  };

  const addArtist = (artist: Artist) => {
    setSelectedArtists((prev) => [...prev, artist]);
    setArtistSearch("");
  };

  const removeArtist = (id: number) => {
    setSelectedArtists((prev) => prev.filter((artist) => artist.id !== id));
  };

  const resetForm = () => {
    setForm({
      title: "",
      description: "",
      location: "",
      category: "",
      date: "",
      free: true,
      featured: false,
      latitude: null,
      longitude: null,
      imageUrl: "",
      imagePublicId: "",
    });

    setArtistSearch("");
    setSelectedArtists([]);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setError("");

    if (!form.latitude || !form.longitude) {
      setError("Selecciona la ubicación del evento en el mapa o busca la dirección");
      return;
    }

    try {
      const createdEvent = await createEvent(form);

      if (selectedArtists.length > 0) {
        await Promise.all(
          selectedArtists.map((artist) =>
            addArtistToEvent(createdEvent.id, { artistId: artist.id })
          )
        );
      }

      setMessage("Evento creado correctamente con flyer y artistas asociados");
      resetForm();
    } catch (err) {
      console.error(err);
      setError("No se pudo crear el evento");
    }
  };

  const inputClass =
    "w-full border border-white/10 bg-black/70 px-4 py-4 text-white outline-none transition placeholder:text-zinc-700 focus:border-[#ff00aa]";

  const labelClass =
    "mb-2 block text-[10px] font-black uppercase tracking-[0.3em] text-[#ff00aa]";

  return (
    <main className="relative min-h-screen overflow-hidden bg-black px-6 py-16 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,0,170,0.10),transparent_28%),linear-gradient(180deg,#020202,#000)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:70px_70px]" />

      <section className="relative mx-auto max-w-7xl">
        <div className="mb-12 border-b border-[#ff00aa]/20 pb-10">
          <p className="text-xs font-black uppercase tracking-[0.55em] text-[#ff00aa]">
            Event creation
          </p>

          <h1 className="font-logo mt-5 text-7xl leading-[0.85] text-white sm:text-8xl lg:text-[9rem]">
            Crear
            <span className="block text-[#ff00aa]">Evento</span>
          </h1>
        </div>

        <form
          onSubmit={handleSubmit}
          className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]"
        >
          <div className="relative border border-white/10 bg-black/70 p-7">
            <div className="grid gap-5">
              <div>
                <label className={labelClass}>Flyer del evento</label>

                <div className="mb-4 h-72 overflow-hidden border border-white/10 bg-zinc-950">
                  {form.imageUrl ? (
                    <img
                      src={form.imageUrl}
                      alt={form.title || "Flyer del evento"}
                      className="h-full w-full object-cover grayscale contrast-125 brightness-75"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center bg-[radial-gradient(circle,rgba(255,0,170,0.18),transparent_60%)] text-xs uppercase tracking-[0.35em] text-zinc-600">
                      Sin flyer
                    </div>
                  )}
                </div>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFlyerUpload}
                  disabled={uploading}
                  className="w-full cursor-pointer border border-white/10 bg-black/70 px-4 py-4 text-sm text-zinc-400 outline-none transition file:mr-4 file:border-0 file:bg-[#ff00aa] file:px-4 file:py-2 file:text-xs file:font-black file:uppercase file:tracking-[0.2em] file:text-white hover:border-[#ff00aa]"
                />

                <p className="mt-2 text-xs text-zinc-600">
                  {uploading
                    ? "Subiendo flyer..."
                    : "Selecciona una imagen desde tu dispositivo."}
                </p>
              </div>

              <div>
                <label className={labelClass}>Título</label>
                <input
                  name="title"
                  placeholder="Nombre del evento"
                  value={form.title}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Descripción</label>
                <textarea
                  name="description"
                  placeholder="Descripción del evento"
                  value={form.description}
                  onChange={handleChange}
                  className="min-h-32 w-full resize-none border border-white/10 bg-black/70 px-4 py-4 text-white outline-none transition placeholder:text-zinc-700 focus:border-[#ff00aa]"
                />
              </div>

              <div>
                <label className={labelClass}>Dirección real del evento</label>

                <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                  <input
                    name="location"
                    placeholder="Ej: Calle 85 #12-30, Chapinero"
                    value={form.location}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  />

                  <button
                    type="button"
                    onClick={searchAddressOnMap}
                    disabled={searchingAddress}
                    className="border border-[#ff00aa] bg-[#ff00aa] px-6 py-4 text-xs font-black uppercase tracking-[0.22em] text-white transition hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {searchingAddress ? "Buscando..." : "Buscar"}
                  </button>
                </div>

                <p className="mt-2 text-xs text-zinc-600">
                  Escribe la dirección y presiona buscar para ubicarla en el mapa.
                  También puedes ajustar el punto manualmente haciendo click.
                </p>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className={labelClass}>Categoría</label>
                  <input
                    name="category"
                    placeholder="Techno, trap, indie..."
                    value={form.category}
                    onChange={handleChange}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className={labelClass}>Fecha</label>
                  <input
                    type="datetime-local"
                    name="date"
                    value={form.date}
                    onChange={handleChange}
                    className={inputClass}
                    required
                  />
                </div>
              </div>

              <div>
                <label className={labelClass}>Artistas participantes</label>

                <div className="relative">
                  <input
                    placeholder="Escribe el nombre del artista..."
                    value={artistSearch}
                    onChange={(e) => setArtistSearch(e.target.value)}
                    className={inputClass}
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
                      Ningún artista seleccionado
                    </span>
                  )}
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <label className="flex cursor-pointer items-center gap-3 border border-white/10 bg-white/[0.03] p-4 text-sm text-zinc-300">
                  <input
                    type="checkbox"
                    name="free"
                    checked={form.free}
                    onChange={handleChange}
                    className="accent-[#ff00aa]"
                  />
                  Evento gratis
                </label>

                <label className="flex cursor-pointer items-center gap-3 border border-white/10 bg-white/[0.03] p-4 text-sm text-zinc-300">
                  <input
                    type="checkbox"
                    name="featured"
                    checked={form.featured}
                    onChange={handleChange}
                    className="accent-[#ff00aa]"
                  />
                  Evento destacado
                </label>
              </div>

              <button
                type="submit"
                disabled={uploading || searchingAddress}
                className="border border-[#ff00aa] bg-[#ff00aa] px-8 py-4 text-xs font-black uppercase tracking-[0.28em] text-white transition hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-50"
              >
                Crear evento
              </button>

              {message && (
                <p className="border border-[#ff00aa]/30 bg-[#ff00aa]/10 p-4 text-sm text-[#ff00aa]">
                  {message}
                </p>
              )}

              {error && (
                <p className="border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
                  {error}
                </p>
              )}
            </div>
          </div>

          <div className="relative overflow-hidden border border-[#ff00aa]/30 bg-black/70 p-5">
            <div className="mb-5">
              <p className="text-xs font-black uppercase tracking-[0.35em] text-[#ff00aa]">
                Ubicación del evento
              </p>

              <p className="mt-2 text-sm text-zinc-500">
                Busca la dirección o haz click en el mapa para marcar el punto.
              </p>
            </div>

            <div className="h-[520px] overflow-hidden border border-[#ff00aa]/40 brightness-95 contrast-105">
              <MapContainer
                center={selectedPosition || bogotaCenter}
                zoom={selectedPosition ? 16 : 12}
                scrollWheelZoom={true}
                className="h-full w-full"
              >
                <TileLayer
                  attribution='&copy; CARTO &copy; OpenStreetMap contributors'
                  url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                />

                <MapFocus position={selectedPosition} />

                <LocationPicker
                  position={selectedPosition}
                  onSelect={handleLocationSelect}
                />
              </MapContainer>
            </div>

            <div className="mt-5 grid gap-3 text-sm text-zinc-400 sm:grid-cols-2">
              <div className="border border-white/10 bg-white/[0.03] p-4">
                <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-600">
                  Latitud
                </p>
                <p className="mt-2 text-white">
                  {form.latitude ?? "Sin seleccionar"}
                </p>
              </div>

              <div className="border border-white/10 bg-white/[0.03] p-4">
                <p className="text-[10px] uppercase tracking-[0.25em] text-zinc-600">
                  Longitud
                </p>
                <p className="mt-2 text-white">
                  {form.longitude ?? "Sin seleccionar"}
                </p>
              </div>
            </div>
          </div>
        </form>
      </section>
    </main>
  );
}