import { Link } from 'react-router-dom'
import {
  Compass,
  ShieldCheck,
  Headset,
  Users,
  Globe,
  Award,
  ArrowRight,
  Plane,
  BedDouble,
} from 'lucide-react'
import PublicHeader from '../../components/shared/PublicHeader'
import Button from '../../components/ui/Button'
import Card from '../../components/ui/Card'
import { useAuth } from '../../context/auth'

const VALEURS = [
  {
    icon: Compass,
    title: 'Précision',
    text: 'Chaque itinéraire est vérifié : horaires, escales, correspondances et conditions d’annulation. Aucun détail n’est laissé au hasard.',
  },
  {
    icon: ShieldCheck,
    title: 'Sérénité',
    text: 'Paiement chiffré, prix recalculé côté serveur, annulation encadrée : vous savez toujours ce que vous payez et ce que vous pouvez changer.',
  },
  {
    icon: Headset,
    title: 'Présence',
    text: 'Une équipe joignable 24/7, du premier clic jusqu’au retour. Un dossier, un interlocuteur, une réponse.',
  },
]

const CHIFFRES = [
  { icon: Users, value: '+2 500', label: 'voyageurs accompagnés' },
  { icon: Globe, value: '40', label: 'destinations couvertes' },
  { icon: Award, value: '4,9/5', label: 'satisfaction moyenne' },
  { icon: Plane, value: '24/7', label: 'assistance dédiée' },
]

const ETAPES = [
  {
    icon: Compass,
    title: 'Vous choisissez',
    text: 'Vols et séjours sont publiés par notre agence, avec leurs disponibilités et leurs tarifs réels.',
  },
  {
    icon: BedDouble,
    title: 'Nous composons',
    text: 'Options de bagage, assurance, hébergement : votre dossier se construit selon votre budget.',
  },
  {
    icon: ShieldCheck,
    title: 'Nous sécurisons',
    text: 'Le montant est recalculé et validé côté serveur avant l’enregistrement de la réservation.',
  },
  {
    icon: ArrowRight,
    title: 'Vous voyagez',
    text: 'Votre dossier reste accessible dans votre espace, avec son statut et ses documents.',
  },
]

export default function APropos() {
  const { user } = useAuth()

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <PublicHeader solid />

      {/* Hero */}
      <header className="pt-32 pb-16 px-6 sm:px-10 bg-brand text-white">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-[11px] font-bold uppercase tracking-widest text-white/80">
            À propos
          </p>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tight mt-3 leading-tight">
            Le voyage est un art de la précision
          </h1>
          <p className="text-white/60 font-medium mt-5 max-w-2xl mx-auto leading-relaxed">
            SmartFly est une agence de voyage premium. Nous concevons des itinéraires vérifiés,
            réservables en ligne et suivis de bout en bout — sans intermédiaire opaque.
          </p>
        </div>
      </header>

      {/* Chiffres */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 -mt-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {CHIFFRES.map(({ icon: Icon, value, label }) => (
            <Card key={label} className="p-5 text-center">
              <Icon className="w-5 h-5 text-brand mx-auto mb-2" />
              <p className="text-xl font-black text-slate-900">{value}</p>
              <p className="text-[11px] font-medium text-slate-400 mt-0.5">{label}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Valeurs */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 py-20">
        <div className="text-center mb-12">
          <p className="text-[11px] font-bold uppercase tracking-widest text-brand">Nos valeurs</p>
          <h2 className="text-3xl font-black tracking-tight mt-2">Ce qui guide chaque dossier</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {VALEURS.map(({ icon: Icon, title, text }) => (
            <Card key={title} className="p-6">
              <span className="w-10 h-10 rounded-xl bg-brand-light text-brand flex items-center justify-center">
                <Icon className="w-5 h-5" />
              </span>
              <h3 className="text-base font-black text-slate-900 mt-4">{title}</h3>
              <p className="text-xs font-medium text-slate-500 leading-relaxed mt-2">{text}</p>
            </Card>
          ))}
        </div>
      </section>

      {/* Parcours */}
      <section className="bg-slate-50 border-y border-slate-100 py-20">
        <div className="max-w-6xl mx-auto px-6 sm:px-10">
          <div className="text-center mb-12">
            <p className="text-[11px] font-bold uppercase tracking-widest text-brand">
              Notre méthode
            </p>
            <h2 className="text-3xl font-black tracking-tight mt-2">Un parcours en quatre temps</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {ETAPES.map(({ icon: Icon, title, text }, index) => (
              <div key={title} className="relative">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Étape {index + 1}
                </span>
                <div className="w-10 h-10 rounded-xl bg-white border border-slate-200 text-brand flex items-center justify-center mt-2">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-black text-slate-900 mt-3">{title}</h3>
                <p className="text-xs font-medium text-slate-500 leading-relaxed mt-1.5">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="max-w-6xl mx-auto px-6 sm:px-10 py-20">
        <Card className="p-8 sm:p-10 bg-brand border-brand text-white text-center">
          <h2 className="text-2xl font-black tracking-tight">Prêt à partir ?</h2>
          <p className="text-white/60 text-sm font-medium mt-2 max-w-xl mx-auto">
            Consultez les offres du moment ou explorez nos destinations. Tout ce qui est affiché
            est réservable.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-7">
            <Link to="/offres">
              <Button variant="brand" icon={ArrowRight} className="flex-row-reverse">
                Voir les offres
              </Button>
            </Link>
            <Link to={user ? '/client/vols' : '/auth/register'}>
              <Button variant="outline" className="bg-white/5 border-white/20 text-white hover:bg-white/10">
                {user ? 'Réserver un vol' : 'Créer un compte'}
              </Button>
            </Link>
          </div>
        </Card>
      </section>

      <footer className="bg-brand text-white/60 px-6 sm:px-10 py-10">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row justify-between gap-4 text-xs font-medium">
          <p>© 2024 VoyageSerein. Tous droits réservés.</p>
          <p>Excellence en voyage sur mesure.</p>
        </div>
      </footer>
    </div>
  )
}
