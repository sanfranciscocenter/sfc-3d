// Catálogo MDL (luminárias, mesas e pendentes em madeira) para o configurador — mesmo formato de mts/catalogo.js. T-288, 27/12/2026.
// Os anúncios têm preço por tamanho (sem linha por tecido). Os nomes são o texto exato das opções de cada seletor do anúncio:
// "Escolha a madeira (MDCNP):" / "(MDCN):", "Escolha o tecido da cúpula em MDF (MDF3):" e "Escolha o metal (MDDP):".
// Texturas feitas das amostras do próprio anúncio; "Linho da cúpula" (Pendente Ciranda, sem escolha de tecido) vem da foto do produto.
export const MDL = {
  pasta: 'mdl', semLinha: true,
  cod: v => String(v || '').trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/\s+/g, '-'),
  metalAbre: 'Dourado',
  fator: 0.66,   // a luz do estúdio clareia: sem o fator o linho estoura e a trama some
  tile: 0.10, tileCouro: 0.10, telaTile: 0.054,
  // 0.10 / lado real da textura. Trama medida em foto de produto: Square 93 no Abajur Cordilheira (célula de 4,1 mm), Cru 97 no Abajur Bambu (diagonal de 2 mm), linho da cúpula na Ciranda de 60 cm. Bouclê 94: estimado (sem foto do produto nesse tecido)
  escala: k => ({ 'Linho Square 93': 0.575, 'Bouclê Natural 94': 1.25, 'Linho Cru 97': 3.2, 'Linho da cúpula': 0.75 })[k] || 1,
  tipo: k => /^Boucl/.test(k) ? 'boucle' : 'linhoKF',
  amostras: { 'Castanho': '2026/12/produto/43041/mdl-madeira-castanho.jpg', 'Nogueira': '2026/12/produto/43043/mdl-madeira-nogueira.jpg', 'Preto': '2026/12/produto/43044/mdl-madeira-preto.jpg', 'Dourado': '2026/12/produto/43261/mdl-metal-dourado.jpg', 'Metal Preto': '2026/12/produto/43262/mdl-metal-preto.jpg' },
  linhas: [['Tecidos da cúpula', ['Linho Square 93', 'Bouclê Natural 94', 'Linho Cru 97']]],
  mini: { arquivo: 'mdl/tecidos-mini.jpg', colunas: 4, linhas: 1, ordem: ['linho-square-93', 'boucle-natural-94', 'linho-cru-97', 'linho-da-cupula'] },
  // madeira: [nome igual à opção do site, cor da bolinha, textura em mdl/madeiras]
  madeiras: [['Castanho', '#946B3F', 'castanho.jpg'], ['Nogueira', '#8E6F62', 'nogueira.jpg'], ['Preto', '#181818', 'preto.jpg']],
  telas: [['—', 'x.jpg']],
  // metal: [nome igual à opção do site, cor média da amostra, , , chave da amostra]
  metais: [['Dourado', '#B29270'], ['Preto', '#101010', , , 'Metal Preto']]
};
