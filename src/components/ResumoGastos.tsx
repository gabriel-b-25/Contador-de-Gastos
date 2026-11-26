import type { Transacao } from './tipos'

const formatador = new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
})

export function formatarReais(valor: number) {
    return formatador.format(valor)
}

//============================================================
type ResumoGastosProps = {
    transacoes: Transacao[]
}

export function ResumoGastos({ transacoes }: ResumoGastosProps) {

    const receitas = transacoes
        .filter((t) => t.tipo === 'receita')
        .reduce((soma, t) => soma + t.valor, 0)

    const despesas = transacoes
        .filter((t) => t.tipo === 'despesa')
        .reduce((soma, t) => soma + t.valor, 0)

    const despesasPagas = transacoes
        .filter((t) => t.tipo === 'despesa' && t.paga)
        .reduce((soma, t) => soma + t.valor, 0)

    const saldo = receitas - despesasPagas

    return (
        <section
            aria-label="Resumo financeiro"
            className="grid grid-cols-1 gap-4 md:grid-cols-3 mb-6"
        >
            <article className="rounded-xl bg-slate-50 p-4 shadow-md">
                <p className="text-sm font-bold text-gray-700">Receitas</p>
                <p className="text-2xl font-bold text-green-600 wrap-break-word">{formatarReais(receitas)}</p>
            </article>

            <article className="rounded-xl bg-slate-50 p-4 shadow-md">
                <p className="text-sm font-bold text-gray-700">Despesas</p>
                <p className="text-2xl font-bold text-red-600 wrap-break-word">{formatarReais(despesas)}</p>
            </article>

            <article
                className={`rounded-xl p-4 shadow-md ${
                    saldo === 0 ? 'bg-slate-50' : saldo < 0 ? 'bg-red-100' : 'bg-green-100'
                }`}
            >
                <p className="text-sm font-bold text-gray-700">Saldo</p>
                <p
                    className={`text-2xl font-bold wrap-break-word ${
                        saldo === 0 ? 'text-gray-700' : saldo < 0 ? 'text-red-600' : 'text-green-600'
                    }`}
                >
                    {formatarReais(saldo)}
                </p>
            </article>
        </section>
    )
}