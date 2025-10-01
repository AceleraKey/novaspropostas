// Banco de dados completo de produtos de automação Home Manager
// Com fotos e características detalhadas

export const PRODUTOS_HOME_MANAGER = [
  // CENTRAIS E CONTROLADORES
  {
    id: 'smart-center',
    nome: 'Smart Center',
    categoria: 'automacao',
    subcategoria: 'central',
    preco: 5800.00,
    descricao: 'Central principal de automação residencial Home Manager',
    especificacoes: [
      'Até 128 pontos de controle',
      'Processador de alta performance',
      'Comunicação Wi-Fi integrada',
      'App iOS e Android',
      'Integração com Alexa e Google Home',
      'Backup automático de configurações'
    ],
    marca: 'Home Manager',
    modelo: 'Smart Center',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/smart_center.png',
    potencia: '12V DC',
    dimensoes: '200x150x50mm',
    instalacao: 'Quadro elétrico',
    garantia: '2 anos'
  },
  {
    id: 'homeone',
    nome: 'Home One',
    categoria: 'automacao',
    subcategoria: 'modulos',
    preco: 1250.00,
    descricao: 'Módulo expansor para central Home Manager',
    especificacoes: [
      '16 circuitos de iluminação',
      'Comunicação bus RS485',
      'LEDs indicadores de status',
      'Proteção contra sobrecarga',
      'Compatível com dimmers',
      'Instalação em trilho DIN'
    ],
    marca: 'Home Manager',
    modelo: 'Home One',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/homeone.png',
    potencia: '12V DC via bus',
    corrente: '10A por canal',
    dimensoes: '180x90x60mm',
    instalacao: 'Quadro elétrico - trilho DIN',
    garantia: '2 anos'
  },

  // MÓDULOS DE EXPANSÃO
  {
    id: 'modulo-x1',
    nome: 'Módulo X1',
    categoria: 'automacao',
    subcategoria: 'modulos',
    preco: 380.00,
    descricao: 'Módulo expansor 1 canal para iluminação',
    especificacoes: [
      '1 canal de controle',
      'Carga máxima 10A',
      'Dimmerizável',
      'LED de status',
      'Proteção térmica'
    ],
    marca: 'Home Manager',
    modelo: 'X1',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/x1.png',
    potencia: '220V AC',
    corrente: '10A',
    dimensoes: '45x45x30mm',
    instalacao: 'Caixa 4x2',
    garantia: '2 anos'
  },
  {
    id: 'modulo-x2',
    nome: 'Módulo X2',
    categoria: 'automacao',
    subcategoria: 'modulos',
    preco: 520.00,
    descricao: 'Módulo expansor 2 canais para iluminação',
    especificacoes: [
      '2 canais de controle',
      'Carga máxima 10A por canal',
      'Dimmerizável',
      'LEDs de status',
      'Proteção térmica'
    ],
    marca: 'Home Manager',
    modelo: 'X2',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/x2.png',
    potencia: '220V AC',
    corrente: '10A por canal',
    dimensoes: '85x45x30mm',
    instalacao: 'Caixa 4x2',
    garantia: '2 anos'
  },
  {
    id: 'modulo-x4',
    nome: 'Módulo X4',
    categoria: 'automacao',
    subcategoria: 'modulos',
    preco: 880.00,
    descricao: 'Módulo expansor 4 canais para iluminação',
    especificacoes: [
      '4 canais de controle',
      'Carga máxima 10A por canal',
      'Dimmerizável',
      'LEDs de status',
      'Proteção térmica'
    ],
    marca: 'Home Manager',
    modelo: 'X4',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/x4.png',
    potencia: '220V AC',
    corrente: '10A por canal',
    dimensoes: '180x45x30mm',
    instalacao: 'Caixa 4x4',
    garantia: '2 anos'
  },
  {
    id: 'modulo-x8',
    nome: 'Módulo X8',
    categoria: 'automacao',
    subcategoria: 'modulos',
    preco: 1450.00,
    descricao: 'Módulo expansor 8 canais para iluminação',
    especificacoes: [
      '8 canais de controle',
      'Carga máxima 10A por canal',
      'Dimmerizável',
      'LEDs de status',
      'Proteção térmica',
      'Instalação em trilho DIN'
    ],
    marca: 'Home Manager',
    modelo: 'X8',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/x8.png',
    potencia: '220V AC',
    corrente: '10A por canal',
    dimensoes: '180x90x60mm',
    instalacao: 'Quadro elétrico - trilho DIN',
    garantia: '2 anos'
  },

  // MÓDULOS DE CONTROLE IR
  {
    id: 'irpro',
    nome: 'IR Pro',
    categoria: 'automacao',
    subcategoria: 'controle-ir',
    preco: 1680.00,
    descricao: 'Central IR profissional para controle de equipamentos',
    especificacoes: [
      '8 portas IR independentes',
      'Aprendizado de comandos',
      'Biblioteca de códigos',
      'Controle de ar condicionado',
      'Controle de TV e home theater',
      'Memória para 1000 comandos'
    ],
    marca: 'Home Manager',
    modelo: 'IR Pro',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/irpro.png',
    potencia: '12V DC',
    alcance: 'Até 15m por emissor',
    dimensoes: '180x90x60mm',
    instalacao: 'Quadro elétrico ou rack',
    garantia: '2 anos'
  },
  {
    id: 'modulo-ir',
    nome: 'Módulo IR',
    categoria: 'automacao',
    subcategoria: 'controle-ir',
    preco: 620.00,
    descricao: 'Módulo IR básico para controle de equipamentos',
    especificacoes: [
      '4 portas IR',
      'Aprendizado de comandos',
      'Controle de ar condicionado',
      'Controle de TV',
      'Memória para 200 comandos'
    ],
    marca: 'Home Manager',
    modelo: 'Módulo IR',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/modulo_ir.png',
    potencia: '12V DC',
    alcance: 'Até 10m por emissor',
    dimensoes: '90x90x40mm',
    instalacao: 'Caixa 4x4 ou quadro',
    garantia: '2 anos'
  },
  {
    id: 'emissor-ir',
    nome: 'Emissor IR',
    categoria: 'automacao',
    subcategoria: 'controle-ir',
    preco: 65.00,
    descricao: 'Emissor infravermelho para controle de equipamentos',
    especificacoes: [
      'LED IR de alta potência',
      'Cabo de 3 metros',
      'Alcance até 15m',
      'Angulo de 120°',
      'Adesivo 3M para fixação'
    ],
    marca: 'Home Manager',
    modelo: 'Emissor IR',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/Emissor_ir.png',
    potencia: '5V DC',
    alcance: 'Até 15m',
    dimensoes: '20x15x8mm',
    instalacao: 'Adesivo ou parafuso',
    garantia: '1 ano'
  },
  {
    id: 'extensor-ir',
    nome: 'Extensor IR',
    categoria: 'automacao',
    subcategoria: 'controle-ir',
    preco: 180.00,
    descricao: 'Extensor de sinal IR para longas distâncias',
    especificacoes: [
      'Amplificação de sinal',
      'Até 50m de extensão',
      '4 portas de saída',
      'Fonte inclusa',
      'LED indicador'
    ],
    marca: 'Home Manager',
    modelo: 'Extensor IR',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/extensor_ir.png',
    potencia: '12V DC',
    alcance: 'Até 50m',
    dimensoes: '100x60x25mm',
    instalacao: 'Mesa ou parede',
    garantia: '2 anos'
  },
  {
    id: 'blaster-ir-mesa',
    nome: 'IR Blaster Mesa',
    categoria: 'automacao',
    subcategoria: 'controle-ir',
    preco: 220.00,
    descricao: 'IR Blaster omnidirecional para mesa',
    especificacoes: [
      'Emissão 360°',
      'Alcance 10m',
      'Base estável',
      'LED indicador',
      'Cabo 5m'
    ],
    marca: 'Home Manager',
    modelo: 'IR Blaster Mesa',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/blaster_mesa.png',
    potencia: '5V DC',
    alcance: '10m em 360°',
    dimensoes: '80x80x120mm',
    instalacao: 'Mesa ou móvel',
    garantia: '2 anos'
  },
  {
    id: 'blaster-ir-teto',
    nome: 'IR Blaster Teto',
    categoria: 'automacao',
    subcategoria: 'controle-ir',
    preco: 280.00,
    descricao: 'IR Blaster omnidirecional para teto',
    especificacoes: [
      'Emissão 360°',
      'Alcance 15m',
      'Instalação embutida',
      'LED indicador',
      'Design discreto'
    ],
    marca: 'Home Manager',
    modelo: 'IR Blaster Teto',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/blaster_teto.png',
    potencia: '5V DC',
    alcance: '15m em 360°',
    dimensoes: '120mm diâmetro',
    instalacao: 'Embutido no teto',
    garantia: '2 anos'
  },
  {
    id: 'modulo-blaster',
    nome: 'Módulo Blaster',
    categoria: 'automacao',
    subcategoria: 'controle-ir',
    preco: 480.00,
    descricao: 'Módulo controlador para IR Blasters',
    especificacoes: [
      '4 portas para blasters',
      'Aprendizado de comandos',
      'Memória integrada',
      'Comunicação RS485',
      'LED de status'
    ],
    marca: 'Home Manager',
    modelo: 'Módulo Blaster',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/modulo_blaster.png',
    potencia: '12V DC',
    dimensoes: '90x90x40mm',
    instalacao: 'Caixa 4x4 ou quadro',
    garantia: '2 anos'
  },

  // SMARTPADS E CONTROLES
  {
    id: 'smartpad-1-tecla-grafite',
    nome: 'SmartPad 1 Tecla Grafite',
    categoria: 'automacao',
    subcategoria: 'smartpads',
    preco: 420.00,
    descricao: 'SmartPad touch 1 tecla acabamento grafite',
    especificacoes: [
      'Tela touch capacitiva',
      'LED de status RGB',
      'Feedback tátil',
      'Acabamento premium',
      'Compatível com Pial Plus+'
    ],
    marca: 'Home Manager',
    modelo: 'SmartPad 1T',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/SmartPad/SmartPad 1Tecla Grafite.png',
    potencia: '12V DC via bus',
    cor: 'Grafite',
    dimensoes: '85x85x10mm',
    instalacao: 'Caixa 4x2',
    garantia: '2 anos'
  },
  {
    id: 'smartpad-3-teclas-preto',
    nome: 'SmartPad 3 Teclas Preto',
    categoria: 'automacao',
    subcategoria: 'smartpads',
    preco: 580.00,
    descricao: 'SmartPad touch 3 teclas acabamento preto',
    especificacoes: [
      'Tela touch capacitiva',
      '3 botões programáveis',
      'LED de status RGB por tecla',
      'Feedback tátil',
      'Acabamento premium',
      'Compatível com Pial Plus+'
    ],
    marca: 'Home Manager',
    modelo: 'SmartPad 3T',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/SmartPad/smartpad_preto_3.png',
    potencia: '12V DC via bus',
    cor: 'Preto',
    dimensoes: '85x85x10mm',
    instalacao: 'Caixa 4x2',
    garantia: '2 anos'
  },
  {
    id: 'smartpad-6-teclas-branco',
    nome: 'SmartPad 6 Teclas Branco',
    categoria: 'automacao',
    subcategoria: 'smartpads',
    preco: 780.00,
    descricao: 'SmartPad touch 6 teclas acabamento branco',
    especificacoes: [
      'Tela touch capacitiva',
      '6 botões programáveis',
      'LED de status RGB por tecla',
      'Feedback tátil',
      'Acabamento premium',
      'Compatível com Pial Plus+'
    ],
    marca: 'Home Manager',
    modelo: 'SmartPad 6T',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/SmartPad/smartpad_branco_6.png',
    potencia: '12V DC via bus',
    cor: 'Branco',
    dimensoes: '85x85x10mm',
    instalacao: 'Caixa 4x2',
    garantia: '2 anos'
  },
  {
    id: 'smartpad-conjunto',
    nome: 'SmartPad Conjunto Completo',
    categoria: 'automacao',
    subcategoria: 'smartpads',
    preco: 2180.00,
    descricao: 'Conjunto completo com 5 SmartPads variados',
    especificacoes: [
      '5 SmartPads (1T, 2x 3T, 6T, 4T)',
      'Cores: Branco, Preto e Grafite',
      'Kit completo para residência',
      'Economia de 15%'
    ],
    marca: 'Home Manager',
    modelo: 'Kit SmartPad',
    unidade: 'kit',
    imagem: '/src/data/Fotos Modulos Home Manager/SmartPad/smartpad_conjunto.png',
    potencia: '12V DC via bus',
    instalacao: 'Caixas 4x2',
    garantia: '2 anos'
  },
  {
    id: 'remote-control',
    nome: 'Remote Control',
    categoria: 'automacao',
    subcategoria: 'controles',
    preco: 580.00,
    descricao: 'Controle remoto universal para automação',
    especificacoes: [
      'Tela LCD colorida',
      'Até 50 botões programáveis',
      'Bateria recarregável',
      'Alcance 30m',
      'Carregador incluso',
      'Design ergonômico'
    ],
    marca: 'Home Manager',
    modelo: 'Remote Control',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/remote_control.png',
    potencia: 'Bateria Li-ion 3.7V',
    autonomia: 'Até 6 meses',
    dimensoes: '180x60x20mm',
    garantia: '2 anos'
  },
  {
    id: 'remote-bg',
    nome: 'Remote BG',
    categoria: 'automacao',
    subcategoria: 'controles',
    preco: 420.00,
    descricao: 'Controle remoto básico para automação',
    especificacoes: [
      '12 botões programáveis',
      'Bateria AAA',
      'Alcance 15m',
      'Design compacto',
      'LED indicador'
    ],
    marca: 'Home Manager',
    modelo: 'Remote BG',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/remotebg.png',
    potencia: '2x AAA',
    autonomia: 'Até 1 ano',
    dimensoes: '120x40x15mm',
    garantia: '2 anos'
  },

  // MÓDULOS ESPECIAIS
  {
    id: 'modulo-sensor',
    nome: 'Módulo Sensor',
    categoria: 'automacao',
    subcategoria: 'sensores',
    preco: 380.00,
    descricao: 'Módulo de interface para sensores',
    especificacoes: [
      '4 entradas para sensores',
      'Entrada digital ou analógica',
      'Compatível com diversos sensores',
      'LED de status',
      'Comunicação RS485'
    ],
    marca: 'Home Manager',
    modelo: 'Módulo Sensor',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/modulo_sensor.png',
    potencia: '12V DC',
    dimensoes: '90x90x40mm',
    instalacao: 'Caixa 4x4 ou quadro',
    garantia: '2 anos'
  },
  {
    id: 'adaptador-temperatura',
    nome: 'Adaptador Temperatura',
    categoria: 'automacao',
    subcategoria: 'sensores',
    preco: 180.00,
    descricao: 'Sensor de temperatura para automação',
    especificacoes: [
      'Faixa: -20°C a +60°C',
      'Precisão: ±0.5°C',
      'Saída digital',
      'Proteção IP65',
      'Cabo 5m'
    ],
    marca: 'Home Manager',
    modelo: 'Temp Sensor',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/adaptador_temperatura.png',
    potencia: '5V DC',
    dimensoes: '40x30x15mm',
    instalacao: 'Embutido ou aparente',
    garantia: '2 anos'
  },
  {
    id: 'modulo-entradas',
    nome: 'Módulo Entradas',
    categoria: 'automacao',
    subcategoria: 'modulos',
    preco: 450.00,
    descricao: 'Módulo de entradas digitais para automação',
    especificacoes: [
      '8 entradas digitais',
      'Detecção de botões pulsadores',
      'Detecção de interruptores',
      'LEDs de status',
      'Comunicação RS485'
    ],
    marca: 'Home Manager',
    modelo: 'Módulo Entradas',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/entradas.png',
    potencia: '12V DC',
    dimensoes: '90x90x40mm',
    instalacao: 'Caixa 4x4 ou quadro',
    garantia: '2 anos'
  },
  {
    id: 'modulo-r12',
    nome: 'Módulo R12',
    categoria: 'automacao',
    subcategoria: 'modulos',
    preco: 880.00,
    descricao: 'Módulo de relés 12 canais',
    especificacoes: [
      '12 relés independentes',
      'Carga máxima 10A por relé',
      'Contato seco NA/NF',
      'LEDs de status',
      'Proteção térmica',
      'Instalação em trilho DIN'
    ],
    marca: 'Home Manager',
    modelo: 'R12',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/r12.png',
    potencia: '220V AC',
    corrente: '10A por canal',
    dimensoes: '180x90x60mm',
    instalacao: 'Quadro elétrico - trilho DIN',
    garantia: '2 anos'
  },
  {
    id: 'modulo-rgbw',
    nome: 'Módulo RGBW',
    categoria: 'automacao',
    subcategoria: 'iluminacao',
    preco: 620.00,
    descricao: 'Controlador RGBW para fitas LED',
    especificacoes: [
      '4 canais independentes (R, G, B, W)',
      'Dimmerização 0-100%',
      'Carga máxima 5A por canal',
      'Efeitos predefinidos',
      'Controle por app',
      'Sincronização com música'
    ],
    marca: 'Home Manager',
    modelo: 'RGBW Controller',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/rgbw.png',
    potencia: '12V/24V DC',
    corrente: '5A por canal',
    dimensoes: '120x80x35mm',
    instalacao: 'Embutido ou aparente',
    garantia: '2 anos'
  },
  {
    id: 'modulo-0-10',
    nome: 'Módulo 0-10V',
    categoria: 'automacao',
    subcategoria: 'dimmers',
    preco: 520.00,
    descricao: 'Controlador 0-10V para dimmerização',
    especificacoes: [
      '4 canais 0-10V',
      'Controle de LED drivers',
      'Dimmerização suave',
      'Compatível com DALI',
      'LED de status'
    ],
    marca: 'Home Manager',
    modelo: '0-10V Controller',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/0-10.png',
    potencia: '12V DC',
    dimensoes: '90x90x40mm',
    instalacao: 'Caixa 4x4 ou quadro',
    garantia: '2 anos'
  },

  // HOME REMOTE CONTROL (Tablets)
  {
    id: 'home-remote-control-7',
    nome: 'Home Remote Control 7"',
    categoria: 'automacao',
    subcategoria: 'tablets',
    preco: 2180.00,
    descricao: 'Tablet 7" para controle de automação',
    especificacoes: [
      'Tela touchscreen 7" HD',
      'Android customizado',
      'Wi-Fi integrado',
      'Bateria recarregável',
      'Suporte de parede incluso',
      'App Home Manager pré-instalado'
    ],
    marca: 'Home Manager',
    modelo: 'HRC 7"',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/Home Remote Control/Home Remote Control - 1.png',
    potencia: 'Bateria Li-ion 4000mAh',
    autonomia: 'Até 8 horas',
    dimensoes: '200x120x8mm',
    garantia: '1 ano'
  },
  {
    id: 'home-remote-control-10',
    nome: 'Home Remote Control 10"',
    categoria: 'automacao',
    subcategoria: 'tablets',
    preco: 3280.00,
    descricao: 'Tablet 10" para controle de automação',
    especificacoes: [
      'Tela touchscreen 10" Full HD',
      'Android customizado',
      'Wi-Fi integrado',
      'Bateria recarregável',
      'Suporte de parede incluso',
      'App Home Manager pré-instalado',
      'Câmera frontal'
    ],
    marca: 'Home Manager',
    modelo: 'HRC 10"',
    unidade: 'unidade',
    imagem: '/src/data/Fotos Modulos Home Manager/Home Remote Control/Home Remote Control - 2.png',
    potencia: 'Bateria Li-ion 6000mAh',
    autonomia: 'Até 12 horas',
    dimensoes: '260x170x8mm',
    garantia: '1 ano'
  },

  // SERVIÇOS
  {
    id: 'servico-instalacao-automacao-hm',
    nome: 'Instalação Automação Home Manager',
    categoria: 'automacao',
    subcategoria: 'servicos',
    preco: 250.00,
    descricao: 'Serviço de instalação e configuração Home Manager',
    especificacoes: [
      'Instalação de módulos',
      'Configuração de central',
      'Programação de SmartPads',
      'Teste completo',
      'Treinamento básico'
    ],
    marca: 'Unike',
    modelo: 'Instalação HM',
    unidade: 'hora',
    garantia: '90 dias'
  },
  {
    id: 'servico-programacao-hm',
    nome: 'Programação Avançada Home Manager',
    categoria: 'automacao',
    subcategoria: 'servicos',
    preco: 180.00,
    descricao: 'Programação de cenas e automações complexas',
    especificacoes: [
      'Criação de cenas',
      'Programação de horários',
      'Integração com assistentes',
      'Automações personalizadas',
      'Otimização de sistema'
    ],
    marca: 'Unike',
    modelo: 'Programação HM',
    unidade: 'hora',
    garantia: '30 dias'
  }
]

