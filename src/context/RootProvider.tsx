import { AuthProvider } from "./AuthContext";

export const RootProvider = ({ children }: { children: React.ReactNode }) => {
  return <AuthProvider>{children}</AuthProvider>;
};
