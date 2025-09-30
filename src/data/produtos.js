// Banco de dados de produtos para o sistema de propostas

export const PRODUTOS_SONORIZACAO = [
  {
    id: 'sistema-multiroom',
    nome: 'Sistema Multiroom',
    categoria: 'sonorizacao',
    subcategoria: 'sistema',
    preco: 2800.00,
    descricao: 'Sistema de som distribuído para múltiplos ambientes',
    especificacoes: ['Controle via app', 'Streaming de música', 'Zonas independentes'],
    marca: 'Sonos',
    modelo: 'Amp',
    unidade: 'unidade'
  },
  {
    id: 'caixa-jbl-control',
    nome: 'Caixa de Som JBL Control',
    categoria: 'sonorizacao',
    subcategoria: 'caixas',
    preco: 450.00,
    descricao: 'Caixa de som de alta qualidade para ambientes internos',
    especificacoes: ['Potência: 100W', 'Frequência: 70Hz-20kHz', 'Impedância: 8Ω'],
    marca: 'JBL',
    modelo: 'Control 25-1',
    unidade: 'unidade'
  },
  {
    id: 'subwoofer-jbl',
    nome: 'Subwoofer JBL',
    categoria: 'sonorizacao',
    subcategoria: 'subwoofer',
    preco: 1200.00,
    descricao: 'Subwoofer para graves profundos',
    especificacoes: ['Potência: 200W', 'Frequência: 35Hz-150Hz', 'Driver: 10"'],
    marca: 'JBL',
    modelo: 'Control SB-210',
    unidade: 'unidade'
  },
  {
    id: 'amplificador-4-canais',
    nome: 'Amplificador 4 Canais',
    categoria: 'sonorizacao',
    subcategoria: 'amplificadores',
    preco: 800.00,
    descricao: 'Amplificador profissional 4 canais',
    especificacoes: ['4x100W @ 4Ω', 'Proteção térmica', 'Controle de volume'],
    marca: 'Crown',
    modelo: 'XLS 1002',
    unidade: 'unidade'
  },
  {
    id: 'cabo-speaker-14',
    nome: 'Cabo Speaker 14 AWG',
    categoria: 'sonorizacao',
    subcategoria: 'cabos',
    preco: 8.50,
    descricao: 'Cabo para caixas de som 14 AWG',
    especificacoes: ['14 AWG', 'Cobre OFC', 'Isolamento PVC'],
    marca: 'Mogami',
    modelo: '3104',
    unidade: 'metro'
  },
  {
    id: 'servico-instalacao-som',
    nome: 'Serviço de Instalação Sonorização',
    categoria: 'sonorizacao',
    subcategoria: 'servicos',
    preco: 150.00,
    descricao: 'Instalação e configuração de sistema de som',
    especificacoes: ['Instalação de caixas', 'Configuração de amplificadores', 'Teste e ajuste'],
    marca: 'Unike',
    modelo: 'Instalação',
    unidade: 'hora'
  }
]

export const PRODUTOS_AUTOMACAO = [
  {
    id: 'central-automacao',
    nome: 'Central de Automação',
    categoria: 'automacao',
    subcategoria: 'central',
    preco: 4500.00,
    descricao: 'Central de controle para automação residencial',
    especificacoes: ['32 circuitos', 'Wi-Fi integrado', 'App mobile'],
    marca: 'Lutron',
    modelo: 'HomeWorks QS',
    unidade: 'unidade'
  },
  {
    id: 'modulo-home-one',
    nome: 'Módulo Home One',
    categoria: 'automacao',
    subcategoria: 'modulos',
    preco: 850.00,
    descricao: 'Módulo de expansão para central de automação',
    especificacoes: ['16 circuitos adicionais', 'Comunicação via bus', 'LEDs de status'],
    marca: 'Lutron',
    modelo: 'HOM-16',
    unidade: 'unidade'
  },
  {
    id: 'central-ir',
    nome: 'Central IR',
    categoria: 'automacao',
    subcategoria: 'controle',
    preco: 1200.00,
    descricao: 'Central de controle por infravermelho',
    especificacoes: ['4 emissores IR', 'Aprendizado universal', 'Controle de ar condicionado'],
    marca: 'Lutron',
    modelo: 'IR-4',
    unidade: 'unidade'
  },
  {
    id: 'emissor-ir',
    nome: 'Emissor IR',
    categoria: 'automacao',
    subcategoria: 'controle',
    preco: 45.00,
    descricao: 'Emissor de sinal infravermelho',
    especificacoes: ['Alcance: 15m', 'LED de alta potência', 'Cabo 3m'],
    marca: 'Lutron',
    modelo: 'IR-EM',
    unidade: 'unidade'
  },
  {
    id: 'smartpad',
    nome: 'Smartpad',
    categoria: 'automacao',
    subcategoria: 'interfaces',
    preco: 320.00,
    descricao: 'Interface touch para controle de automação',
    especificacoes: ['Tela 7"', 'Wi-Fi', 'Bateria recarregável'],
    marca: 'Lutron',
    modelo: 'Pico',
    unidade: 'unidade'
  },
  {
    id: 'sensor-presenca',
    nome: 'Sensor de Presença',
    categoria: 'automacao',
    subcategoria: 'sensores',
    preco: 180.00,
    descricao: 'Sensor de presença para automação de iluminação',
    especificacoes: ['Alcance: 8m', 'Ângulo: 180°', 'Tempo ajustável'],
    marca: 'Lutron',
    modelo: 'MS-OPS2',
    unidade: 'unidade'
  },
  {
    id: 'dimmer-led',
    nome: 'Dimmer LED',
    categoria: 'automacao',
    subcategoria: 'dimmers',
    preco: 95.00,
    descricao: 'Dimmer para lâmpadas LED',
    especificacoes: ['600W', 'Compatível com LED', 'Fade suave'],
    marca: 'Lutron',
    modelo: 'DVRP-253P',
    unidade: 'unidade'
  },
  {
    id: 'servico-instalacao-automacao',
    nome: 'Serviço de Instalação Automação',
    categoria: 'automacao',
    subcategoria: 'servicos',
    preco: 200.00,
    descricao: 'Instalação e configuração de sistema de automação',
    especificacoes: ['Instalação de dimmers', 'Configuração de sensores', 'Programação de cenas'],
    marca: 'Unike',
    modelo: 'Instalação',
    unidade: 'hora'
  }
]

