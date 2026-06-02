export default function DashboardLayout({ children, sidebarMenu, userProfile }) {
  return (
    <div className="min-h-screen w-full flex bg-slate-50 text-slate-900 font-sans">
      
      {/* 1. BARRE LATÉRALE (Sidebar) */}
      <aside className="w-64 fixed inset-y-0 left-0 bg-white border-r border-slate-100 flex flex-col justify-between z-20">
        <div>
          {/* Logo Section */}
          <div className="h-20 flex items-center px-8 border-b border-slate-50">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center text-white font-black text-lg shadow-sm">S</div>
              <span className="text-xl font-black tracking-tight text-brand">SmartFly</span>
            </div>
          </div>

          {/* Liens de Navigation du Menu */}
          <nav className="p-4 flex flex-col gap-1">
            {sidebarMenu}
          </nav>
        </div>

        {/* Footer de la Sidebar (Bouton Déconnexion ou Paramètres) */}
        <div className="p-4 border-t border-slate-50">
          <button className="w-full flex items-center gap-3 px-4 py-3 text-sm font-semibold text-slate-500 hover:text-status-danger hover:bg-status-danger/5 rounded-xl transition-colors duration-200">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            Déconnexion
          </button>
        </div>
      </aside>

      {/* 2. ESPACE DE CONTENU DROIT */}
      <div className="flex-1 pl-64 flex flex-col min-h-screen">
        
        {/* Barre Supérieure (Topbar) */}
        <header className="h-20 bg-white border-b border-slate-100 flex items-center justify-between px-8 sticky top-0 z-10 shadow-sm shadow-slate-100/40">
          {/* Barre de Recherche Globale */}
          <div className="w-96 relative flex items-center">
            <span className="absolute left-4 text-slate-400">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
            </span>
            <input 
              type="text" 
              placeholder="Rechercher un dossier, un client..." 
              className="w-full bg-slate-50 text-sm pl-12 pr-4 py-2.5 rounded-xl border border-transparent focus:bg-white focus:border-brand/30 focus:outline-none transition-all duration-200"
            />
          </div>

          {/* Profil Utilisateur et Notifications */}
          <div className="flex items-center gap-6">
            {/* Cloche de Notifications */}
            <button className="relative p-2 text-slate-400 hover:text-brand transition-colors">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
              <span className="absolute top-1 right-1 w-2 h-2 bg-status-danger rounded-full" />
            </button>

            {/* Séparateur */}
            <div className="h-8 w-px bg-slate-200" />

            {/* Widget Profil */}
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-800">{userProfile?.name || 'Utilisateur'}</p>
                <p className="text-xs font-semibold text-slate-400 tracking-wider uppercase">{userProfile?.role || 'Voyageur'}</p>
              </div>
              <img 
                className="w-10 h-10 rounded-full border-2 border-brand/10 object-cover" 
                src={userProfile?.avatar || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop&crop=faces'} 
                alt="Avatar" 
              />
            </div>
          </div>
        </header>

        {/* Zone de Contenu Principal */}
        <main className="flex-1 p-8 overflow-y-auto max-w-(screen-2xl) w-full mx-auto">
          {children}
        </main>
      </div>

    </div>
  );
}