import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";

export default function Navbar() {
  const { isAuthenticated, role, logout } = useAuth();
  const location = useLocation();
  const [open, setOpen] = useState(false);

  const isActive = (path: string) => location.pathname === path;
  const closeMobile = () => setOpen(false);

  const navLink = (path: string) =>
    `relative text-xs font-extrabold uppercase tracking-[0.24em] transition duration-300 ${
      isActive(path)
        ? "text-[#ff00aa]"
        : "text-zinc-300 hover:text-[#ff00aa]"
    }`;

  const activeLine = (
    <>
      <span className="absolute -bottom-3 left-0 h-px w-full bg-[#ff00aa] shadow-[0_0_10px_#ff00aa]" />
      <span className="absolute -bottom-[14px] left-1/2 h-1.5 w-1.5 -translate-x-1/2 rotate-45 bg-[#ff00aa] shadow-[0_0_12px_#ff00aa]" />
    </>
  );

  return (
    <header className="sticky top-0 z-50 border-b border-[#ff00aa]/40 bg-black/90 text-white backdrop-blur-xl shadow-[0_0_35px_rgba(255,0,170,0.18)]">
      <nav className="relative mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <div className="pointer-events-none absolute inset-0 opacity-20">
          <div className="h-full w-full bg-[linear-gradient(rgba(255,0,170,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,0,170,0.08)_1px,transparent_1px)] bg-[size:36px_36px]" />
        </div>

        <Link
          to="/"
          onClick={closeMobile}
          className="group relative flex items-center gap-4"
        >
          <div className="relative flex h-14 w-14 items-center justify-center">
            <span className="absolute h-14 w-px bg-white/70 group-hover:bg-[#ff00aa]" />
            <span className="absolute h-px w-14 bg-white/70 group-hover:bg-[#ff00aa]" />
            <span className="absolute h-9 w-9 rotate-45 border border-white/50 group-hover:border-[#ff00aa]" />
            <span className="h-2.5 w-2.5 rotate-45 bg-[#ff00aa] shadow-[0_0_15px_#ff00aa]" />
          </div>

          <div>
            <h1 className="font-logo text-6xl font-normal leading-none tracking-normal text-white drop-shadow-[0_0_10px_rgba(255,0,170,0.25)]">
              Boghotic
            </h1>
            <p className="mt-1 text-[9px] uppercase tracking-[0.55em] text-[#ff00aa]">
              escena emergente
            </p>
          </div>
        </Link>

        <div className="relative hidden items-center gap-12 lg:flex">
          <Link to="/" className={navLink("/")}>
            Inicio
            {isActive("/") && activeLine}
          </Link>

          <Link to="/artists" className={navLink("/artists")}>
            Artistas
            {isActive("/artists") && activeLine}
          </Link>

          <Link to="/events" className={navLink("/events")}>
            Eventos
            {isActive("/events") && activeLine}
          </Link>

          {isAuthenticated && role === "ADMIN" && (
            <>
              <Link to="/admin" className={navLink("/admin")}>
                Admin
                {isActive("/admin") && activeLine}
              </Link>

              <Link
                to="/admin/artists"
                className={navLink("/admin/artists")}
              >
                Gestionar artistas
                {isActive("/admin/artists") && activeLine}
              </Link>
            </>
          )}

          {isAuthenticated && role === "ARTIST" && (
            <Link to="/my-profile" className={navLink("/my-profile")}>
              Perfil
              {isActive("/my-profile") && activeLine}
            </Link>
          )}
        </div>

        <div className="relative hidden items-center gap-3 lg:flex">
          {!isAuthenticated ? (
            <>
              <Link
                to="/login"
                className="border border-white/20 bg-white/5 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.28em] text-white transition-all duration-300 hover:border-[#ff00aa] hover:text-[#ff00aa] hover:shadow-[0_0_18px_rgba(255,0,170,0.35)]"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="border border-[#ff00aa] bg-[#ff00aa]/10 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.28em] text-[#ff00aa] transition-all duration-300 hover:bg-[#ff00aa] hover:text-white hover:shadow-[0_0_25px_rgba(255,0,170,0.65)]"
              >
                Registro
              </Link>
            </>
          ) : (
            <button
              onClick={() => {
                logout();
                closeMobile();
              }}
              className="border border-[#ff00aa] bg-[#ff00aa]/10 px-6 py-3 text-[11px] font-bold uppercase tracking-[0.28em] text-[#ff00aa] transition-all duration-300 hover:bg-[#ff00aa] hover:text-white hover:shadow-[0_0_25px_rgba(255,0,170,0.65)]"
            >
              Salir
            </button>
          )}
        </div>

        <button
          onClick={() => setOpen(!open)}
          className="relative flex flex-col gap-1.5 lg:hidden"
          aria-label="Abrir menú"
        >
          <span className="h-0.5 w-8 bg-white" />
          <span className="h-0.5 w-8 bg-white" />
          <span className="h-0.5 w-8 bg-white" />
          <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[#ff00aa] shadow-[0_0_12px_#ff00aa]" />
        </button>
      </nav>

      {open && (
        <div className="border-t border-[#ff00aa]/30 bg-black/95 px-6 py-8 shadow-[0_0_30px_rgba(255,0,170,0.15)] lg:hidden">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex items-center justify-between">
              <p className="text-xs font-bold uppercase tracking-[0.35em] text-[#ff00aa]">
                Boghotic menu
              </p>

              <button
                onClick={() => setOpen(false)}
                className="text-4xl leading-none text-white"
              >
                ×
              </button>
            </div>

            <div className="flex flex-col gap-6">
              <Link to="/" onClick={closeMobile} className={navLink("/")}>
                Inicio
              </Link>

              <Link
                to="/artists"
                onClick={closeMobile}
                className={navLink("/artists")}
              >
                Artistas
              </Link>

              <Link
                to="/events"
                onClick={closeMobile}
                className={navLink("/events")}
              >
                Eventos
              </Link>

              {isAuthenticated && role === "ADMIN" && (
                <>
                  <Link
                    to="/admin"
                    onClick={closeMobile}
                    className={navLink("/admin")}
                  >
                    Admin
                  </Link>

                  <Link
                    to="/admin/artists"
                    onClick={closeMobile}
                    className={navLink("/admin/artists")}
                  >
                    Gestionar artistas
                  </Link>
                </>
              )}

              {isAuthenticated && role === "ARTIST" && (
                <Link
                  to="/my-profile"
                  onClick={closeMobile}
                  className={navLink("/my-profile")}
                >
                  Perfil
                </Link>
              )}

              <div className="mt-4 h-px w-full bg-[#ff00aa]/25" />

              {!isAuthenticated ? (
                <>
                  <Link
                    to="/login"
                    onClick={closeMobile}
                    className="border border-white/20 bg-white/5 px-5 py-3 text-center text-xs font-bold uppercase tracking-[0.22em] text-white transition hover:border-[#ff00aa] hover:text-[#ff00aa]"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMobile}
                    className="border border-[#ff00aa] bg-[#ff00aa]/10 px-5 py-3 text-center text-xs font-bold uppercase tracking-[0.22em] text-[#ff00aa] transition hover:bg-[#ff00aa] hover:text-white"
                  >
                    Registro
                  </Link>
                </>
              ) : (
                <button
                  onClick={() => {
                    logout();
                    closeMobile();
                  }}
                  className="border border-[#ff00aa] bg-[#ff00aa]/10 px-5 py-3 text-xs font-bold uppercase tracking-[0.22em] text-[#ff00aa] transition hover:bg-[#ff00aa] hover:text-white"
                >
                  Salir
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}