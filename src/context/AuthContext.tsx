import { createContext, useContext, useState, useEffect } from "react";
import type { ReactNode } from "react";
import { ENDPOINTS, post } from "../service";

type AuthContextType = {
  user: any;
  token: string | null;
  register: (userData: any) => Promise<RegisterResponse | null>;
  login: (userData: any) => Promise<LoginResponse | null>;
  logout: () => void;
  sendMessage: (message: string) => Promise<any>;
};

type RegisterResponse = {
  user: any;
  token: string;
};

type LoginResponse = {
  refresh: string;
  access: string;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<any>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    if (savedToken) setToken(savedToken);
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const register = async (userData: any): Promise<RegisterResponse | null> => {
    const res = await post<RegisterResponse>(ENDPOINTS.REGISTER, userData);

    if (!res) return null;

    setUser(res.user);
    setToken(res.token);

    localStorage.setItem("token", res.token);
    localStorage.setItem("user", JSON.stringify(res.user));

    return res;
  };

  const login = async (userData: any): Promise<LoginResponse | null> => {
    const res = await post<LoginResponse>(ENDPOINTS.LOGIN, userData);

    if (!res) return null;

    setToken(res.access);
    localStorage.setItem("token", res.access);

    const userDataToSave = { username: userData.username };
    setUser(userDataToSave);
    localStorage.setItem("user", JSON.stringify(userDataToSave));

    return res;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  };

  const sendMessage = async (message: string) => {
    const token = localStorage.getItem("token");

    if (!token) {
      console.error("No token found");
      return;
    }

    return post(ENDPOINTS.SEND_MESSAGE, { text: message }, token);
  };

  return (
    <AuthContext.Provider
      value={{ user, token, register, login, logout, sendMessage }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used inside <AuthProvider>");
  }
  return ctx;
};

export default AuthContext;
