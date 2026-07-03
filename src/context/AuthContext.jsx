import { createContext, useState, useContext, useEffect, useCallback } from 'react';
import { jwtDecode } from 'jwt-decode';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [token, setToken] = useState(() => localStorage.getItem('token'));
    const [loading, setLoading] = useState(true);

    const logout = useCallback(() => {
        localStorage.removeItem('token');
        setToken(null);
        setUser(null);
    }, []);

    useEffect(() => {
        if (token) {
            try {
                const decoded = jwtDecode(token);
                // Vérifier si le token est expiré
                if (decoded.exp * 1000 > Date.now()) {
                    // Le payload du token doit contenir les informations de l'utilisateur
                    // Assurez-vous que votre backend inclut 'name' et 'role' dans le JWT
                    setUser({
                        name: decoded.name || 'Utilisateur',
                        role: decoded.role || 'client'
                    });
                } else {
                    // Le token est expiré, on déconnecte l'utilisateur
                    logout();
                }
            } catch (error) {
                console.error("Token invalide", error);
                logout();
            }
        }
        setLoading(false);

        // Écouteur pour les erreurs d'authentification globales
        const handleAuthError = () => logout();
        window.addEventListener('auth-error', handleAuthError);

        return () => {
            window.removeEventListener('auth-error', handleAuthError);
        };
    }, [token, logout]);

    const login = (newToken) => {
        localStorage.setItem('token', newToken);
        setToken(newToken);
    };

    const value = { user, token, login, logout, loading };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);