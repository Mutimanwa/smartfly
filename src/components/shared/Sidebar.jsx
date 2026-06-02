import { Link, useLocation, useNavigate } from 'react-router-dom';

// Les icônes SVG minimalistes adaptées au design premium
const Icons = {
  Dashboard: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2H6a2 2 0 01-2-2v-4zM14 16a2 2 0 012-2h2a2 2 0 012 2v4a2 2 0 01-2 2h-2a2 2 0 01-2-2v-4z" /></svg>,
  Vols: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg>,
  Sejours: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" /></svg>,
  Clients: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>,
  Reservations: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
  Finances: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
  Parametres: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>,
  Logout: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
};

export default function Sidebar({ role = 'client' }) {
  const location = useLocation();
  const navigate = useNavigate();

  // Définition des structures de menus 
  const menus = {
    admin: [
      { label: "Tableau de bord", path: "/admin/dashboard", icon: Icons.Dashboard },
      { label: "Gestion des Vols", path: "/admin/vols", icon: Icons.Vols },
      { label: "Gestion Séjours", path: "/admin/sejours", icon: Icons.Sejours },
      { label: "Fiches Clients", path: "/admin/clients", icon: Icons.Clients },
      { label: "Réservations", path: "/admin/reservations", icon: Icons.Reservations },
      { label: "Suivi Financier", path: "/admin/finances", icon: Icons.Finances },
      { label: "Paramètres", path: "/admin/parametres", icon: Icons.Parametres },
    ],
    client: [
      { label: "Mon Dashboard", path: "/client/dashboard", icon: Icons.Dashboard },
      { label: "Mes Vols", path: "/client/vols", icon: Icons.Vols },
      { label: "Mes Séjours", path: "/client/sejours", icon: Icons.Sejours },
      { label: "Mes Factures", path: "/client/finances", icon: Icons.Finances },
      { label: "Mon Profil", path: "/client/parametres", icon: Icons.Parametres },
    ]
  };

  const currentMenu = menus[role] || menus.client;

  return (
    <aside className="w-64 fixed inset-y-0 left-0 bg-white border-r border-slate-100 flex flex-col justify-between z-30 shadow-sm">
      <div>
        {/* Brand Logo Identity */}
        <div className="h-20 flex items-center px-6 border-b border-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-brand rounded-xl flex items-center justify-center text-white font-black text-xl shadow-md shadow-brand/10">
              S
            </div>
            <div className="flex flex-col">
              <span className="text-lg font-black tracking-tight text-navy leading-none">SmartFly</span>
              <span className="text-[10px] font-bold text-gold uppercase tracking-widest mt-0.5">
                {role === 'admin' ? 'Espace Agence' : 'Premium Club'}
              </span>
            </div>
          </div>
        </div>

        {/* Navigation Menu Links */}
        <nav className="p-4 flex flex-col gap-1.5 overflow-y-auto max-h-[calc(100vh-160px)]">
          {currentMenu.map((item, index) => {
            const IconComponent = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <Link
                key={index}
                to={item.path}
                className={`w-full flex items-center gap-3.5 px-4 py-3 text-xs font-bold rounded-xl transition-all duration-200 group
                  ${isActive 
                    ? 'bg-brand text-white shadow-md shadow-brand/10' 
                    : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50'
                  }
                `}
              >
                <div className={`${isActive ? 'text-white' : 'text-slate-400 group-hover:text-brand'} transition-colors`}>
                  <IconComponent />
                </div>
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* Sidebar Footer Action */}
      <div className="p-4 border-t border-slate-50 bg-slate-50/40">
        <button 
          onClick={() => navigate('/login')}
          className="w-full flex items-center gap-3.5 px-4 py-3 text-xs font-bold text-slate-500 hover:text-status-danger hover:bg-status-danger/5 rounded-xl transition-all duration-200 cursor-pointer"
        >
          <Icons.Logout />
          <span>Déconnexion</span>
        </button>
      </div>
    </aside>
  );
}