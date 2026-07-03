import { createContext, useContext, useState } from "react";
import api from "../api";

const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem("learnova_user") || "null"));
  const save = ({ token, user }) => {
    localStorage.setItem("learnova_token", token);
    localStorage.setItem("learnova_user", JSON.stringify(user));
    setUser(user);
  };
  const login = async (values) => save((await api.post("/auth/login", values)).data);
  const register = async (values) => save((await api.post("/auth/register", values)).data);
  const logout = () => { localStorage.removeItem("learnova_token"); localStorage.removeItem("learnova_user"); setUser(null); };
  return <AuthContext.Provider value={{ user, login, register, logout }}>{children}</AuthContext.Provider>;
};
export const useAuth = () => useContext(AuthContext);
