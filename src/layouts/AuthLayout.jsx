export default function AuthLayout({ children }) {
  return (
  <div className=" w-full">
      <div className="flex bg-white w-300 rounded-3xl shadow-lg overflow-hidden mx-auto my-16">
              {/* Côté Gauche : Zone du Formulaire */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center items-center px-6 sm:px-12 lg:px-20 py-12">
        <div className="w-full max-w-md">
          {/* Contenu dynamique (Formulaire de connexion / inscription) */}
          {children}
        </div>
      </div>

      {/* Côté Droit : Panneau Visuel Immersif (Masqué sur mobile) */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-brand p-16 items-end overflow-hidden">
        {/* Image de fond avec overlay dégradé */}
        <div 
          className="absolute inset-0 bg-cover bg-center transition-transform duration-700 hover:scale-105"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=1200&q=80')" }}
        />
        <div className="absolute inset-0 bg-linear-to-t from-navy via-navy/20 to-transparent" />

        {/* Carte de réassurance en bas (Flottante avec effet de flou) */}
        <div className="relative z-10 bg-white/90 backdrop-blur-md p-8 rounded-2xl border border-white/20 shadow-2xl max-w-lg">
          <div className="flex -space-x-2 mb-4">
            <img className="w-8 h-8 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop&crop=faces" alt="User 1" />
            <img className="w-8 h-8 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces" alt="User 2" />
            <img className="w-8 h-8 rounded-full border-2 border-white" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=faces" alt="User 3" />
            <span className="flex items-center justify-center text-xs font-semibold text-brand bg-brand-light px-2 py-1 rounded-full border-2 border-white ml-3">
              +2.5k voyageurs actifs
            </span>
          </div>
          <h2 className="text-2xl font-bold text-navy mb-2">
            Explorez le monde avec une précision totale.
          </h2>
          <p className="text-slate-600 text-sm leading-relaxed">
            Rejoignez la communauté de voyageurs qui privilégient l'efficacité et l'élégance dans chaque déplacement.
          </p>
        </div>
      </div>
      </div>

    </div>
  );
}