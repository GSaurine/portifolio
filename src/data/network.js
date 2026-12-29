// Tudo o que aparece no mapa vem daqui.
// Para incluir um projeto: adicione-o em PROJECTS e ponha a estação nos dois mapas (MAPS).

const GITHUB = 'https://github.com/GSaurine';

export const LINES = {
  mobile: { name: 'Mobile', color: '#d81f34', ink: '#ffffff' },
  web: { name: 'Web', color: '#0069bd', ink: '#ffffff' },
  backend: { name: 'Back-end', color: '#00804f', ink: '#ffffff' },
  desktop: { name: 'Desktop', color: '#f7b500', ink: '#111d2b' },
};

// A ordem segue o sentido de cada linha no mapa.
export const PROJECTS = [
  {
    id: 'futstats',
    repo: 'FutStats',
    name: 'FutStats',
    lines: ['mobile'],
    text: 'App para treinadores de futebol registrarem os jogos do time: elenco, minutos, gols, cartões e a nota de cada atleta. Funciona sem internet e guarda tudo no próprio celular.',
    stack: ['TypeScript', 'React', 'PWA', 'Dexie'],
    code: `${GITHUB}/FutStats`,
    site: 'https://gsaurine.github.io/FutStats/',
  },
  {
    id: 'lume',
    repo: 'Lume',
    name: 'Lume',
    lines: ['mobile'],
    text: 'Launcher Android minimalista com relógio, favoritos, índice alfabético e busca. Sem contas e sem permissão de internet.',
    stack: ['Flutter', 'Dart', 'Riverpod'],
    code: `${GITHUB}/Lume`,
  },
  {
    id: 'earthquake',
    repo: 'earthquake_api',
    name: 'Earthquake API',
    lines: ['mobile'],
    text: 'Aplicativo que consulta uma API e mostra notícias sobre terremotos.',
    stack: ['Flutter', 'Dart', 'API REST'],
    code: `${GITHUB}/earthquake_api`,
  },
  {
    id: 'quoto',
    repo: 'Quoto',
    name: 'Quoto',
    lines: ['backend'],
    text: 'Plataforma de orçamentos para obras e reformas que liga clientes, empresas e administradores. Projeto acadêmico feito em dupla.',
    stack: ['Laravel', 'React', 'TypeScript'],
    code: `${GITHUB}/Quoto`,
  },
  {
    id: 'mtx',
    repo: 'MTxMusica',
    name: 'MTx Músicas',
    lines: ['web'],
    text: 'Site oficial do compositor sertanejo Marcelo Teixeira, com lançamentos, próximas músicas e playlists.',
    stack: ['HTML', 'CSS', 'JavaScript'],
    code: `${GITHUB}/MTxMusica`,
    site: 'https://mtxmusicas.com/',
  },
  {
    id: 'financeflow',
    repo: 'FinanceFlow',
    name: 'FinanceFlow',
    lines: ['web', 'backend'],
    text: 'Controle de receitas, despesas e saldo, com cadastro e login. Interface, API e banco de dados sobem juntos com um único comando do Docker Compose.',
    stack: ['React', 'TypeScript', 'Node.js', 'MySQL', 'Docker'],
    code: `${GITHUB}/FinanceFlow`,
  },
  {
    id: 'portfolio',
    repo: 'portifolio',
    name: 'Portfólio',
    lines: ['web'],
    text: 'Este site. O mapa é um SVG desenhado em React, e os projetos novos chegam direto da API do GitHub.',
    stack: ['React', 'GSAP', 'API do GitHub'],
    code: `${GITHUB}/portifolio`,
  },
  {
    id: 'pedalpattern',
    repo: 'pedalpattern',
    name: 'PedalPattern',
    lines: ['desktop'],
    text: 'Aplicação para Windows e macOS que cria treinos de ciclismo estruturados e os envia para o Zwift. Em desenvolvimento; o código público é o do site de apresentação.',
    stack: ['Windows', 'macOS', 'Zwift'],
    code: `${GITHUB}/pedalpattern`,
  },
  {
    id: 'utilityapp',
    repo: 'UtilityApp',
    name: 'UtilityApp',
    lines: ['desktop'],
    text: 'Lista de tarefas para computador, feita para experimentar o Electron com uma API REST própria.',
    stack: ['Electron', 'Node.js', 'MariaDB'],
    code: `${GITHUB}/UtilityApp`,
  },
];

// Repositórios que não devem aparecer em "Outros repositórios".
export const HIDDEN_REPOS = ['GSaurine', ...PROJECTS.map((p) => p.repo)];

// Rótulo da linha: [x, y, largura]. Estação: [x, y, texto dx, texto dy, alinhamento].
export const MAPS = {
  wide: {
    box: [545, 120, 860, 740],
    stroke: 16,
    radius: 14,
    font: 24,
    labelHeight: 42,
    lines: {
      mobile: { d: 'M640 200H900L1090 390V630L1180 720', label: [560, 179, 120] },
      web: { d: 'M640 460H1250', label: [560, 439, 100] },
      backend: { d: 'M1290 230H1130L900 460', label: [1270, 209, 125] },
      desktop: { d: 'M640 590H840L950 700V790', label: [560, 569, 120] },
    },
    stations: {
      futstats: [800, 200, 0, -28, 'middle'],
      lume: [1090, 390, 26, 8, 'start'],
      earthquake: [1180, 720, 0, 46, 'middle'],
      mtx: [780, 460, 0, -28, 'middle'],
      financeflow: [900, 460, 0, 48, 'middle'],
      portfolio: [1250, 460, 0, -28, 'middle'],
      quoto: [1130, 230, -26, -6, 'end'],
      pedalpattern: [840, 590, 26, 0, 'start'],
      utilityapp: [950, 790, 26, 8, 'start'],
    },
  },
  narrow: {
    box: [8, 12, 352, 480],
    stroke: 10,
    radius: 9,
    font: 15,
    labelHeight: 30,
    lines: {
      mobile: { d: 'M60 38H230L300 108V370', label: [16, 23, 78] },
      web: { d: 'M50 228H255', label: [16, 213, 54] },
      backend: { d: 'M190 112V228', label: [145, 84, 90] },
      desktop: { d: 'M60 315H130L180 365V450', label: [16, 300, 82] },
    },
    stations: {
      futstats: [150, 38, 0, 28, 'middle'],
      lume: [300, 140, 16, 5, 'start'],
      earthquake: [300, 370, 0, 30, 'middle'],
      mtx: [116, 228, 0, -18, 'middle'],
      financeflow: [190, 228, 0, 31, 'middle'],
      portfolio: [255, 228, 0, -18, 'middle'],
      quoto: [190, 160, -17, 5, 'end'],
      pedalpattern: [130, 315, 17, 0, 'start'],
      utilityapp: [180, 450, 17, 5, 'start'],
    },
  },
};
