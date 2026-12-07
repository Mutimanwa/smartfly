import { Outlet, Link } from 'react-router-dom'
import { Plane, ShieldCheck, Star } from 'lucide-react'

export default function AuthLayout() {
  return (
    <div className="min-h-screen w-full bg-slate-50 flex items-center justify-center p-4 sm:p-8">
      <div className="flex bg-white w-full max-w-5xl rounded-3xl shadow-xl overflow-hidden border border-slate-100">
        <div className="w-full lg:w-1/2 flex flex-col justify-center px-6 sm:px-12 py-12">
          <Link to="/" className="flex items-center gap-2 mb-10">
            <div className="w-9 h-9 bg-brand rounded-xl flex items-center justify-center text-white shadow-md shadow-brand/20">
              <Plane className="w-5 h-5" />
            </div>
            <span className="text-xl font-black tracking-tight text-navy">
              Smart<span className="text-brand">Fly</span>
            </span>
          </Link>
          <Outlet />
        </div>

        <div className="hidden lg:flex lg:w-1/2 relative bg-navy p-12 flex-col justify-between overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-60"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=1200&q=80')",
            }}
          />
          <div className="absolute inset-0 bg-linear-to-t from-navy via-navy/40 to-transparent" />

          <div className="relative z-10 flex items-center gap-2 text-xs font-bold text-white/80 uppercase tracking-widest">
            <Star className="w-4 h-4 text-gold-light" />
            Voyage sur mesure
          </div>

          <div className="relative z-10">
            <h2 className="text-3xl font-black text-white leading-tight mb-3">
              Explorez le monde avec une précision totale.
            </h2>
            <p className="text-sm text-white/70 leading-relaxed mb-6">
              Rejoignez la communauté de voyageurs qui privilégient l'efficacité et l'élégance dans
              chaque déplacement.
            </p>
            <div className="flex items-center gap-2 text-xs font-bold text-white/80 bg-white/10 border border-white/10 rounded-xl px-4 py-3 w-fit backdrop-blur">
              <ShieldCheck className="w-4 h-4 text-status-success" />
              Paiement sécurisé · Assistance 24/7
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
