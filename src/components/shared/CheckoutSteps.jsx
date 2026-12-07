import { Check } from 'lucide-react'

const STEPS = ['Informations', 'Paiement', 'Confirmation']

/**
 * Indicateur de progression du tunnel de réservation (maquettes : cercle coché
 * pour les étapes faites, numéro pour l'étape courante, trait de liaison).
 *
 * @param {number} current  1 = Informations, 2 = Paiement, 3 = Confirmation
 */
export default function CheckoutSteps({ current = 1 }) {
  return (
    <div className="bg-white border border-slate-200/70 rounded-2xl shadow-sm px-6 py-6">
      <ol className="flex items-center justify-center gap-3 sm:gap-6">
        {STEPS.map((label, index) => {
          const step = index + 1
          const done = step < current
          const active = step === current

          return (
            <li key={label} className="flex items-center gap-3 sm:gap-6">
              <div className="flex flex-col items-center gap-2 min-w-[92px]">
                <span
                  aria-hidden="true"
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-black transition-colors ${
                    done
                      ? 'bg-brand text-white'
                      : active
                        ? 'bg-brand text-white ring-4 ring-brand/15'
                        : 'bg-slate-100 text-slate-400'
                  }`}
                >
                  {done ? <Check className="w-4 h-4" /> : step}
                </span>
                <span
                  className={`text-[11px] font-bold tracking-wide ${
                    active ? 'text-brand' : done ? 'text-slate-600' : 'text-slate-400'
                  }`}
                >
                  {label}
                </span>
              </div>

              {step < STEPS.length && (
                <span
                  aria-hidden="true"
                  className={`hidden sm:block h-px w-16 lg:w-28 transition-colors ${
                    done ? 'bg-brand/60' : 'bg-slate-200'
                  }`}
                />
              )}
            </li>
          )
        })}
      </ol>

      <p className="sr-only" aria-live="polite">
        Étape {current} sur {STEPS.length} : {STEPS[current - 1]}
      </p>
    </div>
  )
}