export const PRODUTOS_REDE = [
  {
    id: 'switch-24-portas',
    nome: 'Switch 24 Portas',
    categoria: 'rede',
    subcategoria: 'switches',
    preco: 450.00,
    descricao: 'Switch gerenciável 24 portas Gigabit',
    especificacoes: ['24 portas 1Gb', '2 portas SFP', 'VLAN', 'PoE+'],
    marca: 'Cisco',
    modelo: 'SG350-24',
    unidade: 'unidade'
  },
  {
    id: 'roteador-wifi-6',
    nome: 'Roteador Wi-Fi 6',
    categoria: 'rede',
    subcategoria: 'roteadores',
    preco: 380.00,
    descricao: 'Roteador Wi-Fi 6 para alta performance',
    especificacoes: ['Wi-Fi 6', 'AX6000', '8 antenas', 'MU-MIMO'],
    marca: 'TP-Link',
    modelo: 'Archer AX6000',
    unidade: 'unidade'
  },
  {
    id: 'access-point',
    nome: 'Access Point Wi-Fi 6',
    categoria: 'rede',
    subcategoria: 'access-points',
    preco: 280.00,
    descricao: 'Access Point para cobertura Wi-Fi',
    especificacoes: ['Wi-Fi 6', 'AX1800', 'PoE', 'Mesh'],
    marca: 'TP-Link',
    modelo: 'EAP660 HD',
    unidade: 'unidade'
  },
  {
    id: 'cabo-cat6',
    nome: 'Cabo CAT6',
    categoria: 'rede',
    subcategoria: 'cabos',
    preco: 3.50,
    descricao: 'Cabo de rede CAT6 para alta velocidade',
    especificacoes: ['CAT6', '10Gb @ 55m', 'Cobre 23AWG', 'PVC'],
    marca: 'Furukawa',
    modelo: 'CAT6 UTP',
    unidade: 'metro'
  },
  {
    id: 'patch-panel-24',
    nome: 'Patch Panel 24 Portas',
    categoria: 'rede',
    subcategoria: 'patch-panels',
    preco: 120.00,
    descricao: 'Patch panel 24 portas CAT6',
    especificacoes: ['24 portas', 'CAT6', 'Montagem rack', 'Identificação'],
    marca: 'Furukawa',
    modelo: 'PP-24-CAT6',
    unidade: 'unidade'
  },
  {
    id: 'rack-19-42u',
    nome: 'Rack 19" 42U',
    categoria: 'rede',
    subcategoria: 'racks',
    preco: 850.00,
    descricao: 'Rack para equipamentos de rede',
    especificacoes: ['42U', '19"', 'Portas trancáveis', 'Ventilação'],
    marca: 'Dell',
    modelo: 'PowerEdge Rack',
    unidade: 'unidade'
  },
  {
    id: 'ups-1500va',
    nome: 'UPS 1500VA',
    categoria: 'rede',
    subcategoria: 'ups',
    preco: 650.00,
    descricao: 'No-break para proteção de equipamentos',
    especificacoes: ['1500VA', 'Bateria selada', 'Display LCD', 'Software'],
    marca: 'APC',
    modelo: 'Smart-UPS 1500VA',
    unidade: 'unidade'
  },
  {
    id: 'servico-instalacao-rede',
    nome: 'Serviço de Instalação Rede',
    categoria: 'rede',
    subcategoria: 'servicos',
    preco: 120.00,
    descricao: 'Instalação e configuração de infraestrutura de rede',
    especificacoes: ['Instalação de cabos', 'Configuração de equipamentos', 'Teste de conectividade'],
    marca: 'Unike',
    modelo: 'Instalação',
    unidade: 'hora'
  }
]

// Função para buscar produtos por categoria
export const getProdutosByCategoria = (categoria) => {
  switch (categoria) {
    case 'sonorizacao':
      return PRODUTOS_SONORIZACAO
    case 'automacao':
      return PRODUTOS_AUTOMACAO
    case 'rede':
      return PRODUTOS_REDE
    default:
      return []
  }
}

// Função para buscar produto por ID
export const getProdutoById = (id) => {
  const allProdutos = [...PRODUTOS_SONORIZACAO, ...PRODUTOS_AUTOMACAO, ...PRODUTOS_REDE]
  return allProdutos.find(produto => produto.id === id)
}

// Função para buscar produtos por subcategoria
export const getProdutosBySubcategoria = (categoria, subcategoria) => {
  const produtos = getProdutosByCategoria(categoria)
  return produtos.filter(produto => produto.subcategoria === subcategoria)
}

// Função para calcular preço total de uma lista de produtos
export const calcularPrecoTotal = (produtos) => {
  return produtos.reduce((total, produto) => {
    const preco = getProdutoById(produto.id)?.preco || 0
    return total + (preco * (produto.quantidade || 1))
  }, 0)
}

// Exportar todos os produtos
export const TODOS_PRODUTOS = {
  sonorizacao: PRODUTOS_SONORIZACAO,
  automacao: PRODUTOS_AUTOMACAO,
  rede: PRODUTOS_REDE
}
