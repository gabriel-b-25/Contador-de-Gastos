import { useState, type SubmitEvent } from 'react'
import { categorias } from './tipos'
import type { Categoria, TipoTransacao, Transacao } from './tipos'

type FormularioTransacoesProps = {
    onAdicionar: (transacao: Transacao) => void
}

export function FormularioTransacoes({ onAdicionar }: FormularioTransacoesProps) {
    const [descricao, setDescricao] = useState('')
    const [valor, setValor] = useState('')
    const [tipo, setTipo] = useState<TipoTransacao>('despesa')
    const [categoria, setCategoria] = useState<Categoria | ''>('')
    const [data, setData] = useState(new Date().toLocaleDateString('en-CA'))
    //aqui pt-BR dava erro de formato esperado, então usei en-CA
    const [tentouEnviar, setTentouEnviar] = useState(false)

    const descricaoInvalida = descricao.trim().length < 3
    const valorInvalido = Number(valor) <= 0
    const categoriaInvalida = (categoria === '')
    
    function enviar(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        setTentouEnviar(true)

        if (descricaoInvalida || valorInvalido || categoriaInvalida) return

        onAdicionar({
            id: crypto.randomUUID(),
            descricao: descricao.trim(),
            valor: Number(valor),
            tipo,
            categoria,
            data,
            paga: false,
        })

        setDescricao('')
        setValor('')
        setCategoria('')
        setTentouEnviar(false)
    }

    return (
        <details
            open
            className="w-full rounded-xl bg-sky-200 p-4 shadow-md"
        >
            <summary className="cursor-pointer">
                <h2 className="inline text-xl font-bold">Nova transação</h2>
            </summary>

            <form onSubmit={enviar} noValidate className="mt-4 space-y-4">

                <div className="flex flex-col gap-4">
                    <label className="flex flex-col gap-1 text-sm">
                        <span className="font-semibold">Descrição</span>
                        <input
                            type="text"
                            value={descricao}
                            onChange={(e) => setDescricao(e.target.value)}
                            placeholder="Ex.: Compra de supermercado"
                            id="descricao"
                            className={`rounded-xl border p-2 ${tentouEnviar && descricaoInvalida
                                    ? 'border-red-500 bg-red-50'
                                    : 'border-gray-300 bg-white'
                                }`}
                        />
                        {tentouEnviar && descricaoInvalida && (
                            <p className="text-xs text-red-600">Digite pelo menos 3 letras</p>
                        )}
                    </label>

                    <label className="flex flex-col gap-1 text-sm">
                        <span className="font-semibold">Valor (R$)</span>
                        <input
                            type="number"
                            min="0"
                            step="0.01"
                            value={valor}
                            placeholder="Ex.: 125,90"
                            onChange={(e) => setValor(e.target.value)}
                            id="valor"
                            className={`rounded-xl border p-2 ${tentouEnviar && valorInvalido
                                    ? 'border-red-500 bg-red-50'
                                    : 'border-gray-300 bg-white'
                                }`}
                        />
                        {tentouEnviar && valorInvalido && (
                            <p className="text-xs text-red-600">O valor deve ser maior que zero</p>
                        )}
                    </label>

                    <label className="flex flex-col gap-1 text-sm">
                        <span className="font-semibold">Data</span>
                        <input
                            type="date"
                            value={data}
                            onChange={(e) => setData(e.target.value)}
                            id="data"
                            className="rounded-xl bg-white border border-gray-300 p-2"
                        />
                    </label>

                    <fieldset className="flex flex-wrap gap-4 text-sm">
                        <legend className="mb-1 font-semibold">Tipo</legend>
                        <label className="flex items-center gap-1">
                            <input
                                type="radio"
                                name="tipo"
                                checked={tipo === 'receita'}
                                onChange={() => setTipo('receita')}
                            />
                            Receita
                        </label>

                        <label className="flex items-center gap-1">
                            <input
                                type="radio"
                                name="tipo"
                                checked={tipo === 'despesa'}
                                onChange={() => setTipo('despesa')}
                            />
                            Despesa
                        </label>
                    </fieldset>

                    <label className="flex flex-col gap-1 text-sm">
                        <span className="font-semibold">Categoria</span>
                        <select
                            value={categoria}
                            onChange={(e) => setCategoria(e.target.value as Categoria | '')}
                            id="categoria"
                            className={`rounded-xl border p-2 ${tentouEnviar && categoriaInvalida
                            ? 'border-red-500 bg-red-50'
                            : 'border-gray-300 bg-white'
                            }`}              
                        >
                            <option disabled value="">Selecione</option>
                            {categorias.map((cat) => (
                                <option key={cat} value={cat}>
                                    {cat}
                                </option>
                            ))}
                        </select>
                        {tentouEnviar && categoriaInvalida && (
                            <p className="text-xs text-red-600">Escolha uma categoria</p>
                        )}
                    </label>

                    <button
                        type="submit"
                        className="rounded-xl bg-cyan-600 p-2 font-bold text-white mx-auto w-[60%]
                        transition duration-300 hover:translate-y-0.5"
                    >
                        Adicionar
                    </button>
                </div>
            </form>
        </details>
    )
}
