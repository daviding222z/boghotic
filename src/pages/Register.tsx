import { useState } from "react";
import { Link } from "react-router-dom";
import { registerArtist } from "../services/authService";
import { uploadImage } from "../services/uploadServices";

export default function Register() {
  const [form, setForm] = useState({
    email: "",
    password: "",
    name: "",
    bio: "",
    instagram: "",
    spotify: "",
    imageUrl: "",
    imagePublicId: "",
    genre: "",
    city: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);

  const validateForm = () => {
    if (!form.name.trim()) return "El nombre artístico es obligatorio";
    if (!form.email.trim()) return "El correo es obligatorio";
    if (!form.email.includes("@")) return "Escribe un correo válido";
    if (!form.password.trim()) return "La contraseña es obligatoria";
    if (form.password.length < 6)
      return "La contraseña debe tener mínimo 6 caracteres";
    if (!form.bio.trim()) return "La biografía es obligatoria";
    if (!form.genre.trim()) return "El género musical es obligatorio";
    if (!form.city.trim()) return "La ciudad es obligatoria";
    if (!form.imageUrl.trim()) return "Debes subir una imagen de perfil";

    return "";
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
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

      setMessage("Imagen subida correctamente. Ahora puedes enviar tu solicitud.");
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

    const validationError = validateForm();

    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);

    try {
      const response = await registerArtist(form);
      setMessage(response);

      setForm({
        email: "",
        password: "",
        name: "",
        bio: "",
        instagram: "",
        spotify: "",
        imageUrl: "",
        imagePublicId: "",
        genre: "",
        city: "",
      });
    } catch (err) {
      console.error(err);
      setError("No se pudo registrar el artista");
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-2xl border border-white/10 bg-black/60 px-5 py-4 text-white outline-none transition placeholder:text-zinc-700 focus:border-[#ff00aa] focus:bg-black focus:shadow-[0_0_22px_rgba(255,0,170,0.18)]";

  const labelClass =
    "mb-2 block text-[10px] font-black uppercase tracking-[0.3em] text-[#ff00aa]";

  return (
    <main className="relative min-h-screen overflow-hidden bg-black px-6 py-16 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,0,170,0.12),transparent_28%),radial-gradient(circle_at_80%_70%,rgba(90,0,60,0.22),transparent_35%),linear-gradient(180deg,#020202,#000)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:70px_70px]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.05)_0px,rgba(255,255,255,0.05)_1px,transparent_1px,transparent_5px)]" />

      <section className="relative mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div className="lg:sticky lg:top-32 lg:h-fit">
          <p className="text-xs font-black uppercase tracking-[0.55em] text-[#ff00aa]">
            Artist registration
          </p>

          <h1 className="font-logo mt-5 text-7xl font-normal leading-[0.85] text-white sm:text-8xl lg:text-[9rem]">
            Registro
            <span className="block text-[#ff00aa] drop-shadow-[0_0_22px_rgba(255,0,170,0.45)]">
              Artista
            </span>
          </h1>

          <p className="mt-6 max-w-xl border-l border-[#ff00aa]/30 pl-5 text-zinc-400">
            Crea tu perfil artístico dentro de Boghotic. Completa todos los
            datos principales para enviar tu solicitud de aprobación.
          </p>

          <div className="mt-8 overflow-hidden rounded-3xl border border-white/10 bg-black/70 shadow-[0_0_45px_rgba(255,0,170,0.10)]">
            <div className="relative h-72 border-b border-white/10 bg-zinc-950">
              {form.imageUrl ? (
                <img
                  src={form.imageUrl}
                  alt={form.name || "Preview artista"}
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

              <div className="absolute bottom-5 left-5 right-5">
                <p className="text-[10px] font-black uppercase tracking-[0.35em] text-[#ff00aa]">
                  Preview signal
                </p>

                <h2 className="font-logo mt-2 text-5xl leading-none text-white">
                  {form.name || "Nombre artístico"}
                </h2>

                <p className="mt-2 text-xs font-bold uppercase tracking-[0.28em] text-[#ff00aa]">
                  {form.genre || "Género"} · {form.city || "Ciudad"}
                </p>
              </div>
            </div>
          </div>
        </div>

        <form
          onSubmit={handleSubmit}
          className="relative overflow-hidden rounded-3xl border border-white/10 bg-black/70 p-7 shadow-[0_0_55px_rgba(255,0,170,0.12)] backdrop-blur-xl"
        >
          <div className="pointer-events-none absolute inset-0 opacity-[0.07] bg-[repeating-linear-gradient(135deg,rgba(255,0,170,0.28)_0px,rgba(255,0,170,0.28)_1px,transparent_1px,transparent_18px)]" />

          <div className="absolute right-5 top-5 h-12 w-12 rotate-45 border border-[#ff00aa]/40 bg-black/80" />
          <div className="absolute right-[38px] top-[38px] h-2.5 w-2.5 rotate-45 bg-[#ff00aa] shadow-[0_0_15px_#ff00aa]" />

          <div className="relative grid gap-5">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-5">
              <p className="text-xs font-black uppercase tracking-[0.35em] text-[#ff00aa]">
                Datos principales
              </p>
              <p className="mt-2 text-sm text-zinc-500">
                Los campos principales son obligatorios para enviar la solicitud.
              </p>
            </div>

            <div>
              <label className={labelClass}>Nombre artístico *</label>
              <input
                name="name"
                placeholder="Nombre artístico"
                value={form.name}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>Correo *</label>
                <input
                  name="email"
                  type="email"
                  placeholder="correo@ejemplo.com"
                  value={form.email}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Contraseña *</label>
                <input
                  name="password"
                  type="password"
                  placeholder="Mínimo 6 caracteres"
                  value={form.password}
                  onChange={handleChange}
                  className={inputClass}
                  required
                  minLength={6}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Biografía *</label>
              <textarea
                name="bio"
                placeholder="Cuenta quién eres, tu sonido y tu proyecto..."
                value={form.bio}
                onChange={handleChange}
                required
                className="min-h-36 w-full resize-none rounded-2xl border border-white/10 bg-black/60 px-5 py-4 text-white outline-none transition placeholder:text-zinc-700 focus:border-[#ff00aa] focus:bg-black focus:shadow-[0_0_22px_rgba(255,0,170,0.18)]"
              />
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>Género musical *</label>
                <input
                  name="genre"
                  placeholder="Techno, trap, indie..."
                  value={form.genre}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>

              <div>
                <label className={labelClass}>Ciudad *</label>
                <input
                  name="city"
                  placeholder="Bogotá"
                  value={form.city}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              <div>
                <label className={labelClass}>Instagram</label>
                <input
                  name="instagram"
                  placeholder="https://instagram.com/..."
                  value={form.instagram}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label className={labelClass}>Spotify</label>
                <input
                  name="spotify"
                  placeholder="https://open.spotify.com/..."
                  value={form.spotify}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label className={labelClass}>Imagen de perfil *</label>

              <input
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                disabled={uploading}
                className="w-full cursor-pointer rounded-2xl border border-white/10 bg-black/60 px-4 py-4 text-sm text-zinc-400 outline-none transition file:mr-4 file:rounded-xl file:border-0 file:bg-[#ff00aa] file:px-4 file:py-2 file:text-xs file:font-black file:uppercase file:tracking-[0.2em] file:text-white hover:border-[#ff00aa] disabled:cursor-not-allowed disabled:opacity-50"
              />

              <p className="mt-2 text-xs text-zinc-600">
                {uploading
                  ? "Subiendo imagen..."
                  : form.imageUrl
                  ? "Imagen cargada correctamente."
                  : "Selecciona una imagen desde tu dispositivo."}
              </p>
            </div>

            <button
              type="submit"
              disabled={loading || uploading}
              className="mt-3 rounded-2xl border border-[#ff00aa] bg-[#ff00aa] px-8 py-4 text-xs font-black uppercase tracking-[0.28em] text-white transition hover:-translate-y-1 hover:bg-white hover:text-black hover:shadow-[0_0_35px_rgba(255,0,170,0.55)] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? "Registrando..." : "Enviar solicitud"}
            </button>

            {message && (
              <p className="rounded-2xl border border-[#ff00aa]/30 bg-[#ff00aa]/10 p-4 text-sm text-[#ff00aa]">
                {message}
              </p>
            )}

            {error && (
              <p className="rounded-2xl border border-red-500/30 bg-red-500/10 p-4 text-sm text-red-400">
                {error}
              </p>
            )}

            <p className="border-t border-white/10 pt-5 text-sm text-zinc-500">
              ¿Ya tienes cuenta?{" "}
              <Link
                to="/login"
                className="font-bold uppercase tracking-[0.18em] text-[#ff00aa] transition hover:text-white"
              >
                Inicia sesión
              </Link>
            </p>
          </div>
        </form>
      </section>
    </main>
  );
}