import { createContext, useContext, useState } from "react";


const AuthContext = createContext()

export const AuthProvider = ({children}) => {
    const [token, setTokem] = useState(localStorage.getItem('token'))

    const login = (t) => {
        localStorage.getItem('token', t)
        setTokem(t)
    }

    const logout = () => {
        localStorage.removeItem('token')
        setTokem(null)
    }

    return (
        <AuthContext.Provider
        value={{ token, isAuthenticated: !!token, login, logout }}>
        {children}
         </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext)