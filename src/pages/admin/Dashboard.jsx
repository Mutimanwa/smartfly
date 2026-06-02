export default function DashboardAdmin() {
  // Icônes spécifiques pour l'analyse business
  const Icons = {
    TrendingUp: () => <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>,
    Dollar: () => <svg className="w-5 h-5 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    Calendar: () => <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>,
    Users: () => <svg className="w-5 h-5 text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" /></svg>
  };

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* 1. TOP BAR TITRE */}
      <div>
        <h1 className="text-2xl font-black text-navy tracking-tight">Console d'Administration</h1>
        <p className="text-slate-400 text-xs font-semibold">Vue d'ensemble des performances commerciales et de l'activité globale de SmartFly.</p>
      </div>

      {/* 2. GRILLE DE KPI FINANCIERS ET OPÉRATIONNELS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* CA Cumulé */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex justify-between items-center">
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Chiffre d'Affaires</span>
            <p className="text-3xl font-black text-slate-900">142 380 €</p>
            <div className="flex items-center gap-1 text-emerald-600 text-[10px] font-bold bg-emerald-50 px-2 py-0.5 rounded-md w-fit">
              <Icons.TrendingUp /> <span>+18.4% ce mois</span>
            </div>
          </div>
          <div className="p-4 bg-emerald-50 rounded-2xl">{Icons.Dollar()}</div>
        </div>

        {/* Réservations actives */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex justify-between items-center">
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Réservations Actives</span>
            <p className="text-3xl font-black text-slate-900">328</p>
            <span className="text-[10px] text-indigo-600 font-bold bg-indigo-50 px-2 py-0.5 rounded-md inline-block">42 en attente de visa</span>
          </div>
          <div className="p-4 bg-indigo-50 rounded-2xl">{Icons.Calendar()}</div>
        </div>

        {/* Nouveaux clients */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex justify-between items-center">
          <div className="space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Nouveaux Clients</span>
            <p className="text-3xl font-black text-slate-900">+56</p>
            <span className="text-[10px] text-brand font-bold bg-brand/5 px-2 py-0.5 rounded-md inline-block">7 derniers jours</span>
          </div>
          <div className="p-4 bg-brand/5 rounded-2xl">{Icons.Users()}</div>
        </div>
      </div>

      {/* 3. GRAPHIQUES ET ANALYTICS (Simulés en CSS pur d'après Dashboard admin.png) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Bloc Évolution des Ventes */}
        <div className="lg:col-span-2 bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-slate-800 text-sm">Évolution des ventes (2026)</h3>
            <span className="text-[11px] font-bold text-slate-400">Vue mensuelle</span>
          </div>
          {/* Simulation d'un graphique à barres épuré */}
          <div className="h-48 flex items-end justify-between gap-3 pt-6 px-2">
            {[
              { month: 'Jan', val: '40%' }, { month: 'Fév', val: '55%' }, 
              { month: 'Mar', val: '75%' }, { month: 'Avr', val: '60%' }, 
              { month: 'Mai', val: '90%' }, { month: 'Juin', val: '100%' }
            ].map((bar, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                <div className="w-full bg-slate-50 hover:bg-indigo-50 rounded-t-lg h-full flex items-end transition-all">
                  <div 
                    className="w-full bg-brand rounded-t-lg transition-all duration-500 group-hover:bg-indigo-600" 
                    style={{ height: bar.val }}
                  />
                </div>
                <span className="text-[10px] font-bold text-slate-400">{bar.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Bloc Ventilation des Offres (Donut simulation) */}
        <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
          <h3 className="font-bold text-slate-800 text-sm mb-4">Répartition des produits</h3>
          <div className="flex-1 flex flex-col justify-center items-center gap-6">
            {/* Rond central simulation */}
            <div className="w-28 h-28 rounded-full border-8 border-brand border-t-gold flex items-center justify-center font-black text-slate-800 text-sm shadow-xs">
              70% Vols
            </div>
            {/* Légende */}
            <div className="w-full grid grid-cols-2 gap-2 text-[11px] font-bold">
              <div className="flex items-center gap-2 text-slate-600">
                <span className="w-2.5 h-2.5 rounded-sm bg-brand inline-block" /> Billetterie Vols
              </div>
              <div className="flex items-center gap-2 text-slate-600">
                <span className="w-2.5 h-2.5 rounded-sm bg-gold inline-block" /> Packages Séjours
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* 4. DERNIÈRES ACTIVITÉS AGENT (Le flux live en bas) */}
      <div className="bg-white rounded-2xl border border-slate-100 shadow-sm p-6">
        <h3 className="font-bold text-slate-800 text-sm mb-4">Flux d'activités en temps réel</h3>
        <div className="divide-y divide-slate-50 text-xs font-semibold text-slate-600">
          {[
            { text: "Nouvelle réservation émise par Sophie Marchand pour Paris ➔ Tokyo", time: "Il y a 5 min", icon: "✨" },
            { text: "Ajustement du taux de commission globale à 7.5% par la direction", time: "Il y a 42 min", icon: "⚙️" },
            { text: "Alerte de capacité : Le vol SF-2026-02 à destination de Zanzibar est désormais COMPLET", time: "Il y a 2 heures", icon: "🚨" }
          ].map((act, i) => (
            <div key={i} className="py-3.5 flex justify-between items-center gap-4 first:pt-0 last:pb-0">
              <div className="flex items-center gap-3">
                <span className="text-sm">{act.icon}</span>
                <span className="text-slate-700">{act.text}</span>
              </div>
              <span className="text-[10px] text-slate-400 font-medium tracking-wide shrink-0">{act.time}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}