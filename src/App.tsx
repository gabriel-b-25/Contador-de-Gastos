
import { FormularioTransacoes } from './components/FormularioTransacoes'
import { Rodape } from './components/Rodape'
import { useState } from 'react'
import type { Transacao, FiltroCategoria, FiltroTipo } from './components/tipos'
import { ResumoGastos } from './components/ResumoGastos'
import { Filtros } from './components/Filtros'
import { ListaTransacoes } from './components/ListaTransacoes'

const curso = 'Análise e Desenvolvimento de Sistemas'

function App() {
  const [transacoes, setTransacoes] = useState<Transacao[]>([])

  const [filtroCategoria, setFiltroCategoria] = useState<FiltroCategoria>('todas')
  const [filtroTipo, setFiltroTipo] = useState<FiltroTipo>('todos')

  const adicionarTransacao = (t: Transacao) =>
    setTransacoes((listaTs) => [t, ...listaTs])

  const transacoesFiltradas = transacoes.filter((t) =>
    (filtroCategoria === 'todas' || t.categoria === filtroCategoria) &&
    (filtroTipo === 'todos' || t.tipo === filtroTipo),
  )

  const removerTransacao = (id: string) =>
    setTransacoes((listaTs) => listaTs.filter((t) => t.id !== id))

  const alternarPaga = (id: string) =>
    setTransacoes((listaTs) =>
      listaTs.map((t) => (t.id === id ? { ...t, paga: !t.paga } : t)),
    )
    
  return (
    <>      
      <main className="mx-auto max-w-6xl space-y-4 p-3">
        <header className="bg-sky-300 p-4 rounded-xl">
          <h1 className="text-2xl font-bold text-center">CONTROLE DE GASTOS</h1>
        </header>
        <ResumoGastos transacoes={transacoes} />
        
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3 md:items-start">
          <FormularioTransacoes onAdicionar={adicionarTransacao} />
          <div className="space-y-4 md:col-span-2">
            <Filtros
              filtroCategoria={filtroCategoria}
              filtroTipo={filtroTipo}
              onMudarCategoria={setFiltroCategoria}
              onMudarTipo={setFiltroTipo}
            />

            <ListaTransacoes
              transacoesFiltradas={transacoesFiltradas}
              totalTransacoes={transacoes.length}
              onRemover={removerTransacao}
              onAlternarPaga={alternarPaga}
            />
          </div>
        </div>
      </main>

      <Rodape
        nome='Gabriel Borges Bizinotto'
        instituicao='IFTM'
        curso={curso}
        disciplina='Tecnologias de Interface para Aplicações Web'
        ano={2026}
      />
    </>
  )
}

export default App
