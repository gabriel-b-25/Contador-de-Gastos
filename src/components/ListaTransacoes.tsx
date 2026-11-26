import { ItemTransacao } from './ItemTransacao'
import type { Transacao } from './tipos'

type ListaTransacoesProps = {
    transacoesFiltradas: Transacao[]
    totalTransacoes: number
    onRemover: (id: string) => void
    onAlternarPaga: (id: string) => void
}

export function ListaTransacoes({
    transacoesFiltradas, totalTransacoes,
    onRemover, onAlternarPaga,
}: ListaTransacoesProps) {

    return (
        <section
            aria-label="Transações recentes"
            className="space-y-3 rounded-xl bg-slate-100 p-4 shadow-md"
        >
            <h2 className="text-xl font-bold">Transações recentes</h2>
            {transacoesFiltradas.length === 0 ? (
                <p className="py-4 text-center text-gray-500">
                    {totalTransacoes === 0
                        ? 'Nenhuma transação cadastrada ainda.'
                        : 'Nenhuma transação encontrada com esse(s) filtro(s).'}
                </p>
            ) : (
                <ul className="space-y-2">
                    {transacoesFiltradas.map((t) => (
                        <ItemTransacao
                            key={t.id}
                            transacao={t}
                            onRemover={onRemover}
                            onAlternarPaga={onAlternarPaga}
                        />
                    ))}
                </ul>
            )}
        </section>
    )
}