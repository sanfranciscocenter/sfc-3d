// Catálogo da Msul para o configurador (mesmo formato de shd/catalogo.js e mdl/catalogo.js). T-297, 29/12/2026.
// Gerado por outputs/t297-msul-3d/ferramentas/monta.py. Tecidos: texto exato das opções de "Escolha o tecido (MSL):"; arquivo msl/tecidos/<código em minúsculas>.jpg,
// feito do recorte do mostruário da fábrica que o próprio anúncio usa (T-292), espelhado 2 x 2. Linhas de preço = derivação 208 (Essencial I e H, Standard K e A, Premium M).
// Escala: o mostruário não traz régua; o lado da textura (tile) e a medida das madeiras são ESTIMADOS e ficam listados na T-297 para conferência em foto de produto.
export const MSL = {
  pasta: 'msl',
  selTecido: 'Escolha o tecido (MSL):',
  cod: v => String(v || '').trim().split(' ').pop().toLowerCase(),
  tipo: k => /^Sint/.test(k) ? 'couroFosco' : 'medio',
  escala: () => 1,
  tile: 0.24, tileCouro: 0.24, telaTile: 0.054,
  linhas: [
    ['Essencial', ["Sintético H60", "Sintético H63", "Tecido H69", "Tecido H72", "Tecido H79", "Tecido H81", "Tecido H82", "Tecido H84", "Tecido H85", "Sintético H90", "Sintético H91", "Tecido H92", "Tecido H93", "Tecido H94", "Tecido H95", "Tecido H96", "Tecido H97", "Tecido H98", "Tecido I12", "Tecido I13", "Tecido I25", "Tecido I29", "Tecido I35", "Tecido I36", "Tecido I38", "Tecido I39", "Tecido I42", "Tecido I43", "Tecido I44", "Tecido I45", "Tecido I46", "Tecido I47", "Tecido I48", "Tecido I49", "Tecido I50"]],
    ['Standard', ["Tecido A05", "Tecido A08", "Tecido A09", "Tecido A11", "Tecido A13", "Tecido A14", "Tecido A15", "Sintético K563", "Tecido K579", "Tecido K583", "Tecido K588", "Tecido K589", "Tecido K590", "Tecido K592", "Sintético K593", "Sintético K594", "Sintético K595", "Tecido K596", "Tecido K597", "Tecido K598", "Tecido K599", "Tecido K600", "Tecido K601", "Tecido K602"]],
    ['Premium', ["Tecido M01", "Tecido M02", "Tecido M03", "Tecido M04", "Tecido M05", "Tecido M06", "Tecido M07", "Tecido M08", "Tecido M09"]]
  ],
  mini: { arquivo: 'msl/tecidos-mini.jpg', colunas: 10, linhas: 7, ordem: ["m01", "m02", "m03", "m04", "m05", "m06", "m07", "m08", "m09", "a05", "a08", "a09", "a11", "a13", "a14", "a15", "k563", "k579", "k583", "k588", "k589", "k590", "k592", "k593", "k594", "k595", "k596", "k597", "k598", "k599", "k600", "k601", "k602", "h60", "h63", "h69", "h72", "h79", "h81", "h82", "h84", "h85", "h90", "h91", "h92", "h93", "h94", "h95", "h96", "h97", "h98", "i12", "i13", "i25", "i29", "i35", "i36", "i38", "i39", "i42", "i43", "i44", "i45", "i46", "i47", "i48", "i49", "i50"] },
  madEspelho: true, painelMad: 1,
  // madeira maciça (cadeiras, poltronas, banquetas): [nome igual à opção de "Escolha a madeira (MSL):", cor, textura em msl/madeiras, escala, grupo]. Textura = página do mostruário de madeiras, veio em pé
  // tampo das mesas: cartão da etapa "Tampo" (id 208) + a cor na personalização daquele cartão; `valor` = texto exato da opção. Vidro pintado: cor lisa e polida
  madeiras: [
    ["Palha", '#D09E6E', 'palha.jpg', { eu: 0.257, ev: 0.444 }, 'mac'], ["Amêndoa", '#C48242', 'amendoa.jpg', { eu: 0.257, ev: 0.444 }, 'mac'], ["Imbuia", '#623611', 'imbuia.jpg', { eu: 0.257, ev: 0.444 }, 'mac'], ["Nozes", '#664738', 'nozes.jpg', { eu: 0.257, ev: 0.444 }, 'mac'], ["Preto", '#14191D', 'preto.jpg', { eu: 0.257, ev: 0.444 }, 'mac'],
    ["Palha", '#D09E6E', 'palha.jpg', { esp: 'lam', valor: "Palha", eu: 0.09, ev: 0.128, relevo: 0.7 }], ["Amêndoa", '#C48242', 'amendoa.jpg', { esp: 'lam', valor: "Amêndoa", eu: 0.09, ev: 0.128, relevo: 0.7 }], ["Imbuia", '#623611', 'imbuia.jpg', { esp: 'lam', valor: "Imbuia", eu: 0.09, ev: 0.128, relevo: 0.7 }], ["Nozes", '#664738', 'nozes.jpg', { esp: 'lam', valor: "Nozes", eu: 0.09, ev: 0.128, relevo: 0.7 }], ["Preto", '#14191D', 'preto.jpg', { esp: 'lam', valor: "Preto", eu: 0.09, ev: 0.128, relevo: 0.7 }],
    ["Laca Branca", '#F3F4F6', 'laca-branca.jpg', { esp: 'vidro', valor: "Laca Branca", lisa: true, pedra: true, rug: 0.12 }], ["Laca Off White", '#DDDCD9', 'laca-off-white.jpg', { esp: 'vidro', valor: "Laca Off White", lisa: true, pedra: true, rug: 0.12 }], ["Laca Fendi", '#D3C4B1', 'laca-fendi.jpg', { esp: 'vidro', valor: "Laca Fendi", lisa: true, pedra: true, rug: 0.12 }], ["Laca Preta", '#030302', 'laca-preta.jpg', { esp: 'vidro', valor: "Laca Preta", lisa: true, pedra: true, rug: 0.12 }],
    ["Nude metalizado", '#A38F7A', 'metalizado-nude.jpg', { esp: 'metz', valor: "Nude metalizado", eu: 0.09, ev: 0.128, relevo: 0.7, met: 0.35 }], ["Quartzo metalizado", '#76655D', 'metalizado-quartzo.jpg', { esp: 'metz', valor: "Quartzo metalizado", eu: 0.09, ev: 0.128, relevo: 0.7, met: 0.35 }], ["Capuccino metalizado", '#281915', 'metalizado-capuccino.jpg', { esp: 'metz', valor: "Capuccino metalizado", eu: 0.09, ev: 0.128, relevo: 0.7, met: 0.35 }],
    ["Palha", '#D09E6E', 'palha.jpg', { esp: 'cl', valor: "Palha", eu: 0.09, ev: 0.128, relevo: 0.7 }], ["Amêndoa", '#C48242', 'amendoa.jpg', { esp: 'cl', valor: "Amêndoa", eu: 0.09, ev: 0.128, relevo: 0.7 }], ["Imbuia", '#623611', 'imbuia.jpg', { esp: 'cl', valor: "Imbuia", eu: 0.09, ev: 0.128, relevo: 0.7 }], ["Nozes", '#664738', 'nozes.jpg', { esp: 'cl', valor: "Nozes", eu: 0.09, ev: 0.128, relevo: 0.7 }], ["Preto", '#14191D', 'preto.jpg', { esp: 'cl', valor: "Preto", eu: 0.09, ev: 0.128, relevo: 0.7 }],
    ["Palha", '#D09E6E', 'palha.jpg', { esp: 'cm', valor: "Palha", eu: 0.09, ev: 0.128, relevo: 0.7 }], ["Amêndoa", '#C48242', 'amendoa.jpg', { esp: 'cm', valor: "Amêndoa", eu: 0.09, ev: 0.128, relevo: 0.7 }], ["Imbuia", '#623611', 'imbuia.jpg', { esp: 'cm', valor: "Imbuia", eu: 0.09, ev: 0.128, relevo: 0.7 }], ["Nozes", '#664738', 'nozes.jpg', { esp: 'cm', valor: "Nozes", eu: 0.09, ev: 0.128, relevo: 0.7 }], ["Preto", '#14191D', 'preto.jpg', { esp: 'cm', valor: "Preto", eu: 0.09, ev: 0.128, relevo: 0.7 }],
    ["Laca Branca", '#F3F4F6', 'laca-branca.jpg', { esp: 'cc', valor: "Laca Branca", lisa: true, pedra: true, rug: 0.55 }], ["Laca Off White", '#DDDCD9', 'laca-off-white.jpg', { esp: 'cc', valor: "Laca Off White", lisa: true, pedra: true, rug: 0.55 }], ["Laca Fendi", '#D3C4B1', 'laca-fendi.jpg', { esp: 'cc', valor: "Laca Fendi", lisa: true, pedra: true, rug: 0.55 }], ["Laca Preta", '#030302', 'laca-preta.jpg', { esp: 'cc', valor: "Laca Preta", lisa: true, pedra: true, rug: 0.55 }],
    ["Nude metalizado", '#A38F7A', 'metalizado-nude.jpg', { esp: 'cz', valor: "Nude metalizado", eu: 0.09, ev: 0.128, relevo: 0.7, met: 0.35 }], ["Quartzo metalizado", '#76655D', 'metalizado-quartzo.jpg', { esp: 'cz', valor: "Quartzo metalizado", eu: 0.09, ev: 0.128, relevo: 0.7, met: 0.35 }], ["Capuccino metalizado", '#281915', 'metalizado-capuccino.jpg', { esp: 'cz', valor: "Capuccino metalizado", eu: 0.09, ev: 0.128, relevo: 0.7, met: 0.35 }]
  ],
  especies: {
    lam: { linha: '208:Madeira', sel: 'Escolha o tom do tampo (MSL):' },
    vidro: { linha: '208:Vidro pintado', sel: 'Escolha a cor do vidro pintado (MSL):' },
    metz: { linha: '208:Metalizado', sel: 'Escolha o metalizado do tampo (MSL):' },
    // complementos (aparador, carrinho, mesa de centro e lateral): etapa "Acabamento" (id 208), um acabamento para a peça toda
    cl: { linha: '208:Madeira natural', sel: 'Escolha a lâmina (MSL):' },
    cm: { linha: '208:Madeira natural', sel: 'Escolha a madeira (MSL):' },
    cc: { linha: '208:Laca fosca', sel: 'Escolha a cor da laca (MSL):' },
    cz: { linha: '208:Metalizado', sel: 'Escolha a cor metalizada (MSL):' }
  },
  // pés das mesas (etapa "Pés", id 223): [rótulo, cor, valor da opção, textura]
  pes: {
    madeira: [["Palha", '#D09E6E', "Palha", 'palha.jpg'], ["Amêndoa", '#C48242', "Amêndoa", 'amendoa.jpg'], ["Imbuia", '#623611', "Imbuia", 'imbuia.jpg'], ["Nozes", '#664738', "Nozes", 'nozes.jpg'], ["Preto", '#14191D', "Preto", 'preto.jpg']],
    laca: [["Laca Branca", '#F3F4F6', "Laca Branca", ''], ["Laca Off White", '#DDDCD9', "Laca Off White", ''], ["Laca Fendi", '#D3C4B1', "Laca Fendi", ''], ["Laca Preta", '#030302', "Laca Preta", '']],
    metz: [["Nude metalizado", '#A38F7A', "Nude metalizado", 'metalizado-nude.jpg'], ["Quartzo metalizado", '#76655D', "Quartzo metalizado", 'metalizado-quartzo.jpg'], ["Capuccino metalizado", '#281915', "Capuccino metalizado", 'metalizado-capuccino.jpg']],
    couro: [["Sintético K563", '#9D6940', "Sintético K563", ''], ["Sintético K593", '#746046', "Sintético K593", ''], ["Sintético K594", '#313419', "Sintético K594", ''], ["Sintético K595", '#554535', "Sintético K595", ''], ["Sintético H60", '#C0B9B3', "Sintético H60", ''], ["Sintético H63", '#101519', "Sintético H63", ''], ["Sintético H90", '#B1AC99', "Sintético H90", ''], ["Sintético H91", '#876F53', "Sintético H91", '']]
  },
  // miniaturas = as mesmas amostras do anúncio (CDN da loja)
  amostras: {"Palha": "2026/12/produto/43794/msl-mostruario-lamina-palha.jpg", "Amêndoa": "2026/12/produto/43795/msl-mostruario-lamina-amendoa.jpg", "Imbuia": "2026/12/produto/43796/msl-mostruario-lamina-imbuia.jpg", "Nozes": "2026/12/produto/43797/msl-mostruario-lamina-nozes.jpg", "Preto": "2026/12/produto/43798/msl-mostruario-lamina-preto.jpg", "Laca Branca": "2026/12/produto/43799/msl-mostruario-laca-branca.jpg", "Laca Off White": "2026/12/produto/43800/msl-mostruario-laca-off-white.jpg", "Laca Fendi": "2026/12/produto/43801/msl-mostruario-laca-fendi.jpg", "Laca Preta": "2026/12/produto/43802/msl-mostruario-laca-preta.jpg", "Nude metalizado": "2026/12/produto/43803/msl-mostruario-metalizado-nude.jpg", "Quartzo metalizado": "2026/12/produto/43804/msl-mostruario-metalizado-quartzo.jpg", "Capuccino metalizado": "2026/12/produto/43805/msl-mostruario-metalizado-capuccino.jpg"},
  telas: [['Tela natural', 'pn01-natural.png']],
  tituloTela: 'Tela ', artigoTela: 'a tela',
  metais: []
};
