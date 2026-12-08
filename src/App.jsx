import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'

// Pages publiques
import Home from './pages/leading/Home'
import Login from './pages/auth/Login'
import Register from './pages/auth/Register'
import NotFound from './pages/leading/NotFound'
import Destinations from './pages/leading/Destinations'
import Offres from './pages/leading/Offres'
import APropos from './pages/leading/APropos'

// Espace administration
import AdminDashboard from './pages/admin/Dashboard'
import AdminVols from './pages/admin/Vols'
import AjouterVol from './pages/admin/AjouterVol'
import AdminSejours from './pages/admin/Sejours'
import AjouterSejour from './pages/admin/AjouterSejour'
import AdminClients from './pages/admin/Clients'
import AdminReservations from './pages/admin/Reservations'
import AdminFinances from './pages/admin/Finances'
import AdminParametres from './pages/admin/Parametres'

// Espace voyageur
import ClientDashboard from './pages/clients/Dashboard'
import VolsDisponibles from './pages/clients/VolsDisponible'
import SejoursClient from './pages/clients/SejoursClient'
import Reservation from './pages/clients/Reservation'
import Paiement from './pages/clients/Paiement'
import Confirmation from './pages/clients/Confirmation'
import DetailVoyage from './pages/clients/DetailVoyage'
import MesVoyages from './pages/clients/MesVoyages'
import ParametresClient from './pages/clients/Parametre'

import AuthLayout from './layouts/AuthLayout'
import ProtectedRoute from './components/auth/ProtectedRoute'

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Routes publiques */}
        <Route path="/" element={<Home />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/offres" element={<Offres />} />
        <Route path="/a-propos" element={<APropos />} />
        <Route path="/auth" element={<AuthLayout />}>
          <Route index element={<Navigate to="login" replace />} />
          <Route path="login" element={<Login />} />
          <Route path="register" element={<Register />} />
        </Route>

        {/* Espace administration */}
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route path="/admin">
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<AdminDashboard />} />
            <Route path="vols" element={<AdminVols />} />
            <Route path="vols/ajouter" element={<AjouterVol />} />
            <Route path="vols/:id/modifier" element={<AjouterVol />} />
            <Route path="sejours" element={<AdminSejours />} />
            <Route path="sejours/ajouter" element={<AjouterSejour />} />
            <Route path="sejours/:id/modifier" element={<AjouterSejour />} />
            <Route path="clients" element={<AdminClients />} />
            <Route path="reservations" element={<AdminReservations />} />
            <Route path="finances" element={<AdminFinances />} />
            <Route path="parametres" element={<AdminParametres />} />
          </Route>
        </Route>

        {/* Espace voyageur */}
        <Route element={<ProtectedRoute allowedRoles={['client', 'admin']} />}>
          <Route path="/client">
            <Route index element={<Navigate to="dashboard" replace />} />
            <Route path="dashboard" element={<ClientDashboard />} />
            <Route path="vols" element={<VolsDisponibles />} />
            <Route path="sejours" element={<SejoursClient />} />
            <Route path="voyages" element={<MesVoyages />} />
            <Route path="voyages/:id" element={<DetailVoyage />} />
            <Route path="reservation" element={<Reservation />} />
            <Route path="paiement" element={<Paiement />} />
            <Route path="confirmation" element={<Confirmation />} />
            <Route path="parametres" element={<ParametresClient />} />
          </Route>
        </Route>

        <Route path="/unauthorized" element={<NotFound variant="unauthorized" />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Router>
  )
}
