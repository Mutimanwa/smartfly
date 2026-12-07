import { useState } from 'react'
import { LogOut, Menu, X } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router-dom'
import Sidebar from '../components/shared/Sidebar'
import { useAuth } from '../context/auth'
import { initialsOf } from '../lib/format'

// Nom court façon maquette : « Julien L. »
const shortName = (name = '') => {
  const [first = '', ...rest] = name.trim().split(/\s+/)
  if (!rest.length) return first || 'Utilisateur'
  const last = rest[rest.length - 1]
  return `${first} ${last.charAt(0).toUpperCase()}.`
}

const SECTION_LABELS = [
  { prefix: '/admin', label: 'Administration' },
  { prefix: '/client', label: 'Espace voyageur' },
]

export default function DashboardLayout({ children }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const section = SECTION_LABELS.find((item) => location.pathname.startsWith(item.prefix))

  const handleLogout = () => {
    logout()
    navigate('/auth/login', { replace: true })
  }

  return (
    <div className="min-h-screen w-full flex bg-slate-50 text-slate-900 font-sans">
      {/* Sidebar desktop */}
      <div className="hidden lg:block">
        <Sidebar role={user?.role} />
      </div>

      {/* Sidebar mobile */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-40">
          <button
            type="button"
            aria-label="Fermer le menu"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-navy/40 backdrop-blur-sm"
          />
          <div className="relative h-full w-64">
            <Sidebar role={user?.role} />
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="absolute top-6 -right-12 p-2 rounded-xl bg-white text-slate-600 shadow"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      <div className="flex-1 lg:pl-64 flex flex-col min-h-screen">
        <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between gap-4 px-4 sm:px-8 sticky top-0 z-20">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden p-2 rounded-xl text-slate-500 hover:bg-slate-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0 flex items-center gap-6">
              <h2 className="text-xl font-black text-brand tracking-tight truncate">
                {user?.role === 'admin'
                  ? 'Administration'
                  : `Bonjour, ${(user?.name || 'Voyageur').split(' ')[0]} !`}
              </h2>
              <span className="hidden xl:inline text-[10px] font-black text-slate-300 uppercase tracking-widest">
                {section?.label || 'SmartFly'}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-800 leading-tight">
                  {shortName(user?.name)}
                </p>
                <p className="text-[10px] font-bold text-slate-400 tracking-wider">
                  {user?.role === 'admin' ? 'Directeur agence' : 'Voyageur Gold'}
                </p>
              </div>
              <div className="w-10 h-10 rounded-full bg-brand text-white flex items-center justify-center font-black text-xs">
                {initialsOf(user?.name)}
              </div>
              <button
                type="button"
                onClick={handleLogout}
                title="Déconnexion"
                className="p-2 rounded-xl text-slate-400 hover:text-status-danger hover:bg-status-danger/5 transition-colors cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-8 w-full max-w-[1400px] mx-auto">{children}</main>
      </div>
    </div>
  )
}
