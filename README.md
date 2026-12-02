# Biblioteca Digital 📚

Outros capítulos estão à sua espera!

## Sobre o projeto

A Biblioteca Digital é uma aplicação desenvolvida para
facilitar a consulta, o empréstimo e a devolução de livros.

O sistema possui um catálogo com 10 livros, filtros por
gênero, consulta de disponibilidade, formulário de reserva
e um painel de atividades recentes.

A interface foi desenvolvida na cor azul-bebê, com um
visual responsivo e opções de tema claro e escuro.

## Tecnologias utilizadas

- React
- JavaScript
- Vite
- Tailwind CSS
- shadcn/ui
- Git e GitHub

## Funcionalidades

- Catálogo com 10 livros.
- Filtro de livros por gênero.
- Layout responsivo.
- Tema claro e escuro.
- Empréstimo e devolução de livros.
- Contador de empréstimos.
- Validação de e-mail.
- Simulação de reserva.
- Consulta assíncrona de disponibilidade.
- Painel com as cinco últimas atividades.

## Como executar o projeto

Instale as dependências:

```bash
npm install
```

Execute a aplicação:

```bash
npm run dev
```

## Conceitos utilizados

### useState

Utilizado para controlar os filtros, o tema, os empréstimos,
os campos do formulário e os estados de carregamento.

### Lifting State Up

Os estados compartilhados ficam no App.jsx e são enviados
aos componentes por meio de props.

### Observer

O arquivo eventBus.js utiliza as funções subscribe e emit
para permitir a comunicação entre os componentes.

O painel de atividades recebe os eventos e apresenta
as cinco ações mais recentes.

### useEffect

Utilizado para realizar a inscrição no painel de atividades
e remover a inscrição quando o componente é desmontado.

### Event Loop

Na consulta de disponibilidade, utilizamos Promise
e setTimeout para simular uma operação assíncrona.

A ordem apresentada no console é:

1. sincrono
2. microtask
3. macrotask

O código síncrono é executado primeiro na Call Stack.
Depois, são executadas as microtasks da Promise.
Por último, é executada a macrotask do setTimeout.

## Capturas de tela

### Tema claro

![Tema claro](./screenshots/tema-claro.png)

### Tema escuro

![Tema escuro](./screenshots/tema-escuro.png)

### Versão mobile

![Versão mobile](./screenshots/mobile.png)

## Desenvolvedora

Nicolly Cruz

Projeto acadêmico desenvolvido para a disciplina de
Programação e Tecnologias para Aplicações Cliente 2.

2026