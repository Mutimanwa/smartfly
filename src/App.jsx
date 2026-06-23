import { BrowserRouter as Router, Routes, Route, Outlet, Navigate } from 'react-router-dom';

// LAYOUT CENTRAL
import DashboardLayout from './layouts/DashboardLayout';

// PAGES PUBLIQUES (Landing & Auth)
import Home from './pages/leading/Home'; // Ta Leading / Landing page
import Login from './pages/auth/Login';
import Register from './pages/auth/Register';

// PAGES ADMINISTRATION (ADMIN)
import AdminDashboard from './pages/admin/Dashboard';
import AdminVols from './pages/admin/Vols';
import AdminClients from './pages/admin/Clients';
import AdminSejours from './pages/admin/Sejours';
import AdminReservations from './pages/admin/Reservations';
import AdminFinances from './pages/admin/Finances';
import AdminParametres from './pages/admin/Parametres';

// PAGES VOYAGEURS (CLIENTS)
import ClientDashboard from './pages/clients/Dashboard';
import VolsDisponibles from './pages/clients/VolsDisponible';
import SejoursClient from './pages/clients/SejoursClient';
import Confirmation from './pages/clients/Confirmation';
import Sidebar from './components/shared/Sidebar';
import AuthLayout from './layouts/AuthLayout';
import ParametresClient from './pages/clients/Parametre';
import Reservation from './pages/clients/Reservation';
import Paiement from './pages/clients/Paiement';
import DetailVoyage from './pages/clients/DetailVoyage';
import AjouterVol from './pages/admin/AjouterVol';
import AjouterSejour from './pages/admin/AjouterSejour';
import MesVoyages from './pages/clients/MesVoyages';


export default function App() {
   return (
      <Router>
         <Routes>

            {/* ================= ROUTES PUBLIQUES ================= */}

            <Route path="/" element={<Home />} />
            <Route path='/auth' element={<AuthLayout><Outlet /></AuthLayout>}>
               <Route path="login" element={<Login />} />
               <Route path="register" element={<Register />} />
            </Route>


            {/* ================= ESPACE ADMINISTRATION ================= */}
            <Route
               path="/admin"
               element={
                  <DashboardLayout role="admin" userProfile={{ name: "Nelson Blessing", role: "Directeur Agence" }} sidebarMenu={<Sidebar role="admin" />}>
                     <Outlet />
                  </DashboardLayout>
               }
            >
               {/* Redirection automatique de /admin vers /admin/dashboard */}
               <Route index element={<Navigate to="dashboard" replace />} />
               <Route path="dashboard" element={<AdminDashboard />} />
               <Route path="vols" element={<AdminVols />} />
               <Route path="vols/ajouter" element={<AjouterVol />} />
               <Route path="sejours" element={<AdminSejours />} />
               <Route path="sejours/ajouter" element={<AjouterSejour />} />
               <Route path="clients" element={<AdminClients />} />
               <Route path="reservations" element={<AdminReservations />} />
               <Route path="finances" element={<AdminFinances />} />
               <Route path="parametres" element={<AdminParametres />} />
            </Route>

            {/* ================= ESPACE CLIENTS / VOYAGEURS ================= */}
            <Route
               path="/client"
               element={
                  <DashboardLayout role="client" userProfile={{ name: "Sophie Marchand", role: "Membre Premium" }} sidebarMenu={<Sidebar role="client" />}>
                     <Outlet />
                  </DashboardLayout>
               }
            >
               {/* Redirection automatique de /client vers /client/dashboard */}
               <Route index element={<Navigate to="dashboard" replace />} />
               <Route path="dashboard" element={<ClientDashboard />} />
               <Route path="vols" element={<VolsDisponibles />} />
               <Route path="sejours" element={<SejoursClient />} />
               <Route path="voyages" element={<MesVoyages />} />
               <Route path="voyages/detail" element={<DetailVoyage />} />
               <Route path="reservation" element={<Reservation />} />
               <Route path="paiement" element={<Paiement />} />
               <Route path="confirmation" element={<Confirmation />} />
               <Route path="parametres" element={<ParametresClient />} />
            </Route>

            {/* Redirection globale si la route n'existe pas (404) */}
            <Route path="*" element={<Navigate to="/" replace />} />

         </Routes>
      </Router>
   );
}