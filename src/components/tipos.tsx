export type TipoTransacao = 'receita' | 'despesa'
export type Categoria = 'Alimentação' | 'Transporte' | 'Lazer' | 'Serviços' | 'Saúde' | 'Ganhos (receita)'

export type Transacao = {
    id: string // crypto.randomUUID()
    descricao: string
    valor: number
    tipo: TipoTransacao
    categoria: Categoria
    data: string
    paga: boolean
}

export const categorias: Categoria[] = [
    'Alimentação',
    'Transporte',
    'Lazer',
    'Serviços',
    'Saúde',
    'Ganhos (receita)'
]

export type FiltroCategoria = 'todas' | Categoria
export type FiltroTipo = 'todos' | TipoTransacao