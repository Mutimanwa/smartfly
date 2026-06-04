import { Link } from 'react-router-dom';
import Button from '../../components/ui/Button';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import { Calendar, Hotel, Map, MapPin, Plane,  Shield, Users } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen font-sans text-slate-900 bg-white">
      
      {/* =========================================
          1. NAVIGATION (Navbar transparente)
      ========================================= */}
      <nav className="absolute top-0 w-full z-50 flex items-center justify-between px-8 py-6 text-white bg-linear-to-b from-black/50 to-transparent">
        <div className="text-2xl font-black tracking-tight">Smart<span className='text-gold-light'>Fly</span> </div>
        
        <div className="hidden md:flex gap-8 text-sm font-medium">
          <a href="#services" className="hover:text-gold-light transition-colors border-b-2 border-gold-light">Services</a>
          <a href="#destinations" className="hover:text-gold-light transition-colors">Destinations</a>
          <a href="#offres" className="hover:text-gold-light transition-colors">Offres</a>
          <a href="#contact" className="hover:text-gold-light transition-colors">Contact</a>
        </div>
        
        <Link to="/auth/login">
          <Button variant="gold" size="sm" className="font-bold w-full md:w-auto h-10 px-8">
            S'inscrire
          </Button>
        </Link>
      </nav>

      {/* =========================================
          2. HERO SECTION & MOTEUR DE RECHERCHE
      ========================================= */}

      <section className="relative h-screen flex flex-col items-center justify-center px-4">
        {/* Image de fond (Ciel au lever du soleil) */}
        <div 
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1920&q=80')" }}
        />
        <div className="absolute inset-0 bg-black/20 z-0" />

        <div className="relative z-10 flex flex-col items-center w-full max-w-5xl  ">
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-12 text-center drop-shadow-lg">
            Explorez le monde facilement
          </h1>

          {/* Widget de Recherche (La barre blanche) */}
          <div className="bg-slate-100/95 backdrop-blur-md p-6 rounded-3xl shadow-2xl flex flex-col md:flex-row gap-4 w-full items-end">
            <div className="flex-1 w-full">
              <Input label="Destination" icon={MapPin} id="dest" placeholder="Où allez-vous ?" />
            </div>
            <div className="flex-1 w-full">
              <Input label="Dates" id="dates" icon={Calendar} type="date" />
            </div>
            <div className="flex-1 w-full">
              <Input label="Voyageurs" id="pax" icon={Users} type="number" min="1" placeholder="2" />
            </div>
            <Button variant="gold" size="lg" className="w-full md:w-auto h-11.5 px-8">
              Rechercher
            </Button>
          </div>
        </div>
      </section>

      {/* =========================================
          3. DESTINATIONS PRISÉES
      ========================================= */}
      <section id="destinations" className="py-24 px-8 max-w-7xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <p className="text-xs font-bold text-gold uppercase tracking-widest mb-2">Destinations</p>
            <h2 className="text-3xl font-bold text-slate-900">Destinations prisées</h2>
            <p className="text-slate-500 mt-2">Découvrez notre sélection des endroits les plus extraordinaires pour votre prochain voyage.</p>
          </div>
          <a href="#" className="hidden md:flex items-center gap-2 text-sm font-bold text-gold border-b-2 pointer hover:text-light-hover">
            Voir plus &rarr;
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Cartes Destinations */}
          {[
            { city: 'Paris', desc: 'France', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=800&fit=crop' },
            { city: 'Dubai', desc: 'Émirats Arabes Unis', img: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=600&h=800&fit=crop' },
            { city: 'Zanzibar', desc: 'Tanzanie', img: 'https://images.unsplash.com/photo-1586861635167-e5223aadc9fe?w=600&h=800&fit=crop' },
            { city: 'Tokyo', desc: 'Japon', img: 'https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?w=600&h=400&fit=crop' }
          ].map((dest, i) => (
            <Card key={i} hoverable className="group">
              <div className="h-64 overflow-hidden">
                <img src={dest.img} alt={dest.city} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-slate-900">{dest.city}</h3>
                <p className="text-sm text-slate-500">{dest.desc}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      {/* =========================================
          4. PRIVILÈGES (Section Sombre - Grille Bento)
      ========================================= */}
      <section id="offres" className="py-24 px-8 bg-navy text-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-xs font-bold text-gold uppercase tracking-widest mb-2">Exclusivités</p>
            <h2 className="text-3xl font-bold">Privilèges VoyageSerein</h2>
            <p className="text-slate-400 mt-2">Accédez à des avantages uniques pour transformer votre façon de voyager.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 h-auto lg:h-125">
            {/* Grande Carte (Gauche) */}
            <div className="lg:col-span-2 relative rounded-3xl overflow-hidden group">
              <img src="https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?w=1200&h=800&fit=crop" alt="Villa" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-linear-to-t from-navy/90 via-navy/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-8">
                <span className="bg-gold text-white text-xs font-bold px-3 py-1 rounded-full mb-4 inline-block">Offre Spéciale</span>
                <h3 className="text-3xl font-bold mb-2">Villas & Séjours</h3>
                <p className="text-slate-200 mb-6 max-w-md text-sm">Réservez des lieux d'exception pour un séjour inoubliable avec des services sur-mesure.</p>
                <Button variant="white" className="bg-white text-navy hover:bg-slate-100">En savoir plus</Button>
              </div>
            </div>

            {/* Petites Cartes (Droite) */}
            <div className="flex flex-col gap-6">
              <div className="flex-1 relative rounded-3xl overflow-hidden group">
                <img src="https://images.unsplash.com/photo-1520623661142-9cd6bb148dfa?w=600&h=400&fit=crop" alt="Business Class" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="text-xl font-bold">Surclassement offert</h3>
                  <p className="text-slate-200 text-sm">Volez en Premium ou Business Class.</p>
                </div>
              </div>
              <div className="flex-1 relative rounded-3xl overflow-hidden group">
                <img src="https://images.unsplash.com/photo-1526481280693-3bfa7568e0f3?w=600&h=400&fit=crop" alt="Zen Garden" className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/40" />
                <div className="absolute bottom-0 left-0 p-6">
                  <h3 className="text-xl font-bold">Accès Salons VIP</h3>
                  <p className="text-slate-200 text-sm">Profitez du calme avant votre vol.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================
          5. SERVICES 360°
      ========================================= */}
      <section id="services" className="py-24 px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-xs font-bold text-gold uppercase tracking-widest mb-2">Nos Offres</p>
          <h2 className="text-3xl font-bold text-slate-900">Un service 360° pour vos voyages</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { icon: <Plane />, title: 'Réservation Vols', desc: 'Accédez à des centaines de compagnies aériennes aux meilleurs tarifs.' },
            { icon: <Hotel />, title: 'Hôtels de Luxe', desc: 'Des partenariats exclusifs pour des établissements triés sur le volet.' },
            { icon: <Map />, title: 'Séjours Clé en Main', desc: 'Des circuits personnalisés organisés de A à Z par nos experts.' },
            { icon: <Shield />, title: "Assistance Voyage", desc: "Une équipe disponible 24h/24 pour répondre à tous vos besoins." }
          ].map((service, i) => (
            <div key={i} className="text-center p-6 border border-slate-100 rounded-3xl hover:shadow-lg transition-all">
              <div className="text-4xl mb-4 bg-slate-50 w-16 h-16 mx-auto rounded-2xl flex items-center justify-center">{service.icon}</div>
              <h3 className="text-lg font-bold text-slate-900 mb-2">{service.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* =========================================
          6. TÉMOIGNAGES
      ========================================= */}
      <section className="py-24 px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 text-center mb-16">Ils nous font confiance</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              { name: 'Élodie Laurent', role: 'Directrice Marketing', text: "Un service client exceptionnel. Mon voyage à Tokyo a été parfaitement orchestré, je n'ai eu à m'occuper de rien !", avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop' },
              { name: 'Julien Dubois', role: 'Entrepreneur', text: "L'expérience premium est réelle. Pour la première fois, j'ai voyagé avec une sérénité absolue. Je recommande.", avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop' }
            ].map((testi, i) => (
              <Card key={i} className="p-8">
                <div className="text-gold mb-4 flex gap-1">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                </div>
                <p className="text-slate-700 italic mb-6">"{testi.text}"</p>
                <div className="flex items-center gap-4">
                  <img src={testi.avatar} alt={testi.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <h4 className="font-bold text-slate-900">{testi.name}</h4>
                    <p className="text-xs text-slate-500">{testi.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* =========================================
          7. FOOTER
      ========================================= */}
      <footer className="bg-navy text-slate-400 py-12 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <div className="text-2xl font-black text-white tracking-tight mb-2">SmartFly</div>
            <p className="text-sm">© 2026 SmartFly. Tous droits réservés.<br/>Conçu pour les voyageurs exigeants.</p>
          </div>
          <div className="flex gap-6 text-sm font-medium">
            <a href="#" className="hover:text-white transition-colors">Politique de confidentialité</a>
            <a href="#" className="hover:text-white transition-colors">Conditions d'utilisation</a>
            <a href="#" className="hover:text-white transition-colors">Mentions légales</a>
          </div>
        </div>
      </footer>
    </div>
  );
}