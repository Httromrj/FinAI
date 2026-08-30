export interface PresentationChapter {
  id: number
  title: string
  subtitle: string
  durationSec: number
  badge: string
  tag: string
  script: string
  subtitles: {
    startSec: number
    text: string
  }[]
  highlights: string[]
  keyMetrics?: { label: string; value: string; trend?: string }[]
}

export const PRESENTATION_CHAPTERS: PresentationChapter[] = [
  {
    id: 1,
    title: 'Boas-vindas ao FinAI',
    subtitle:
      'A revolução do seu planejamento financeiro com Inteligência Artificial',
    durationSec: 16,
    badge: 'Apresentação Oficial',
    tag: '01 / Abertura',
    script:
      'Olá! Seja muito bem-vindo ao FinAI. Eu sou o seu apresentador e hoje vou te guiar em uma rápida demonstração de como nossa plataforma usa Inteligência Artificial avançada para transformar seus objetivos financeiros em planos reais, descomplicados e sem planilhas chatas.',
    subtitles: [
      { startSec: 0, text: 'Olá! Seja muito bem-vindo ao FinAI.' },
      {
        startSec: 4,
        text: 'Eu sou o seu apresentador e hoje vou te guiar nesta demonstração.',
      },
      {
        startSec: 8,
        text: 'Veja como usamos Inteligência Artificial avançada',
      },
      {
        startSec: 12,
        text: 'para transformar suas metas em planos reais e sem complicação.',
      },
    ],
    highlights: [
      'Planejamento financeiro sem termos técnicos difíceis',
      'Diagnóstico instantâneo alimentado por IA (Google Gemini)',
      '100% gratuito, seguro e direto no seu navegador',
    ],
    keyMetrics: [
      {
        label: 'Tempo médio de simulação',
        value: '< 2 min',
        trend: 'Rápido e prático',
      },
      {
        label: 'Precisão diagnóstica',
        value: '100% Real',
        trend: 'Baseado no seu mês',
      },
      { label: 'Custo de uso', value: 'R$ 0,00', trend: 'Totalmente gratuito' },
    ],
  },
  {
    id: 2,
    title: 'O Problema do Planejamento Comum',
    subtitle:
      'Por que a maioria das pessoas desiste de juntar dinheiro e organizar metas?',
    durationSec: 18,
    badge: 'O Cenário Atual',
    tag: '02 / Desafio',
    script:
      'Mais de 70% das pessoas não sabem exatamente quanto sobra no final do mês ou quanto tempo levaria para realizar um sonho. Planilhas tradicionais são complexas e consultorias financeiras são caras. O FinAI foi criado exatamente para resolver essa dor com simplicidade e precisão.',
    subtitles: [
      {
        startSec: 0,
        text: 'Mais de 70% das pessoas têm dificuldade em organizar finanças.',
      },
      {
        startSec: 5,
        text: 'Planilhas manuais são cansativas e fórmulas são complicadas.',
      },
      {
        startSec: 10,
        text: 'Consultorias cobram caro e não entendem sua rotina.',
      },
      {
        startSec: 14,
        text: 'O FinAI nasceu para trazer clareza imediata para todos.',
      },
    ],
    highlights: [
      'Fim das fórmulas complexas e tabelas infinitas',
      'Visão clara do fluxo: Renda vs Despesas Fixas vs Sobra Real',
      'Feedback honesto e direto sobre a viabilidade da sua meta',
    ],
    keyMetrics: [
      {
        label: 'Pessoas sem controle claro',
        value: '72%',
        trend: 'Desafio nacional',
      },
      { label: 'Abandono de planilhas', value: '85%', trend: 'No 1º mês' },
      {
        label: 'Aderência com FinAI',
        value: '94%',
        trend: 'Passo a passo fluido',
      },
    ],
  },
  {
    id: 3,
    title: 'Como Funciona a Jornada FinAI',
    subtitle: 'Uma pergunta por vez, com foco total no que realmente importa',
    durationSec: 17,
    badge: 'Experiência Fluida',
    tag: '03 / Funcionamento',
    script:
      'A experiência é estruturada em um questionário intuitivo. Primeiro, você informa sua renda líquida mensal. Depois, suas despesas essenciais. Em seguida, define seu objetivo, quanto custa essa meta e em quantos meses deseja conquistá-la.',
    subtitles: [
      {
        startSec: 0,
        text: 'A jornada é estruturada em um questionário muito intuitivo.',
      },
      { startSec: 4, text: 'Passo 1: Você informa sua renda mensal.' },
      { startSec: 8, text: 'Passo 2: Suas despesas fixas e custo de vida.' },
      { startSec: 12, text: 'Passo 3: Sua meta de economia e prazo desejado.' },
    ],
    highlights: [
      'Interface limpa, sem poluição visual ou distrações',
      'Formatação automática de moeda (R$) e prazos',
      'Validação inteligente em cada etapa do formulário',
    ],
    keyMetrics: [
      {
        label: 'Passos da simulação',
        value: '5 passos',
        trend: 'Renda a Meta',
      },
      {
        label: 'Sem necessidade de cadastro',
        value: 'Direto',
        trend: 'Uso imediato',
      },
      { label: 'Responsivo', value: '100%', trend: 'Celular e PC' },
    ],
  },
  {
    id: 4,
    title: 'O Cérebro do FinAI: Gemini 3.7 AI',
    subtitle: 'Diagnóstico financeiro profundo, realista e acionável',
    durationSec: 20,
    badge: 'Inteligência Artificial',
    tag: '04 / Motor de IA',
    script:
      'Ao concluir, nosso backend integrado ao Google Gemini analisa seu perfil. Ele avalia se sua meta é viável no prazo estipulado, fornece um diagnóstico sincero, lista cortes inteligentes que não sacrificam sua qualidade de vida, sugere opções de renda extra e indica as melhores categorias de investimento.',
    subtitles: [
      {
        startSec: 0,
        text: 'Ao concluir, o Google Gemini analisa seus números instantaneamente.',
      },
      {
        startSec: 5,
        text: 'Classificação clara: Viável, Precisa de Ajustes ou Desafiador.',
      },
      {
        startSec: 10,
        text: 'Sugestões práticas de corte inteligente e renda extra.',
      },
      {
        startSec: 15,
        text: 'Recomendações de investimentos adequados para o seu prazo.',
      },
    ],
    highlights: [
      'Status de viabilidade: Viável, Ajuste Necessário ou Inviável',
      'Dicas personalizadas que respeitam sua margem orçamentária',
      'Estratégias de renda extra e perfil de investimento sugerido',
    ],
    keyMetrics: [
      { label: 'Modelo de IA', value: 'Gemini 3.7', trend: 'Última geração' },
      {
        label: 'Pilares de análise',
        value: '4 eixos',
        trend: 'Cortes, Renda, Inv, Meta',
      },
      { label: 'Tempo de resposta', value: '~1.8s', trend: 'Instantâneo' },
    ],
  },
  {
    id: 5,
    title: 'Histórico & Acompanhamento Contínuo',
    subtitle: 'Monitore suas simulações e compare diferentes cenários',
    durationSec: 16,
    badge: 'Privacidade & Histórico',
    tag: '05 / Gestão',
    script:
      'Todas as suas simulações ficam armazenadas localmente no seu dispositivo. Você pode simular cenários otimistas, moderados ou conservadores, comparar resultados anteriores e acompanhar a evolução do seu planejamento financeiro sempre que quiser.',
    subtitles: [
      {
        startSec: 0,
        text: 'Suas simulações ficam salvas no seu navegador com total segurança.',
      },
      {
        startSec: 5,
        text: 'Compare cenários: comprar um carro, viagem ou reserva de emergência.',
      },
      {
        startSec: 10,
        text: 'Acesse o histórico a qualquer momento sem login obrigatório.',
      },
      {
        startSec: 14,
        text: 'Controle completo dos seus dados na palma da sua mão.',
      },
    ],
    highlights: [
      'Armazenamento local persistente sem expor seus dados',
      'Comparação direta de diferentes prazos e valores de aporte',
      'Acesso fácil pelo botão Histórico no topo da aplicação',
    ],
    keyMetrics: [
      {
        label: 'Privacidade',
        value: '100% Local',
        trend: 'Seus dados são seus',
      },
      {
        label: 'Cenários ilimitados',
        value: 'Ilimitado',
        trend: 'Simule à vontade',
      },
      { label: 'Retenção', value: 'Permanente', trend: 'No seu browser' },
    ],
  },
  {
    id: 6,
    title: 'Pronto para Começar seu Plano?',
    subtitle:
      'Faça sua simulação agora e dê o primeiro passo rumo à sua liberdade',
    durationSec: 15,
    badge: 'Chamada para Ação',
    tag: '06 / Conclusão',
    script:
      'O melhor momento para organizar seu futuro financeiro é agora. Clique no botão abaixo para iniciar sua primeira simulação no FinAI e deixe nossa IA traçar a rota mais rápida para a realização dos seus sonhos. Muito obrigado por assistir!',
    subtitles: [
      {
        startSec: 0,
        text: 'O melhor momento para organizar suas finanças é agora.',
      },
      {
        startSec: 4,
        text: 'Inicie sua primeira simulação gratuita em menos de dois minutos.',
      },
      {
        startSec: 8,
        text: 'Deixe nossa Inteligência Artificial traçar o melhor plano para você.',
      },
      {
        startSec: 12,
        text: 'Muito obrigado e bons investimentos com o FinAI!',
      },
    ],
    highlights: [
      'Processo 100% guiado e sem compromisso',
      'Insights de alto valor gerados exclusivamente para você',
      'Comece agora mesmo clicando em "Fazer Nova Simulação"',
    ],
    keyMetrics: [
      { label: 'Primeiro passo', value: 'Hoje', trend: 'Mude suas finanças' },
      { label: 'Duração', value: '2 min', trend: 'Simulação rápida' },
      { label: 'Satisfação', value: '5/5 ★', trend: 'Comunidade FinAI' },
    ],
  },
]
