import { useEffect, useState } from "react";
import { getMyProfile, updateMyProfile } from "../services/artistService";
import { uploadImage } from "../services/uploadServices";
import type { Artist } from "../types/Artists";

export default function MyProfile() {
  const [profile, setProfile] = useState<Artist | null>(null);

  const [form, setForm] = useState({
    name: "",
    bio: "",
    genre: "",
    city: "",
    instagram: "",
    spotify: "",
    imageUrl: "",
    imagePublicId: "",
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const data = await getMyProfile();
        setProfile(data);

        setForm({
          name: data.name || "",
          bio: data.bio || "",
          genre: data.genre || "",
          city: data.city || "",
          instagram: data.instagram || "",
          spotify: data.spotify || "",
          imageUrl: data.imageUrl || "",
          imagePublicId: data.imagePublicId || "",
        });
      } catch (err) {
        console.error(err);
        setError("No se pudo cargar el perfil");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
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

      setMessage("Imagen subida correctamente. Recuerda guardar cambios.");
    } catch (err) {
      console.error(err);
      setError("No se pudo subir la imagen");
    } finally {
      setUploading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setMessage("");
    setError("");
    setSaving(true);

    try {
      const updated = await updateMyProfile(form);
      setProfile(updated);
      setMessage("Perfil actualizado correctamente");
    } catch (err) {
      console.error(err);
      setError("No se pudo actualizar el perfil");
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <main className="min-h-screen bg-black px-6 py-16 text-white">
        <div className="mx-auto max-w-7xl border border-white/10 bg-black/70 p-8 text-zinc-400">
          Cargando perfil...
        </div>
      </main>
    );
  }

  if (error && !profile) {
    return (
      <main className="min-h-screen bg-black px-6 py-16 text-white">
        <div className="mx-auto max-w-7xl border border-[#ff00aa]/30 bg-[#ff00aa]/10 p-8 text-[#ff00aa]">
          {error}
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-black px-6 py-16 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,0,170,0.10),transparent_28%),radial-gradient(circle_at_80%_70%,rgba(90,0,60,0.18),transparent_35%),linear-gradient(180deg,#020202,#000)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:70px_70px]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.05)_0px,rgba(255,255,255,0.05)_1px,transparent_1px,transparent_5px)]" />

      <section className="relative mx-auto max-w-7xl">
        <div className="mb-12 border-b border-[#ff00aa]/20 pb-10">
          <p className="text-xs font-black uppercase tracking-[0.55em] text-[#ff00aa]">
            Artist control room
          </p>

          <h1 className="font-logo mt-5 text-7xl font-normal leading-[0.85] text-white sm:text-8xl lg:text-[9rem]">
            Mi
            <span className="block text-[#ff00aa] drop-shadow-[0_0_22px_rgba(255,0,170,0.45)]">
              Perfil
            </span>
          </h1>

          <p className="mt-6 max-w-2xl border-l border-[#ff00aa]/30 pl-5 text-zinc-400">
            Edita tu identidad artística dentro de Boghotic. Esta información se
            usará para mostrar tu perfil dentro de la escena pública.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
          <aside className="relative overflow-hidden border border-white/10 bg-black/70">
            <div className="relative h-80 overflow-hidden border-b border-white/10 bg-zinc-950">
              {form.imageUrl ? (
                <img
                  src={form.imageUrl}
                  alt={form.name || "Perfil artístico"}
                  className="h-full w-full object-cover grayscale contrast-125 brightness-75"
                />
              ) : (
                <div className="flex h-full items-center justify-center bg-[radial-gradient(circle,rgba(255,0,170,0.18),transparent_60%)]">
                  <div className="relative flex h-36 w-36 items-center justify-center">
                    <span className="absolute h-36 w-px bg-[#ff00aa]/50" />
                    <span className="absolute h-px w-36 bg-[#ff00aa]/50" />
                    <span className="absolute h-24 w-24 rotate-45 border border-[#ff00aa]/50" />
                    <span className="font-logo text-8xl text-white/70">
                      {form.name?.charAt(0) || "B"}
                    </span>
                  </div>
                </div>
              )}

              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/35 to-transparent" />

              <div className="absolute bottom-5 left-5">
                <p className="text-[10px] font-black uppercase tracking-[0.35em] text-[#ff00aa]">
                  Artist preview
                </p>

                <h2 className="font-logo mt-2 text-5xl leading-none text-white">
                  {form.name || "Nombre artístico"}
                </h2>
              </div>
            </div>

            <div className="p-6">
              <div className="grid gap-4">
                <div className="border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-600">
                    Email
                  </p>
                  <p className="mt-2 text-sm text-zinc-300">
                    {profile?.user?.email || "No disponible"}
                  </p>
                </div>

                <div className="border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-600">
                    Estado
                  </p>
                  <p
                    className={`mt-2 text-sm font-bold uppercase tracking-[0.25em] ${
                      profile?.approved ? "text-[#ff00aa]" : "text-zinc-400"
                    }`}
                  >
                    {profile?.approved ? "Aprobado" : "Pendiente"}
                  </p>
                </div>

                <div className="border border-white/10 bg-white/[0.03] p-4">
                  <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-zinc-600">
                    Género / Ciudad
                  </p>
                  <p className="mt-2 text-sm text-zinc-300">
                    {form.genre || "Sin género"} · {form.city || "Sin ciudad"}
                  </p>
                </div>
              </div>
            </div>
          </aside>

          <form
            onSubmit={handleSubmit}
            className="relative overflow-hidden border border-white/10 bg-black/70 p-7"
          >
            <div className="pointer-events-none absolute inset-0 opacity-[0.07] bg-[repeating-linear-gradient(135deg,rgba(255,0,170,0.28)_0px,rgba(255,0,170,0.28)_1px,transparent_1px,transparent_18px)]" />

            <div className="relative grid gap-5">
              <div>
                <label className="mb-2 block text-[10px] font-black uppercase tracking-[0.3em] text-[#ff00aa]">
                  Nombre artístico
                </label>
                <input
                  name="name"
                  placeholder="Nombre artístico"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full border border-white/10 bg-black/70 px-4 py-4 text-white outline-none transition placeholder:text-zinc-700 focus:border-[#ff00aa]"
                />
              </div>

              <div>
                <label className="mb-2 block text-[10px] font-black uppercase tracking-[0.3em] text-[#ff00aa]">
                  Biografía
                </label>
                <textarea
                  name="bio"
                  placeholder="Cuenta quién eres, tu sonido, tu escena..."
                  value={form.bio}
                  onChange={handleChange}
                  className="min-h-36 w-full resize-none border border-white/10 bg-black/70 px-4 py-4 text-white outline-none transition placeholder:text-zinc-700 focus:border-[#ff00aa]"
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-[10px] font-black uppercase tracking-[0.3em] text-[#ff00aa]">
                    Género
                  </label>
                  <input
                    name="genre"
                    placeholder="Techno, trap, indie..."
                    value={form.genre}
                    onChange={handleChange}
                    className="w-full border border-white/10 bg-black/70 px-4 py-4 text-white outline-none transition placeholder:text-zinc-700 focus:border-[#ff00aa]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[10px] font-black uppercase tracking-[0.3em] text-[#ff00aa]">
                    Ciudad
                  </label>
                  <input
                    name="city"
                    placeholder="Bogotá"
                    value={form.city}
                    onChange={handleChange}
                    className="w-full border border-white/10 bg-black/70 px-4 py-4 text-white outline-none transition placeholder:text-zinc-700 focus:border-[#ff00aa]"
                  />
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <label className="mb-2 block text-[10px] font-black uppercase tracking-[0.3em] text-[#ff00aa]">
                    Instagram
                  </label>
                  <input
                    name="instagram"
                    placeholder="https://instagram.com/..."
                    value={form.instagram}
                    onChange={handleChange}
                    className="w-full border border-white/10 bg-black/70 px-4 py-4 text-white outline-none transition placeholder:text-zinc-700 focus:border-[#ff00aa]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-[10px] font-black uppercase tracking-[0.3em] text-[#ff00aa]">
                    Spotify
                  </label>
                  <input
                    name="spotify"
                    placeholder="https://open.spotify.com/..."
                    value={form.spotify}
                    onChange={handleChange}
                    className="w-full border border-white/10 bg-black/70 px-4 py-4 text-white outline-none transition placeholder:text-zinc-700 focus:border-[#ff00aa]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-[10px] font-black uppercase tracking-[0.3em] text-[#ff00aa]">
                  Imagen de perfil
                </label>

                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageUpload}
                  disabled={uploading}
                  className="w-full cursor-pointer border border-white/10 bg-black/70 px-4 py-4 text-sm text-zinc-400 outline-none transition file:mr-4 file:border-0 file:bg-[#ff00aa] file:px-4 file:py-2 file:text-xs file:font-black file:uppercase file:tracking-[0.2em] file:text-white hover:border-[#ff00aa]"
                />

                <p className="mt-2 text-xs text-zinc-600">
                  {uploading
                    ? "Subiendo imagen..."
                    : "Selecciona una imagen desde tu dispositivo."}
                </p>
              </div>

              <button
                type="submit"
                disabled={saving || uploading}
                className="mt-3 border border-[#ff00aa] bg-[#ff00aa] px-8 py-4 text-xs font-black uppercase tracking-[0.28em] text-white transition hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-50"
              >
                {saving ? "Guardando..." : "Guardar cambios"}
              </button>

              {message && (
                <p className="border border-[#ff00aa]/30 bg-[#ff00aa]/10 p-4 text-sm text-[#ff00aa]">
                  {message}
                </p>
              )}

              {error && (
                <p className="border border-[#ff00aa]/30 bg-[#ff00aa]/10 p-4 text-sm text-[#ff00aa]">
                  {error}
                </p>
              )}
            </div>
          </form>
        </div>
      </section>
    </main>
  );
}