import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  Plane,
  BedDouble,
  Users,
  CalendarCheck,
  Wallet,
  Settings,
  LogOut,
  Luggage,
  Plus,
  CircleUser,
} from 'lucide-react'
import { useAuth } from '../../context/auth'

const MENUS = {
  admin: [
    { label: 'Tableau de bord', path: '/admin/dashboard', icon: LayoutDashboard },
    { label: 'Vols', path: '/admin/vols', icon: Plane },
    { label: 'Séjours', path: '/admin/sejours', icon: BedDouble },
    { label: 'Réservations', path: '/admin/reservations', icon: CalendarCheck },
    { label: 'Clients', path: '/admin/clients', icon: Users },
    { label: 'Finances', path: '/admin/finances', icon: Wallet },
    { label: 'Paramètres', path: '/admin/parametres', icon: Settings },
  ],
  client: [
    { label: 'Tableau de bord', path: '/client/dashboard', icon: LayoutDashboard },
    { label: 'Réserver un vol', path: '/client/vols', icon: Plane },
    { label: 'Réserver un séjour', path: '/client/sejours', icon: BedDouble },
    { label: 'Mes voyages', path: '/client/voyages', icon: Luggage },
    { label: 'Mon profil', path: '/client/parametres', icon: CircleUser },
  ],
}

export default function Sidebar({ role = 'client' }) {
  const location = useLocation()
  const navigate = useNavigate()
  const { logout } = useAuth()
  const menu = MENUS[role] || MENUS.client

  const handleLogout = () => {
    logout()
    navigate('/auth/login', { replace: true })
  }

  return (
    <aside className="w-64 fixed inset-y-0 left-0 bg-white border-r border-slate-100 flex flex-col justify-between z-30">
      <div>
        <Link to={role === 'admin' ? '/admin/dashboard' : '/client/dashboard'} className="h-20 flex items-center px-6 border-b border-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-brand rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md shadow-brand/10">
              S
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tight text-brand leading-none">SmartFly</span>
              <span className="text-[10px] font-bold text-brand uppercase tracking-widest mt-0.5">
                {role === 'admin' ? 'Espace Agence' : 'Premium Club'}
              </span>
            </div>
          </div>
        </Link>

        <nav className="p-4 flex flex-col gap-1 overflow-y-auto max-h-[calc(100vh-160px)]">
          {menu.map((item) => {
            const Icon = item.icon
            const isActive = location.pathname === item.path
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`w-full flex items-center gap-3 px-4 py-3 text-xs font-bold rounded-xl transition-all duration-200 group ${
                  isActive
                    ? 'bg-brand text-white shadow-md shadow-brand/10'
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Icon
                  className={`w-4.5 h-4.5 ${
                    isActive ? 'text-white' : 'text-slate-400 group-hover:text-brand'
                  } transition-colors`}
                />
                <span>{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>

      <div className="p-4 space-y-2 border-t border-slate-50">
        <Link
          to={role === 'admin' ? '/admin/reservations' : '/client/vols'}
          className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-brand-light text-brand text-xs font-black hover:bg-brand/10 transition-colors"
        >
          <span className="w-6 h-6 rounded-full bg-white/70 flex items-center justify-center shrink-0">
            <Plus className="w-3.5 h-3.5" />
          </span>
          {role === 'admin' ? 'Nouveau dossier' : 'Réserver un vol'}
        </Link>
        <button
          type="button"
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-4 py-3 text-xs font-bold text-slate-500 hover:text-status-danger hover:bg-status-danger/5 rounded-xl transition-all duration-200 cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Déconnexion</span>
        </button>
      </div>
    </aside>
  )
}
