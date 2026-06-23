import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../services/api.js';

export default function AjouterSejour() {
  const navigate = useNavigate();
  const [starRating, setStarRating] = useState(4);
  const [formData, setFormData] = useState({
    title: '',
    location: '',
    description: '',
    price: '',
    available: true,
    category: 'luxe'
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  /**
   * Met à jour les champs du formulaire
   */
  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [id || e.target.name]: type === 'checkbox' ? checked : value
    }));
  };

  /**
   * Envoie les données au backend
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      await api.post('/sejours', {
        ...formData,
        rating: starRating.toString(),
        price: parseFloat(formData.price)
      });
      // Retour à la liste après succès
      navigate('/admin/sejours');
    } catch (err) {
      setError(err?.message || "Erreur lors de l'ajout du séjour");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 animate-fade-in p-6">

      {/* 1. EN-TÊTE ET ACTIONS PRINCIPALES */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-black text-slate-900 tracking-tight">Nouvel Établissement Hôtelier</h1>
          <p className="text-xs font-semibold text-slate-500 mt-1">
            Remplissez les informations ci-dessous pour référencer une nouvelle destination.
          </p>
        </div>
        <div className="flex gap-3 w-full sm:w-auto">
          <button
            type="button"
            onClick={() => navigate('/admin/sejours')}
            className="flex-1 sm:flex-none px-5 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold text-xs rounded-xl hover:bg-slate-50 transition-colors shadow-xs"
          >
            Annuler
          </button>
          <button
            type="submit"
            form="add-sejour-form"
            disabled={loading}
            className="flex-1 sm:flex-none px-5 py-2.5 bg-indigo-600 text-white font-bold text-xs rounded-xl hover:bg-indigo-700 transition-colors shadow-xs disabled:opacity-50"
          >
            {loading ? 'Ajout en cours...' : "Ajouter l'établissement"}
          </button>
        </div>
      </div>

      {error && <div className="p-4 bg-rose-50 text-rose-600 rounded-xl text-sm font-bold">{error}</div>}

      {/* FORMULAIRE PRINCIPAL */}
      <form id="add-sejour-form" onSubmit={handleSubmit} className="space-y-6">

        {/* BLOC INFOS GÉNÉRALES & IMAGE PRINCIPALE */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

          {/* Card: Informations Générales */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl shadow-xs p-6 space-y-5">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider">Informations Générales</h2>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">Nom de l'hôtel</label>
              <input type="text" placeholder="Ex: Grand Palais Impérial" className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-1">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">Catégorie</label>
                <div className="relative">
                  <select className="w-full border border-slate-200 rounded-xl py-3 pl-4 pr-10 text-sm font-semibold text-slate-900 appearance-none bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all cursor-pointer">
                    <option value="luxe">Luxe</option>
                    <option value="business">Business</option>
                    <option value="resort">Resort</option>
                    <option value="standard">Standard</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-400">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">Note (Étoiles)</label>
                <div className="flex items-center h-[46px] gap-1 bg-slate-50/50 px-4 border border-transparent rounded-xl">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setStarRating(star)}
                      className="text-xl transition-transform active:scale-90"
                    >
                      <span className={star <= starRating ? "text-rose-500" : "text-slate-250"}>
                        {star <= starRating ? "★" : "☆"}
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Card: Image Principale */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-xs p-6 flex flex-col justify-between">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"></path></svg>
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider">Image Principale</h2>
            </div>

            {/* Zone de Drag and Drop */}
            <div className="mt-4 flex-1 border-2 border-dashed border-slate-200 rounded-xl bg-slate-50/50 hover:bg-slate-50 hover:border-indigo-400 transition-all flex flex-col items-center justify-center p-6 text-center group cursor-pointer relative overflow-hidden min-h-[150px]">
              {/* Image en filigrane pour reproduire le rendu de ta maquette */}
              <div className="absolute inset-0 opacity-10 bg-cover bg-center mix-blend-overlay pointer-events-none" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?auto=format&fit=crop&w=400&q=80')" }}></div>

              <div className="relative z-10 space-y-2">
                <div className="w-10 h-10 rounded-full bg-white shadow-xs mx-auto flex items-center justify-center text-indigo-600 group-hover:scale-110 transition-transform">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"></path></svg>
                </div>
                <p className="text-xs font-bold text-slate-700 leading-tight">
                  Cliquez ou glissez une<br />image ici <span className="text-slate-400 font-semibold">(JPG, PNG - Max 5Mo)</span>
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* BLOC LOCALISATION & DÉTAILS DE L'OFFRE */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Card: Localisation */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-xs p-6 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider">Localisation</h2>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700">Adresse complète</label>
              <input
                type="text"
                id="location"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Ex: 12 Rue de la Paix"
                className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">Ville</label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  onChange={(e) => {
                    const city = e.target.value;
                    setFormData(prev => ({ ...prev, location: `${city}, ${prev.location.split(', ')[1] || ''}` }));
                  }}
                  placeholder="Paris"
                  className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">Pays</label>
                <input
                  type="text"
                  id="country"
                  name="country"
                  onChange={(e) => {
                    const country = e.target.value;
                    setFormData(prev => ({ ...prev, location: `${prev.location.split(', ')[0] || ''}, ${country}` }));
                  }}
                  placeholder="France"
                  className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                />
              </div>
            </div>
          </div>

          {/* Card: Détails de l'Offre */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-xs p-6 space-y-4">
            <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
              <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 14l2-2 4 4m0-7l-2 2-4-4M15 13V9m-3 4V7m-3 7v-3M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"></path></svg>
              <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider">Détails de l'offre</h2>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">Prix par nuit</label>
                <div className="relative">
                  <input
                    type="number"
                    id="price"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="0.00"
                    className="w-full border border-slate-200 rounded-xl py-3 pl-4 pr-10 text-sm font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all"
                    required
                  />
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-sm font-bold text-slate-500">
                    €
                  </div>
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700">Chambres disponibles</label>
                <input type="number" placeholder="25" className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all" />
              </div>
            </div>

            {/* Checkboxes: Services inclus */}
            <div className="space-y-2 pt-1">
              <label className="text-xs font-bold text-slate-700 block">Services inclus</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {['Spa', 'Piscine', 'WiFi', 'Restaurant', 'Salle de sport'].map((service, idx) => (
                  <label key={idx} className="flex items-center gap-3 cursor-pointer select-none py-1.5">
                    <input type="checkbox" className="w-4 h-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500/30 accent-indigo-600" />
                    <span className="text-xs font-semibold text-slate-600">{service}</span>
                  </label>
                ))}
              </div>
            </div>
          </div>

        </div>

        {/* BLOC DESCRIPTION DÉTAILLÉE */}
        <div className="bg-white border border-slate-200 rounded-2xl shadow-xs p-6 space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-100">
            <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
            <h2 className="text-sm font-black text-slate-900 uppercase tracking-wider">Description détaillée</h2>
          </div>

          <div className="space-y-2">
            <textarea
              id="description"
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="5"
              placeholder="Décrivez l'expérience unique de cet établissement..."
              className="w-full border border-slate-200 rounded-xl py-3 px-4 text-sm font-semibold text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 transition-all resize-none"
              required
            ></textarea>

            <div className="flex justify-between items-center text-[11px] font-bold text-slate-400 pt-1">
              <span>Conseillé : au moins 200 mots.</span>
              <span className="font-mono text-slate-500">0 / 2000</span>
            </div>
          </div>
        </div>

      </form>
    </div>
  );
}