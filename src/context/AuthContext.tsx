import { createContext, useEffect, useMemo, useState } from "react";

interface AuthContextType {
  token: string | null;
  role: string | null;
  email: string | null;
  isAuthenticated: boolean;
  login: (token: string, role: string, email: string) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [token, setToken] = useState<string | null>(null);
  const [role, setRole] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedRole = localStorage.getItem("role");
    const savedEmail = localStorage.getItem("email");

    if (savedToken) setToken(savedToken);
    if (savedRole) setRole(savedRole);
    if (savedEmail) setEmail(savedEmail);
  }, []);

  const login = (newToken: string, newRole: string, newEmail: string) => {
    localStorage.setItem("token", newToken);
    localStorage.setItem("role", newRole);
    localStorage.setItem("email", newEmail);

    setToken(newToken);
    setRole(newRole);
    setEmail(newEmail);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("email");

    setToken(null);
    setRole(null);
    setEmail(null);
  };

  const value = useMemo(
    () => ({
      token,
      role,
      email,
      isAuthenticated: !!token,
      login,
      logout,
    }),
    [token, role, email]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};