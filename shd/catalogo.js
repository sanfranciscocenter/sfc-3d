// Catálogo da Sheldon para o configurador (mesmo formato de kf/catalogo.js, lit/catalogo.js e aj/catalogo.js). T-270, 22/12/2026.
// Tecidos: texto exato das opções de "Escolha o tecido (SH):"; arquivo shd/tecidos/<código em minúsculas>.jpg, feito da amostra do próprio anúncio.
// Linhas de preço dos assentos = derivação 208 (Essencial T1xxx, Standard T2xxx, Premium T3xxx), na mesma divisão que o anúncio usa.
const lista = (s) => s.split('|');
export const SHD = {
  pasta: 'shd',
  selTecido: 'Escolha o tecido (SH):',
  cod: v => String(v || '').trim().toLowerCase(),
  tipo: () => 'medio',
  escala: () => 1,
  tile: 0.12, tileCouro: 0.12, telaTile: 0.054,   // lado real da textura, em metros (estimado; a amostra não tem escala)
  linhas: [
    ['Essencial', lista('T1058|T1081|T1084|T1086|T1089|T1090|T1091|T1092|T1093|T1094|T1095')],
    ['Standard', lista('T2050|T2056|T2058|T2059|T2060|T2061|T2062|T2063|T2064|T2065|T2066|T2067|T2068|T2069|T2070|T2071|T2072|T2073|T2074|T2075|T2076|T2077|T2078|T2079|T2080|T2082|T2083|T2084|T2085|T2086|T2087|T2088|T2089')],
    ['Premium', lista('T3019|T3021|T3022|T3023')]
  ],
  mini: { arquivo: 'shd/tecidos-mini.jpg', colunas: 10, linhas: 5, ordem: 't1058,t1081,t1084,t1086,t1089,t1090,t1091,t1092,t1093,t1094,t1095,t2050,t2056,t2058,t2059,t2060,t2061,t2062,t2063,t2064,t2065,t2066,t2067,t2068,t2069,t2070,t2071,t2072,t2073,t2074,t2075,t2076,t2077,t2078,t2079,t2080,t2082,t2083,t2084,t2085,t2086,t2087,t2088,t2089,t3019,t3021,t3022,t3023'.split(',') },
  // madeira dos assentos: [nome igual à opção de "Escolha a madeira (SH):", cor da bolinha, textura em shd/madeiras]
  // mesas: a madeira do 3D é o acabamento do anúncio (cartão da derivação 211 + personalização daquele cartão); `valor` = texto exato da opção
  madeiras: [
    ['Natura', '#A1804F', 'natura.jpg'], ['Malva', '#917244', 'malva.jpg'], ['INAC', '#8F7040', 'inac.jpg'], ['Ébano', '#313438', 'ebano.jpg'],
    ...[['Malva', '#917244', 'malva'], ['Natura', '#A1804F', 'natura'], ['INAC', '#8F7040', 'inac'], ['Carvalho Natural', '#CCAC7F', 'carvalho-natural'], ['Carvalho Asti', '#957644', 'carvalho-asti'], ['Nogal', '#957A48', 'nogal'], ['Damasco', '#AE905E', 'damasco'], ['Amêndoa', '#C6AE82', 'amendoa'], ['Ebano', '#313438', 'ebano']].map(([v, c, a]) => [v, c, a + '.jpg', { esp: 'lam', valor: v }]),
    ['Nogueira', '#6B5848', 'nogueira.jpg', { esp: 'nog', valor: 'Nogueira' }],
    ...[['Champagne', '#9FA19B', 'champagne'], ['Cinza Metalizado', '#595C5B', 'cinza-metalizado'], ['Ouro', '#A7A27A', 'ouro'], ['Bronze', '#888075', 'bronze']].map(([v, c, a]) => ['Metalizado ' + v.replace(' Metalizado', ''), c, 'met-' + a + '.jpg', { esp: 'nog', valor: v, relevo: 0 }]),
    ...[['Champanhe', '#9FA19B', 'champanhe'], ['Cinza Metalizado', '#595C5B', 'cinza-metalizado'], ['Bronze', '#888075', 'bronze'], ['Ouro', '#A7A27A', 'ouro'], ['Off White', '#D4D5CF', 'off-white'], ['Branco', '#D8D8D6', 'branco'], ['Fendi', '#ABA99C', 'fendi'], ['Preto', '#292B2D', 'preto'], ['Cinza', '#B3BAC0', 'cinza'], ['Cinza Grey', '#71726F', 'cinza-grey']].map(([v, c, a]) => ['Laca ' + v, c, 'laca-' + a + '.jpg', { esp: 'lac', valor: v, relevo: 0 }])
  ],
  especies: {
    lam: { linha: 'Lâmina natural', sel: 'Escolha a lâmina (SH):' },
    nog: { linha: 'Nogueira ou metalizado', sel: 'Escolha a nogueira ou metalizado (SH):' },
    lac: { linha: 'Laca com vidro', sel: 'Escolha a laca (SH):' }
  },
  // tela: nenhum anúncio da marca tem escolha de tela; a lista existe porque o formato pede (textura de pivot/palhas-v2)
  telas: [['Tela natural', 'pn01-natural.png']],
  tituloTela: 'Tela ', artigoTela: 'a tela',
  // metal: [nome igual à opção de "Escolha o metal (SH):", cor aproximada da amostra em esfera do anúncio]
  metais: [['Champagne', '#8A7D72'], ['Ouro', '#B5A07A'], ['Rose', '#A8603C'], ['Cinza', '#6A6B66'], ['Grafite', '#2A2A2A']]
};
