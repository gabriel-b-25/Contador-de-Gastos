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

## Prints da Aplicação

Os prints mostram ao design e as funcionalidades da aplicação.

<img width="875" height="557" alt="Controle-de-Gastos_1" src="https://github.com/user-attachments/assets/5e1b82a7-2b4f-438e-bd15-063602ae98eb" />

<img width="876" height="524" alt="Controle-de-Gastos_2" src="https://github.com/user-attachments/assets/7d6eb7ca-8dd7-42d2-9889-d51bc0c89d3a" />

<img width="865" height="387" alt="Controle-de-Gastos_3" src="https://github.com/user-attachments/assets/e878b51a-342f-4d72-9d70-6e5603aa9b5a" />

