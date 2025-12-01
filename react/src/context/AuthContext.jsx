import { createContext, useContext, useEffect, useState } from "react"

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [currentUser, setCurrentUser] = useState(null)
  const [loading, setLoading] = useState(true)

 
  useEffect(() => {
    const savedUser = localStorage.getItem("currentUser");
    if (savedUser) {
      setCurrentUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, []);


  const login = (user) => {
    setCurrentUser(user)
    localStorage.setItem("currentUser", JSON.stringify(user))
  };


  const logout = () => {
    setCurrentUser(null)
    localStorage.removeItem("currentUser")
  };

  return (
    <AuthContext.Provider value={{ currentUser, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