// Função para buscar produtos por categoria
export const getProdutosHomeManagerByCategoria = (subcategoria) => {
  if (!subcategoria) return PRODUTOS_HOME_MANAGER
  return PRODUTOS_HOME_MANAGER.filter(p => p.subcategoria === subcategoria)
}

// Função para buscar produto por ID
export const getProdutoHomeManagerById = (id) => {
  return PRODUTOS_HOME_MANAGER.find(produto => produto.id === id)
}

// Função para calcular preço total
export const calcularPrecoTotalHomeManager = (produtos) => {
  return produtos.reduce((total, produto) => {
    const preco = getProdutoHomeManagerById(produto.id)?.preco || 0
    return total + (preco * (produto.quantidade || 1))
  }, 0)
}

// Categorias disponíveis
export const CATEGORIAS_HOME_MANAGER = {
  central: 'Centrais e Controladores',
  modulos: 'Módulos de Expansão',
  'controle-ir': 'Controle Infravermelho',
  smartpads: 'SmartPads',
  controles: 'Controles Remotos',
  sensores: 'Sensores',
  iluminacao: 'Iluminação LED',
  dimmers: 'Dimmers e Controladores',
  tablets: 'Tablets de Controle',
  servicos: 'Serviços'
}

export default PRODUTOS_HOME_MANAGER

