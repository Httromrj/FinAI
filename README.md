# FinAI — Educador Financeiro Inteligente

Aplicação web de planejamento financeiro pessoal desenvolvida como entrega do desafio da **Digital Innovation One (DIO)** sobre construção de um Educador Financeiro com React, TypeScript e IA Generativa.

> **Importante:** este projeto é uma versão educacional personalizada a partir do projeto-base disponibilizado pela DIO. A implementação original e os materiais de referência pertencem aos seus respectivos autores. As alterações descritas neste README representam a minha evolução sobre a base proposta no desafio.

## 🔗 Créditos e referências

- **Desafio/curso:** Digital Innovation One (DIO)
- **Repositório original:** https://github.com/digitalinnovationone/planejai
- **Organização:** Digital Innovation One — https://github.com/digitalinnovationone
- **Projeto desta entrega:** FinAI
- **Principal melhoria implementada:** histórico de simulações persistido no `localStorage`.

O código-base, a proposta visual e a estrutura inicial seguem o projeto educacional da DIO. Esta entrega não pretende apresentar o projeto original como autoria integral própria; as modificações e decisões específicas desta versão estão identificadas neste documento.

## 🎯 Sobre o projeto

O FinAI permite que a pessoa usuária informe:

- renda mensal;
- gastos fixos;
- dívidas e parcelas;
- objetivo financeiro;
- valor da meta;
- prazo desejado.

A aplicação calcula o saldo mensal e envia os dados para a API do Google Gemini, que gera um diagnóstico com recomendações personalizadas, ideias de renda extra, possibilidades de investimento e uma mensagem final.

## ✨ Minha melhoria: histórico de simulações

A melhoria escolhida foi a criação de uma página de histórico.

Depois de realizar várias simulações, a pessoa usuária pode:

- consultar simulações anteriores;
- visualizar data e hora da simulação;
- conferir meta, prazo e saldo mensal;
- abrir novamente os detalhes de uma simulação;
- excluir registros antigos;
- manter os dados salvos no navegador por meio do `localStorage`.

Essa melhoria foi escolhida por ser útil para o fluxo real da aplicação e por permitir praticar rotas, persistência, estado, componentes reutilizáveis e manipulação de dados em TypeScript.

## 🛠️ Tecnologias

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Lucide React
- Google Gemini API
- localStorage

## 📁 Estrutura da melhoria

Os principais arquivos relacionados ao histórico são:

```text
src/
├── hooks/
│   └── useSimulationStorage.tsx
├── pages/
│   └── HistoryPage.tsx
└── router.tsx
```

O hook `useSimulationStorage` concentra as operações de persistência, enquanto `HistoryPage` apresenta os registros e permite visualizar ou excluir uma simulação.

## 🚀 Como executar

### Pré-requisitos

- Node.js instalado;
- uma chave da API do Google Gemini para executar a análise com IA.

### Instalação

```bash
npm install
```

### Configuração da API

Crie `.env.local` na raiz do projeto:

```env
VITE_GEMINI_API_KEY=sua_chave_do_google_gemini
```

**Nunca publique sua chave real no GitHub.** O arquivo `.env.local` deve permanecer fora do controle de versão.

### Executar

```bash
npm run dev
```

Acesse a URL informada pelo Vite, normalmente:

```text
http://localhost:5173
```

### Verificação de produção

```bash
npm run build
```

Para visualizar a build:

```bash
npm run preview
```

## 🧪 Como testar

1. Abra a aplicação.
2. Preencha todas as etapas da simulação.
3. Gere o diagnóstico.
4. Confira o resultado apresentado pela IA.
5. Volte para **Nova simulação** e faça outra simulação.
6. Acesse **Histórico**.
7. Confirme se as duas simulações aparecem.
8. Abra uma delas em **Ver detalhes**.
9. Exclua uma simulação e confirme a remoção.

Para testar o tratamento de erro da IA, execute a aplicação sem configurar `VITE_GEMINI_API_KEY` ou utilizando uma configuração inválida. A aplicação deve apresentar uma mensagem de erro e disponibilizar a opção de tentar novamente.

## 📚 O que aprendi

Durante o desafio, pratiquei:

- construção de interfaces com React e TypeScript;
- componentes reutilizáveis;
- React Router;
- formulário em múltiplas etapas;
- persistência com `localStorage`;
- gerenciamento de estado;
- integração de Front-End com uma API de IA generativa;
- criação de prompts estruturados;
- tratamento de carregamento, erros e chamadas duplicadas;
- evolução de um projeto-base com uma funcionalidade própria.

## ⚠️ Observação sobre IA e finanças

Os insights são gerados por inteligência artificial e têm finalidade **educacional e de planejamento pessoal**. Eles não substituem orientação de um profissional financeiro.

A integração atual utiliza a chave Gemini no Front-End porque esse é o modelo de integração proposto no desafio educacional. Para uma aplicação de produção, a chamada à API deveria ser protegida por um Back-End ou outro mecanismo adequado, evitando expor credenciais no navegador.

## 🙏 Agradecimentos

Agradeço à **Digital Innovation One (DIO)** pelo desafio, pelos materiais de estudo e pelo projeto-base que serviram como ponto de partida para esta prática.

Projeto original: https://github.com/digitalinnovationone/planejai
