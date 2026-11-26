# Controle de Gastos

## Sobre o projeto: 

Aplicação web para registrar receitas e despesas, filtrar os lançamentos e acompanhar o saldo. Projeto da disciplina Tecnologias de Interface para Aplicações Web, do curso de Análise e Desenvolvimento de Sistemas (IFTM).

## Funcionalidades

- Cadastro de transações (descrição, valor, tipo, categoria e data) com validação e mensagens de erro
- Resumo no topo: receitas em verde, despesas em vermelho e saldo (vermelho se negativo)
- O saldo desconta apenas as despesas marcadas como *pagas*
- Filtros por categoria e por tipo, com mensagem quando a lista fica vazia
- Lista de transações com botão switch para marcar despesa como paga ou pendente e botão de excluir (com confirmação)
- Formulário recolhível usando as tags `<details>` e `<summary>`
- Layout responsivo

## Tecnologias utilizadas
- React 19
- TypeScript 6
- Vite 8
- Tailwind CSS v4


## Para rodar o projeto:
Pré-requisito: ter o [Node.js](https://nodejs.org/) instalado.

Digite no terminal:

1. Instale as dependências: `npm install`
2. Inicie o servidor de desenvolvimento: `npm run dev` 
   Acesse o link gerado no terminal.


```
