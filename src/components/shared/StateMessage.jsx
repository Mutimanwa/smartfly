import { AlertCircle, Loader2 } from 'lucide-react'

export function LoadingState({ label = 'Chargement...' }) {
  return (
    <div className="flex items-center gap-3 p-8 text-slate-400 font-bold text-sm">
      <Loader2 className="w-5 h-5 animate-spin text-brand" />
      {label}
    </div>
  )
}

export function ErrorState({ message, onRetry }) {
  return (
    <div className="m-2 flex flex-col sm:flex-row items-start sm:items-center gap-3 bg-rose-50 border border-rose-100 text-rose-700 rounded-2xl p-4">
      <AlertCircle className="w-5 h-5 text-rose-500 shrink-0" />
      <span className="text-sm font-semibold flex-1">{message}</span>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="text-xs font-bold underline underline-offset-2 hover:text-rose-900 cursor-pointer"
        >
          Réessayer
        </button>
      )}
    </div>
  )
}

export default { LoadingState, ErrorState }
