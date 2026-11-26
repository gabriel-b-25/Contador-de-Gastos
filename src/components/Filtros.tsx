import { categorias } from './tipos'
import type { FiltroCategoria, FiltroTipo } from './tipos'

type FiltrosProps = {
    filtroCategoria: FiltroCategoria
    filtroTipo: FiltroTipo
    onMudarCategoria: (novo: FiltroCategoria) => void
    onMudarTipo: (novo: FiltroTipo) => void
}

const opcoesFiltroCategoria: FiltroCategoria[] = ['todas', ...categorias]
const opcoesTipo: FiltroTipo[] = ['todos', 'receita', 'despesa']

export function Filtros({ filtroCategoria, filtroTipo,
    onMudarCategoria, onMudarTipo, }: FiltrosProps) {

    return (
        <section
            aria-label="Filtros"
            className="space-y-4 rounded-xl bg-slate-100 p-4 shadow-md"
        >
            <div className="space-y-2">
                <h3 className="text-sm font-semibold">Categoria</h3>
                <div className="flex flex-wrap gap-2">
                    {opcoesFiltroCategoria.map((c) => (
                        <button
                            key={c}
                            type="button"
                            onClick={() => onMudarCategoria(c)}
                            aria-pressed={filtroCategoria === c}
                            className={`rounded-full px-3 py-1 text-sm capitalize transition duration-200 ${
                                filtroCategoria === c
                                    ? 'bg-cyan-600 text-white'
                                    : 'bg-slate-100 text-gray-700 hover:bg-slate-200'
                                }`}
                        >
                            {c}
                        </button>
                    ))}
                </div>
            </div>

            <div className="space-y-2">
                <h3 className="text-sm font-semibold">Tipo</h3>
                <div className="flex flex-wrap gap-2">
                    {opcoesTipo.map((t) => (
                        <button
                            key={t}
                            type="button"
                            onClick={() => onMudarTipo(t)}
                            aria-pressed={filtroTipo === t}
                            className={`rounded-full px-3 py-1 text-sm capitalize transition duration-200 ${
                                filtroTipo === t
                                ? 'bg-cyan-600 text-white'
                                : 'bg-slate-100 text-gray-700 hover:bg-slate-200'
                                }`}
                        >
                            {t}
                        </button>
                    ))}
                </div>
            </div>
        </section>
    )
}