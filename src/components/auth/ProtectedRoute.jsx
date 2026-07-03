import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import DashboardLayout from '../../layouts/DashboardLayout';
import Sidebar from '../shared/Sidebar';

/**
 * Protège les routes en vérifiant l'authentification et le rôle de l'utilisateur.
 * @param {{ allowedRoles: string[] }} props - Les rôles autorisés à accéder à la route.
 */
const ProtectedRoute = ({ allowedRoles }) => {
    const { user } = useAuth();
    const location = useLocation();

    if (!user) {
        // Si l'utilisateur n'est pas connecté, le rediriger vers la page de connexion.
        // On sauvegarde la page actuelle pour pouvoir le rediriger après connexion.
        return <Navigate to="/auth/login" state={{ from: location }} replace />;
    }

    // Si l'utilisateur est connecté mais n'a pas le bon rôle, on le redirige vers une page non autorisée.
    return allowedRoles.includes(user.role)
        ? <DashboardLayout userProfile={user} sidebarMenu={<Sidebar role={user.role} />}><Outlet /></DashboardLayout>
        : <Navigate to="/unauthorized" replace />;
};

export default ProtectedRoute;