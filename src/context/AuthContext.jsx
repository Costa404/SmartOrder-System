import { createContext, useState, useContext, useEffect } from "react";

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 1. Ao fazer login, guardamos no localStorage
  const login = (userData) => {
    setUser(userData);
    localStorage.setItem("@Restaurante:user", JSON.stringify(userData));
  };

  // 2. Ao fazer logout, limpamos o localStorage
  const logout = () => {
    setUser(null);
    localStorage.removeItem("@Restaurante:user");
  };

  useEffect(() => {
    const verificarSessao = () => {
      try {
        const userGuardado = localStorage.getItem("@Restaurante:user");

        if (userGuardado) {
          setUser(JSON.parse(userGuardado));
        }
      } catch (error) {
        console.error("Erro ao recuperar sessão:", error);
      } finally {
        setLoading(false);
      }
    };

    verificarSessao();
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
