import { Link } from 'react-router-dom'
import {
  Plane,
  BedDouble,
  MapPin,
  ShieldCheck,
  Headset,
  Globe,
  ArrowRight,
  CircleCheck,
  Compass,
} from 'lucide-react'
import Button from '../../components/ui/Button'
import { useAuth } from '../../context/auth'

const SERVICES = [
  {
    icon: Plane,
    title: 'Vols sélectionnés',
    description: 'Des tarifs négociés sur les meilleures compagnies, avec bagage et assistance inclus.',
  },
  {
    icon: BedDouble,
    title: 'Séjours d’exception',
    description: 'Hôtels haut de gamme vérifiés, expériences locales et conciergerie dédiée.',
  },
  {
    icon: ShieldCheck,
    title: 'Paiement sécurisé',
    description: 'Transactions chiffrées, annulation flexible et suivi de dossier en temps réel.',
  },
  {
    icon: Headset,
    title: 'Assistance 24/7',
    description: 'Une équipe joignable à tout moment, du départ jusqu’au retour.',
  },
]

const DESTINATIONS = [
  {
    city: 'Tokyo',
    country: 'Japon',
    from: '890 €',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deceeaf7?auto=format&fit=crop&w=800&q=80',
  },
  {
    city: 'Bali',
    country: 'Indonésie',
    from: '1 120 €',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=800&q=80',
  },
  {
    city: 'Dubaï',
    country: 'Émirats arabes unis',
    from: '640 €',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?auto=format&fit=crop&w=800&q=80',
  },
]

