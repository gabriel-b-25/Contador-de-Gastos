import { formatarReais } from './ResumoGastos'
import type { Transacao } from './tipos'

type ItemTransacaoProps = {
    transacao: Transacao
    onRemover: (id: string) => void
    onAlternarPaga: (id: string) => void
}

function formatarData(data: string) {
    const [ano, mes, dia] = data.split('-')
    return `${dia}/${mes}/${ano}`
}

export function ItemTransacao({
    transacao,
    onRemover, onAlternarPaga,
}: ItemTransacaoProps) {

    const ehReceita = (transacao.tipo === 'receita')

    function excluir() {
        const confirmacao = window.confirm(`Excluir "${transacao.descricao}"? Isso não pode ser desfeito.`)
        if (confirmacao) onRemover(transacao.id)
    }

    return (
        <li className="flex flex-wrap items-center gap-3 overflow-hidden rounded-lg bg-slate-50 p-3 shadow-sm">
            <div className="min-w-0 flex-1">
                <p className="wrap-break-word font-semibold text-gray-800">{transacao.descricao}</p>
                <p className="text-xs text-gray-500">
                    {transacao.categoria} | {formatarData(transacao.data)}
                </p>
            </div>

            <div className={`w-full shrink-0 items-center gap-2 sm:w-30 ${
                ehReceita ? 'hidden sm:flex' : 'flex'}`}>
                {!ehReceita && (
                    <>
                        <button
                            type="button"
                            role="switch"
                            aria-checked={transacao.paga}
                            aria-label={`Marcar ${transacao.descricao} como paga`}
                            onClick={() => onAlternarPaga(transacao.id)}
                            className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full transition duration-200 ${
                                transacao.paga ? 'bg-green-600' : 'bg-gray-300'
                                }`}
                        >
                            <span
                                className={`inline-block h-5 w-5 rounded-full bg-white shadow transition duration-200 ${
                                    transacao.paga ? 'translate-x-5' : 'translate-x-0.5'
                                    }`}
                            />
                        </button>
                        <span className="block w-17 pl-1 text-xs font-semibold text-gray-600">
                            {transacao.paga ? 'Paga' : 'Pendente'}
                        </span>
                    </>
                )}
            </div>

            <p className={`w-24 text-right font-bold sm:w-28 ${ehReceita ? 'text-green-600' : 'text-red-600'}`}>
                {ehReceita ? '+' : '-'} {formatarReais(transacao.valor)}
            </p>

            <button
                type="button"
                onClick={excluir}
                aria-label={`Excluir ${transacao.descricao}`}
                className="rounded px-2 py-1 text-sm text-red-600 transition duration-200 hover:bg-red-50"
            >
                Excluir
            </button>
        </li>
    )
}