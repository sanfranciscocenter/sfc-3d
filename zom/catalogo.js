// Catálogo da Zomm para o configurador (mesmo formato de bru/catalogo.js). Mesas: tampo (material + cor), madeira da base, tamanho e canto do tampo.
// Nomes e opções = os do bloco de escolhas do anúncio, lidos da página em 14/12/2026. Texturas em zom/madeiras, feitas das amostras do anúncio.
// Ebanizado: lâmina de cinamomo em preto. Extraclaro branco: mesma amostra (cor lisa) e mesmos parâmetros do vidro branco extra clear já usado no site: #F6F9FE, rugosidade 0,08. Decisões de Matheus, 14/12/2026.
// madeira = base: [rótulo, cor média, textura, { esp: grupo de preço (cj, nc, eb), valor: opção do site }]. Repetição de 1,00 m x 2,50 m (eu/ev).
const M = (nome, cor, arq, esp, valor) => [nome, cor, arq, { esp, valor, eu: 0.045, ev: 0.064, relevo: 0.7 }];
const PEDRA = { rug: 0.12, lado: 1.2 }, TS = { rug: 0.38, lado: 1.2 }, VIDRO = { rug: 0.06 };
export const ZOM = {
  pasta: 'zom',
  tile: 1, tileCouro: 1,   // tampo: mapeamento em metros; o tamanho de cada textura vai em "lado"
  painelMad: 0,            // a escala da madeira vem de eu/ev
  linhas: [], metais: [],
  mini: { arquivo: '', colunas: 1, linhas: 1, ordem: [] },
  madeiras: [
    M('Cinamomo Natural', '#9D7A52', 'cinamomo-natural.jpg', 'cj', 'Cinamomo Natural'), M('Cinamomo Castanho', '#654126', 'cinamomo-castanho.jpg', 'cj', 'Cinamomo Castanho'), M('Cinamomo Café', '#3B2A13', 'cinamomo-cafe.jpg', 'cj', 'Cinamomo Café'),
    M('Jequitibá Natural', '#AB774C', 'jequitiba-natural.jpg', 'cj', 'Jequitibá Natural'), M('Jequitibá Castanho', '#623C24', 'jequitiba-castanho.jpg', 'cj', 'Jequitibá Castanho'), M('Jequitibá Café', '#44321E', 'jequitiba-cafe.jpg', 'cj', 'Jequitibá Café'),
    M('Nogueira', '#986850', 'nogueira.jpg', 'nc', 'Nogueira'), M('Carvalho', '#D19C6E', 'carvalho.jpg', 'nc', 'Carvalho'),
    M('Ebanizado', '#1C1B1B', 'ebanizado.jpg', 'eb', '')
  ],
  especies: { cj: { linha: '', sel: 'Escolha o tom da madeira (ZOM):' }, nc: { linha: '', sel: 'Escolha nogueira ou carvalho (ZOM):' }, eb: { linha: '', sel: '' } },
  // tampo: k = cartão do anúncio; cores = [opção do site, cor média, textura ou null (cor lisa), { rug, lado em metros }]. A amostra cobre 1,20 m (a largura do tampo) e repete espelhada ao longo do comprimento
  abre: 'vidro',
  tampos: [
    { k: 'madeira', nome: 'Madeira', em: 'com tampo de madeira' },
    { k: 'vidro', nome: 'Vidro pintado', em: 'com vidro pintado', rot: 'Cor do vidro', cores: [['Preto', '#242424', null, VIDRO], ['Off-white', '#E4E0D7', null, VIDRO], ['Fendi', '#C6BDB6', null, VIDRO], ['Branco', '#F1F1F1', null, VIDRO]] },
    { k: 'marm', nome: 'Marmorizado', em: 'com vidro marmorizado', rot: 'Desenho do vidro', cores: [['Ágata', '#F3F1EE', 'marmorizado-agata.jpg', PEDRA], ['Carrara Gold', '#FDFCFA', 'marmorizado-carrara-gold.jpg', PEDRA], ['Donatello', '#A0A0A0', 'marmorizado-donatello.jpg', PEDRA], ['Travertino', '#B0BABC', 'marmorizado-travertino.jpg', PEDRA], ['Extraclaro branco', '#F6F9FE', null, { rug: 0.08 }]] },
    { k: 'ts', nome: 'TS', em: 'em TS', rot: 'Padrão do TS', cores: [['Concreto', '#C7C2BC', 'ts-concreto.jpg', TS], ['Carrara', '#E8E8E4', 'ts-carrara.jpg', TS], ['Nero', '#2C2C28', 'ts-nero.jpg', TS], ['Millenia', '#C4BAAD', 'ts-millenia.jpg', TS]] }
  ],
  // tampo × grupo da madeira = item de preço do anúncio (a página manda os tamanhos à venda de cada um; fora da loja vale semTamanho)
  itens: {
    madeira: { cj: 'Tampo de madeira · cinamomo ou jequitibá', nc: 'Tampo de madeira · nogueira ou carvalho', eb: 'Tampo de madeira · base ebanizada' },
    vidro: { cj: 'Vidro pintado · base cinamomo ou jequitibá', nc: 'Vidro pintado · base nogueira ou carvalho', eb: 'Vidro pintado · base ebanizada' },
    marm: { cj: 'Vidro marmorizado/extraclaro · cinamomo/jequitibá', nc: 'Vidro marmorizado/extraclaro · nogueira/carvalho' },
    ts: { cj: 'Tampo TS · base cinamomo ou jequitibá', nc: 'Tampo TS · base nogueira ou carvalho', eb: 'Tampo TS · base ebanizada' }
  },
  semTamanho: { ts: [320] },
  // canto do tampo: [opção do site, raio em metros, rótulo]
  selCanto: 'Escolha o canto do tampo (ZOM):',
  cantos: [['Canto reto', 0, 'Reto'], ['Canto levemente arredondado', 0.03, 'Levemente arredondado · raio 3 cm'], ['Canto arredondado', 0.07, 'Arredondado · raio 7 cm']],
  // miniaturas: as mesmas amostras do anúncio (CDN da loja)
  amostras: {
    'Cinamomo Natural': '2026/12/produto/41575/zom-madeira-cinamomo-natural.jpg', 'Cinamomo Castanho': '2026/12/produto/41574/zom-madeira-cinamomo-castanho.jpg', 'Cinamomo Café': '2026/12/produto/41573/zom-madeira-cinamomo-cafe.jpg',
    'Jequitibá Natural': '2026/12/produto/41578/zom-madeira-jequitiba-natural.jpg', 'Jequitibá Castanho': '2026/12/produto/41577/zom-madeira-jequitiba-castanho.jpg', 'Jequitibá Café': '2026/12/produto/41576/zom-madeira-jequitiba-cafe.jpg',
    'Nogueira': '2026/12/produto/41579/zom-madeira-nogueira.jpg', 'Carvalho': '2026/12/produto/41572/zom-madeira-carvalho.jpg',
    'vidro|Preto': '2026/12/produto/41587/zom-vidro-preto.jpg', 'vidro|Off-white': '2026/12/produto/41586/zom-vidro-off-white.jpg', 'vidro|Fendi': '2026/12/produto/41585/zom-vidro-fendi.jpg', 'vidro|Branco': '2026/12/produto/41584/zom-vidro-branco.jpg',
    'marm|Ágata': '2026/12/produto/41588/zom-vidro-marmorizado-agata.jpg', 'marm|Carrara Gold': '2026/12/produto/41589/zom-vidro-marmorizado-carrara-gold.jpg', 'marm|Donatello': '2026/12/produto/41590/zom-vidro-marmorizado-donatello.jpg', 'marm|Travertino': '2026/12/produto/41591/zom-vidro-marmorizado-travertino.jpg',
    'canto|Canto reto': '2026/12/produto/41596/zom-canto-reto.jpg', 'canto|Canto levemente arredondado': '2026/12/produto/41597/zom-canto-levemente-arredondado.jpg', 'canto|Canto arredondado': '2026/12/produto/41598/zom-canto-arredondado.jpg',
    'ts|Concreto': '2026/12/produto/41581/zom-tampo-ts-concreto.jpg', 'ts|Carrara': '2026/12/produto/41580/zom-tampo-ts-carrara.jpg', 'ts|Nero': '2026/12/produto/41583/zom-tampo-ts-nero.jpg', 'ts|Millenia': '2026/12/produto/41582/zom-tampo-ts-millenia.jpg'
  }
};
