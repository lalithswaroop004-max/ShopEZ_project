
import {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

import api from "../services/api";

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!localStorage.getItem("shopez_token")) {
      setLoading(false);
      return;
    }

    api.get("/auth/me")
      .then(({ data }) => setUser(data.user))
      .catch(() => localStorage.removeItem("shopez_token"))
      .finally(() => setLoading(false));
  }, []);

  const login = async (details) => {
    const { data } = await api.post("/auth/login", details);

    localStorage.setItem("shopez_token", data.token);
    setUser(data.user);

    return data.user;
  };

  const register = async (details) => {
    const { data } = await api.post("/auth/register", details);

    localStorage.setItem("shopez_token", data.token);
    setUser(data.user);

    return data.user;
  };

  const logout = () => {
    localStorage.removeItem("shopez_token");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
