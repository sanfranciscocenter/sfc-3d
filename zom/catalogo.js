// Catálogo da Zomm para o configurador (mesmo formato de bru/catalogo.js). Mesas: tampo (material + cor), madeira da base, tamanho, formato, borda e canto do tampo.
// Nomes e opções = os do bloco de escolhas do anúncio, lidos da página em 14/12/2026. Texturas em zom/madeiras, feitas das amostras do anúncio.
// Ebanizado: lâmina de cinamomo em preto. Extraclaro branco: mesma amostra (cor lisa) e mesmos parâmetros do vidro branco extra clear já usado no site: #F6F9FE, rugosidade 0,08. Decisões de Matheus, 14/12/2026.
// madeira = base: [rótulo, cor média, textura, { esp: grupo de preço (cj, nc, eb), valor: opção do site }]. Repetição de 1,00 m x 2,50 m (eu/ev).
// ganho = luz a mais na face de cima do tampo, por tom (claro, escuro, preto), para a cor no 3D bater com a amostra
const CLARA = [2.0, 2.0, 2.1], ESCURA = [2.05, 2.1, 2.6], PRETA = [3.9, 3.8, 3.6];
// base = correção da luz nas faces em pé (pés, colunas e lateral do tampo), que no estúdio saíam claras e rosadas. Medido em 16/12/2026 contra as fotos dos anúncios: nogueira (11 mesas), jequitibá natural (6), cinamomo natural (1).
// Carvalho não tem foto de mesa: base levada à cor da amostra. Tons castanho já batiam com a foto; café e ebanizado sem foto para medir: sem correção. Nos três tons medidos o ganho da face de cima também vem da foto.
const M = (nome, cor, arq, esp, valor, ganho = CLARA, base) => [nome, cor, arq, { esp, valor, eu: 0.045, ev: 0.064, relevo: 0.7, ganho, base }];
const PEDRA = { rug: 0.6, lado: 1.2 }, TS = { rug: 0.6, lado: 1.2 }, VIDRO = { rug: 0.06 };
export const ZOM = {
  pasta: 'zom',
  ganhoTopo: [1.95, 1.9, 1.75],   // ganho de luz da face de cima do tampo (medido: com ele a cor no 3D bate com a amostra)
  tile: 1, tileCouro: 1,   // tampo: mapeamento em metros; o tamanho de cada textura vai em "lado"
  painelMad: 0,            // a escala da madeira vem de eu/ev
  linhas: [], metais: [],
  mini: { arquivo: '', colunas: 1, linhas: 1, ordem: [] },
  madeiras: [
    M('Cinamomo Natural', '#9D7A52', 'cinamomo-natural.jpg', 'cj', 'Cinamomo Natural', [3.3, 3.7, 4.7], [0.56, 0.46, 0.38]), M('Cinamomo Castanho', '#654126', 'cinamomo-castanho.jpg', 'cj', 'Cinamomo Castanho', ESCURA), M('Cinamomo Café', '#3B2A13', 'cinamomo-cafe.jpg', 'cj', 'Cinamomo Café', ESCURA),
    M('Jequitibá Natural', '#AB774C', 'jequitiba-natural.jpg', 'cj', 'Jequitibá Natural', [2.7, 3.0, 3.7], [0.62, 0.57, 0.53]), M('Jequitibá Castanho', '#623C24', 'jequitiba-castanho.jpg', 'cj', 'Jequitibá Castanho', ESCURA), M('Jequitibá Café', '#44321E', 'jequitiba-cafe.jpg', 'cj', 'Jequitibá Café', ESCURA),
    M('Nogueira', '#986850', 'nogueira.jpg', 'nc', 'Nogueira', [2.85, 3.5, 3.75], [0.42, 0.39, 0.31]), M('Carvalho', '#D19C6E', 'carvalho.jpg', 'nc', 'Carvalho', CLARA, [0.64, 0.61, 0.52]),
    M('Ebanizado', '#1C1B1B', 'ebanizado.jpg', 'eb', '', PRETA),
    ['Laca off-white', '#F4F4F3', 'laca-off-white.jpg', { esp: 'la', valor: '', eu: 1, ev: 1, relevo: 0, lisa: true, ganho: [1.5, 1.5, 1.5] }]   // base em laca: cor única do anúncio, só com vidro ou TS
  ],
  especies: { cj: { linha: '', sel: 'Escolha o tom da madeira (ZOM):' }, nc: { linha: '', sel: 'Escolha nogueira ou carvalho (ZOM):' }, eb: { linha: '', sel: '' }, la: { linha: '', sel: '' } },
  // reflexo (só no vidro Preto) = parte do estúdio claro que a placa espelha, de 0 a 1 (sem ele, 1). Com o reflexo cheio o preto saía cinza-azulado (#7a7b83, amostra #242424). Medido em 21/12/2026.
  // tampo: k = cartão do anúncio; cores = [opção do site, cor média, textura ou null (cor lisa), { rug, lado em metros }]. A amostra cobre 1,20 m (a largura do tampo) e repete espelhada ao longo do comprimento
  abre: 'vidro',
  tampos: [
    { k: 'madeira', nome: 'Madeira', em: 'com tampo de madeira' },
    { k: 'vidro', nome: 'Vidro pintado', em: 'com vidro pintado', rot: 'Cor do vidro', cores: [['Preto', '#242424', null, { rug: 0.06, ganho: [2.1, 2.0, 1.65], reflexo: 0.2 }], ['Off-white', '#E4E0D7', null, VIDRO], ['Fendi', '#C6BDB6', null, VIDRO], ['Branco', '#F1F1F1', null, VIDRO]] },
    { k: 'marm', nome: 'Marmorizado', em: 'com vidro marmorizado', rot: 'Desenho do vidro', cores: [['Ágata', '#F3F1EE', 'marmorizado-agata.jpg', PEDRA], ['Carrara Gold', '#FDFCFA', 'marmorizado-carrara-gold.jpg', PEDRA], ['Donatello', '#A0A0A0', 'marmorizado-donatello.jpg', PEDRA], ['Travertino', '#B0BABC', 'marmorizado-travertino.jpg', PEDRA], ['Extraclaro branco', '#F6F9FE', null, { rug: 0.08 }]] },
    { k: 'ts', nome: 'TS', em: 'em TS', rot: 'Padrão do TS', cores: [['Concreto', '#C7C2BC', 'ts-concreto.jpg', TS], ['Carrara', '#E8E8E4', 'ts-carrara.jpg', TS], ['Nero', '#2C2C28', 'ts-nero.jpg', { rug: 0.6, lado: 1.2, ganho: [3.2, 3.2, 3.0] }], ['Millenia', '#C4BAAD', 'ts-millenia.jpg', TS]] },
    { k: 'marc', nome: 'Madeira com marchetaria', em: 'com tampo de marchetaria' }   // só na mesa que oferece (zx.marc)
  ],
  // tampo × grupo da madeira = item de preço do anúncio (a página manda os tamanhos à venda de cada um; fora da loja vale semTamanho)
  itens: {
    madeira: { cj: 'Tampo de madeira · cinamomo ou jequitibá', nc: 'Tampo de madeira · nogueira ou carvalho', eb: 'Tampo de madeira · base ebanizada' },
    vidro: { cj: 'Vidro pintado · base cinamomo ou jequitibá', nc: 'Vidro pintado · base nogueira ou carvalho', eb: 'Vidro pintado · base ebanizada', la: 'Vidro pintado · base em laca' },
    marm: { cj: 'Vidro marmorizado/extraclaro · cinamomo/jequitibá', nc: 'Vidro marmorizado/extraclaro · nogueira/carvalho', la: 'Vidro marmorizado/extraclaro · base em laca' },
    ts: { cj: 'Tampo TS · base cinamomo ou jequitibá', nc: 'Tampo TS · base nogueira ou carvalho', eb: 'Tampo TS · base ebanizada', la: 'Tampo TS · base em laca' },
    marc: { cj: 'Tampo de marchetaria · cinamomo ou jequitibá', nc: 'Tampo de marchetaria · nogueira ou carvalho' }
  },
  semTamanho: { ts: [320] },
  // canto do tampo: [opção do site, raio em metros, rótulo]
  selCanto: 'Escolha o canto do tampo (ZOM):',
  cantos: [['Canto reto', 0, 'Reto'], ['Canto levemente arredondado', 0.03, 'Levemente arredondado · raio 3 cm'], ['Canto arredondado', 0.07, 'Arredondado · raio 7 cm']],
  // formato do tampo: [opção do site, desenho]. Desenho em partes da profundidade do tampo: re = raio do arco das pontas, rc = raio do canto, sl = flecha do arco das laterais. null = retângulo (o canto vem da escolha de canto)
  // Modelado: medido no tampo do bloco 240 x 110 (pontas em arco de 3,05 m, canto de 10 cm). Ovalizado: medido no desenho do anúncio.
  selFormato: 'Escolha o formato do tampo (ZOM):',
  formatos: [['Retangular', null], ['Modelado', { re: 2.77, rc: 0.09 }], ['Ovalizado', { re: 2, rc: 0.2, sl: 0.027 }], ['Barril', { re: 1e4, rc: 0.08, sl: 0.035 }]],   // Barril: medido no tampo do bloco 240 x 120 (pontas retas, laterais em arco)
  // borda do tampo: [opção do site, rótulo, desenho]. null = borda fina (chanfro longo por baixo, a do produto); chanfro = borda grossa, com a espessura inteira à vista e um chanfro pequeno embaixo
  selBorda: 'Escolha a borda do tampo (ZOM):',
  bordas: [['Borda fina', 'Fina', null], ['Borda grossa', 'Grossa', { chanfro: 0.012 }]],
  // miniaturas: as mesmas amostras do anúncio (CDN da loja)
  amostras: {
    'Cinamomo Natural': '2026/12/produto/41575/zom-madeira-cinamomo-natural.jpg', 'Cinamomo Castanho': '2026/12/produto/41574/zom-madeira-cinamomo-castanho.jpg', 'Cinamomo Café': '2026/12/produto/41573/zom-madeira-cinamomo-cafe.jpg',
    'Jequitibá Natural': '2026/12/produto/41578/zom-madeira-jequitiba-natural.jpg', 'Jequitibá Castanho': '2026/12/produto/41577/zom-madeira-jequitiba-castanho.jpg', 'Jequitibá Café': '2026/12/produto/41576/zom-madeira-jequitiba-cafe.jpg',
    'Nogueira': '2026/12/produto/41579/zom-madeira-nogueira.jpg', 'Carvalho': '2026/12/produto/41572/zom-madeira-carvalho.jpg',
    'vidro|Preto': '2026/12/produto/41587/zom-vidro-preto.jpg', 'vidro|Off-white': '2026/12/produto/41586/zom-vidro-off-white.jpg', 'vidro|Fendi': '2026/12/produto/41585/zom-vidro-fendi.jpg', 'vidro|Branco': '2026/12/produto/41584/zom-vidro-branco.jpg',
    'marm|Ágata': '2026/12/produto/41588/zom-vidro-marmorizado-agata.jpg', 'marm|Carrara Gold': '2026/12/produto/41589/zom-vidro-marmorizado-carrara-gold.jpg', 'marm|Donatello': '2026/12/produto/41590/zom-vidro-marmorizado-donatello.jpg', 'marm|Travertino': '2026/12/produto/41591/zom-vidro-marmorizado-travertino.jpg',
    'formato|Retangular': '2026/12/produto/41619/zom-formato-retangular.jpg', 'formato|Modelado': '2026/12/produto/41620/zom-formato-modelado.jpg', 'formato|Ovalizado': '2026/12/produto/41621/zom-formato-ovalizado.jpg',
    'formato|Barril': '2026/12/produto/41690/zom-formato-barril.jpg', 'Laca off-white': '2026/12/produto/41689/zom-laca-off-white.jpg',
    'borda|Borda fina': '2026/12/produto/41603/zom-borda-fina.jpg', 'borda|Borda grossa': '2026/12/produto/41604/zom-borda-grossa.jpg',
    'canto|Canto reto': '2026/12/produto/41596/zom-canto-reto.jpg', 'canto|Canto levemente arredondado': '2026/12/produto/41597/zom-canto-levemente-arredondado.jpg', 'canto|Canto arredondado': '2026/12/produto/41598/zom-canto-arredondado.jpg',
    'ts|Concreto': '2026/12/produto/41581/zom-tampo-ts-concreto.jpg', 'ts|Carrara': '2026/12/produto/41580/zom-tampo-ts-carrara.jpg', 'ts|Nero': '2026/12/produto/41583/zom-tampo-ts-nero.jpg', 'ts|Millenia': '2026/12/produto/41582/zom-tampo-ts-millenia.jpg'
  }
};
