// src/context/AuthContext.jsx
import { createContext, useContext, useEffect, useState } from "react";
import { getMe, loginUser, logoutUser, registerUser } from "../api";

const AuthContext = createContext(null);

// السيرفر بيرجّع { user: {...} } فبنطلّع المستخدم منه
const normalize = (data) => (data && data.user ? data.user : data);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // null = مش مسجّل دخول
  const [loading, setLoading] = useState(true);

  // عند فتح الموقع: إذا في session شغالة بنرجّع المستخدم
  useEffect(() => {
    getMe()
      .then((data) => setUser(normalize(data)))
      .catch(() => setUser(null))
      .finally(() => setLoading(false));
  }, []);

  const login = async (credentials) => {
    const data = normalize(await loginUser(credentials));
    setUser(data);
    return data;
  };

  const register = async (info) => {
    const data = normalize(await registerUser(info));
    if (data) setUser(data);
    return data;
  };

  const logout = async () => {
    await logoutUser();
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside <AuthProvider>");
  return ctx;
}