import { createContext, useState, useContext } from "react";

const AuthContext = createContext({});

export const AuthProvider = ({ children }) => {
  // Guarda o utilizador atual. Se null, não há ninguém logado.
  const [user, setUser] = useState(null);

  const login = (userData) => {
    setUser(userData);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Esta linha desativa o aviso chato do Vite para podermos exportar o hook aqui!
// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => useContext(AuthContext);
