import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../services/authService";
import { useAuth } from "../hooks/useAuth";

export default function Login() {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const data = await loginUser(form);
      login(data.token, data.role, data.email);

      if (data.role === "ADMIN") {
        navigate("/admin");
      } else if (data.role === "ARTIST") {
        navigate("/my-profile");
      } else {
        navigate("/");
      }
    } catch (err) {
      console.error(err);
      setError("Credenciales inválidas o error al iniciar sesión");
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-black px-6 py-16 text-white">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_10%,rgba(255,0,170,0.12),transparent_28%),radial-gradient(circle_at_80%_70%,rgba(90,0,60,0.22),transparent_35%),linear-gradient(180deg,#020202,#000)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] bg-[linear-gradient(rgba(255,255,255,0.06)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:70px_70px]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.08] bg-[repeating-linear-gradient(0deg,rgba(255,255,255,0.05)_0px,rgba(255,255,255,0.05)_1px,transparent_1px,transparent_5px)]" />

      <section className="relative mx-auto grid min-h-[calc(100vh-10rem)] max-w-7xl items-center gap-10 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <p className="text-xs font-black uppercase tracking-[0.55em] text-[#ff00aa]">
            Access signal
          </p>

          <h1 className="font-logo mt-5 text-7xl font-normal leading-[0.85] text-white sm:text-8xl lg:text-[9rem]">
            Iniciar
            <span className="block text-[#ff00aa] drop-shadow-[0_0_22px_rgba(255,0,170,0.45)]">
              Sesión
            </span>
          </h1>

          <p className="mt-6 max-w-xl border-l border-[#ff00aa]/30 pl-5 text-zinc-400">
            Entra a Boghotic para administrar tu perfil artístico, acceder a tu
            espacio dentro de la escena o gestionar el sistema si eres
            administrador.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="relative overflow-hidden border border-white/10 bg-black/70 p-8 shadow-[0_0_45px_rgba(255,0,170,0.08)]"
        >
          <div className="pointer-events-none absolute inset-0 opacity-[0.08] bg-[repeating-linear-gradient(135deg,rgba(255,0,170,0.28)_0px,rgba(255,0,170,0.28)_1px,transparent_1px,transparent_18px)]" />

          <div className="absolute right-5 top-5 h-12 w-12 rotate-45 border border-[#ff00aa]/40 bg-black/80" />
          <div className="absolute right-[38px] top-[38px] h-2.5 w-2.5 rotate-45 bg-[#ff00aa] shadow-[0_0_15px_#ff00aa]" />

          <div className="relative">
            <p className="text-[10px] font-black uppercase tracking-[0.35em] text-zinc-600">
              Login file
            </p>

            <h2 className="font-logo mt-3 text-5xl leading-none text-white">
              Boghotic Access
            </h2>

            <div className="mt-8 grid gap-5">
              <div>
                <label className="mb-2 block text-[10px] font-black uppercase tracking-[0.3em] text-[#ff00aa]">
                  Correo
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="correo@ejemplo.com"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full border border-white/10 bg-black/70 px-4 py-4 text-white outline-none transition placeholder:text-zinc-700 focus:border-[#ff00aa]"
                  required
                />
              </div>

              <div>
                <label className="mb-2 block text-[10px] font-black uppercase tracking-[0.3em] text-[#ff00aa]">
                  Contraseña
                </label>
                <input
                  type="password"
                  name="password"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={handleChange}
                  className="w-full border border-white/10 bg-black/70 px-4 py-4 text-white outline-none transition placeholder:text-zinc-700 focus:border-[#ff00aa]"
                  required
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-3 border border-[#ff00aa] bg-[#ff00aa] px-8 py-4 text-xs font-black uppercase tracking-[0.28em] text-white transition hover:bg-white hover:text-black disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Ingresando..." : "Ingresar"}
              </button>

              {error && (
                <p className="border border-[#ff00aa]/30 bg-[#ff00aa]/10 p-4 text-sm text-[#ff00aa]">
                  {error}
                </p>
              )}

              <p className="border-t border-white/10 pt-5 text-sm text-zinc-500">
                ¿No tienes cuenta?{" "}
                <Link
                  to="/register"
                  className="font-bold uppercase tracking-[0.18em] text-[#ff00aa] transition hover:text-white"
                >
                  Regístrate
                </Link>
              </p>
            </div>
          </div>
        </form>
      </section>
    </main>
  );
}