export default function Home() {
  const { user } = useAuth()
  const dashboardPath = user?.role === 'admin' ? '/admin/dashboard' : '/client/dashboard'

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Navigation */}
      <nav className="fixed top-0 inset-x-0 z-50 flex items-center justify-between px-6 sm:px-10 py-4 bg-[#232FA8]/95 backdrop-blur border-b border-white/10">
        <Link to="/" className="flex items-center gap-2 text-white">
          <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
            <Plane className="w-4 h-4" />
          </div>
          <span className="text-lg font-black tracking-tight">
            Smart<span className="text-white/80">Fly</span>
          </span>
        </Link>

        <div className="hidden md:flex gap-8 text-sm font-semibold text-white/70">
          <Link to="/a-propos" className="hover:text-white transition-colors">À propos</Link>
          <a href="#services" className="hover:text-white transition-colors">Services</a>
          <Link to="/destinations" className="hover:text-white transition-colors">Destinations</Link>
          <Link to="/offres" className="hover:text-white transition-colors">Offres</Link>
        </div>

        {user ? (
          <Link to={dashboardPath}>
            <Button variant="brand" size="sm" className="px-5">Mon espace</Button>
          </Link>
        ) : (
          <div className="flex items-center gap-2">
            <Link to="/auth/login" className="hidden sm:block">
              <Button variant="ghost" size="sm" className="text-white hover:bg-white/10">
                Connexion
              </Button>
            </Link>
            <Link to="/auth/register">
              <Button variant="brand" size="sm" className="px-5">S'inscrire</Button>
            </Link>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section className="relative min-h-[92vh] flex items-center justify-center px-6">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-linear-to-b from-brand/70 via-[#232FA8]/40 to-[#1B2380]/90" />

        <div className="relative z-10 text-center max-w-3xl pt-24 animate-slide-up">
          <span className="inline-flex items-center gap-2 bg-white/10 border border-white/20 text-white text-[11px] font-bold uppercase tracking-widest px-4 py-1.5 rounded-full mb-6 backdrop-blur">
            <Compass className="w-3.5 h-3.5 text-white/80" />
            Agence de voyage premium
          </span>
          <h1 className="text-4xl sm:text-6xl font-black text-white leading-tight tracking-tight">
            Voyagez avec <span className="text-white/80">précision</span>, réservez avec élégance.
          </h1>
          <p className="text-white/70 text-base sm:text-lg mt-5 max-w-xl mx-auto leading-relaxed">
            Vols, séjours et expériences sur mesure. SmartFly orchestre chaque détail de votre
            voyage, du premier clic au retour.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8">
            <Link to={user ? dashboardPath : '/auth/register'}>
              <Button variant="brand" size="lg" className="px-8">
                Commencer l'aventure
              </Button>
            </Link>
            <a href="#services">
              <Button variant="outline" size="lg" className="px-8 bg-white/5 border-white/20 text-white hover:bg-white/10">
                Découvrir les services
              </Button>
            </a>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs font-semibold text-white/60 mt-10">
            <span className="flex items-center gap-1.5"><CircleCheck className="w-4 h-4 text-status-success" /> +2 500 voyageurs</span>
            <span className="flex items-center gap-1.5"><CircleCheck className="w-4 h-4 text-status-success" /> 40 destinations</span>
            <span className="flex items-center gap-1.5"><CircleCheck className="w-4 h-4 text-status-success" /> Note 4.9/5</span>
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-6xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-black tracking-tight">Un service pensé pour vous</h2>
          <p className="text-sm font-medium text-slate-500 mt-2">
            Tout ce dont vous avez besoin pour voyager sereinement.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {SERVICES.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                className="bg-white border border-slate-200/70 rounded-2xl p-6 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all"
              >
                <div className="w-11 h-11 bg-brand-light text-brand rounded-xl flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-black text-slate-900 mb-1">{service.title}</h3>
                <p className="text-xs font-medium text-slate-500 leading-relaxed">
                  {service.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Destinations */}
      <section id="destinations" className="bg-slate-50 py-20">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 mb-10">
            <div>
              <h2 className="text-3xl font-black tracking-tight">Destinations populaires</h2>
              <p className="text-sm font-medium text-slate-500 mt-2">
                Nos séjours les plus demandés ce mois-ci.
              </p>
            </div>
            <Link to="/auth/login" className="text-sm font-bold text-brand inline-flex items-center gap-1 hover:underline">
              Voir tout <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DESTINATIONS.map((destination) => (
              <div
                key={destination.city}
                className="relative h-72 rounded-3xl overflow-hidden group cursor-pointer"
              >
                <img
                  src={destination.image}
                  alt={destination.city}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-linear-to-t from-[#1B2380]/90 via-[#232FA8]/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 flex items-end justify-between">
                  <div>
                    <p className="flex items-center gap-1.5 text-[10px] font-bold text-white/60 uppercase tracking-widest">
                      <MapPin className="w-3 h-3" /> {destination.country}
                    </p>
                    <h3 className="text-xl font-black text-white mt-1">{destination.city}</h3>
                  </div>
                  <span className="bg-white/15 border border-white/20 backdrop-blur text-white text-xs font-bold px-3 py-1.5 rounded-lg">
                    dès {destination.from}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-brand rounded-3xl p-10 sm:p-14 text-center relative overflow-hidden">
          <Globe className="absolute -right-10 -bottom-10 w-64 h-64 text-white/5" />
          <h2 className="text-3xl font-black text-white tracking-tight relative z-10">
            Prêt à décoller ?
          </h2>
          <p className="text-white/60 text-sm font-semibold mt-3 max-w-lg mx-auto relative z-10">
            Créez votre compte gratuitement et réservez votre prochain voyage en quelques minutes.
          </p>
          <div className="mt-8 flex justify-center relative z-10">
            <Link to={user ? dashboardPath : '/auth/register'}>
              <Button variant="brand" size="lg" icon={ArrowRight} className="px-8 flex-row-reverse">
                Réserver maintenant
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-slate-100 py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-medium text-slate-500">
          <span>© {new Date().getFullYear()} SmartFly. Tous droits réservés.</span>
          <div className="flex items-center gap-5">
            <a href="#" className="hover:text-slate-700 transition-colors">Confidentialité</a>
            <a href="#" className="hover:text-slate-700 transition-colors">Conditions</a>
            <a href="#" className="hover:text-slate-700 transition-colors">Mentions légales</a>
          </div>
        </div>
      </footer>
    </div>
  )
}
