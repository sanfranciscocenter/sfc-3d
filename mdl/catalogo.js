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
  // lote: Orion 84 (diagonal de 1,32 mm) e Tela Sintética 87 (malha de 2,2 mm) medidos no Abajur Ânfora e no Pendente Zabumba; Cru 83 é a mesma trama do 97; Areia 89 no Abajur Alambique; Preto 80, Natural 88 e Robust 92 estimados (sem foto em que a trama apareça)
  escala: k => ({ 'Linho Square 93': 0.575, 'Bouclê Natural 94': 1.25, 'Linho Cru 97': 3.2, 'Linho da cúpula': 0.75, 'Linho Preto 80': 3.27, 'Linho Cru 83': 3.2, 'Linho Orion 84': 3.27, 'Bouclê Natural 88': 1.25, 'Bouclê Areia 89': 1.18, 'Linho Robust 92': 2.08, 'Tela Sintética 87': 5.68 })[k] || 1,
  // tela vazada: PNG com os furos transparentes (cerca de 13% de área aberta na amostra); alfa = quanto o fio cobre
  vazada: { 'Tela Sintética 87': { png: 'tela-sintetica-87-', alfa: 0.79, ganho: [1, 0.945, 0.895] } },
  tipo: k => /^Boucl/.test(k) ? 'boucle' : 'linhoKF',
  amostras: { 'Castanho': '2026/12/produto/43041/mdl-madeira-castanho.jpg', 'Nogueira': '2026/12/produto/43043/mdl-madeira-nogueira.jpg', 'Preto': '2026/12/produto/43044/mdl-madeira-preto.jpg', 'Dourado': '2026/12/produto/43261/mdl-metal-dourado.jpg', 'Metal Preto': '2026/12/produto/43262/mdl-metal-preto.jpg',
    'Imbuia': '2026/12/produto/43042/mdl-madeira-imbuia.jpg', 'Champagne': '2026/12/produto/43260/mdl-metal-champagne.jpg', 'Titânio': '2026/12/produto/43396/mdl-metal-titanio.jpg', 'Metal Branco': '2026/12/produto/43397/mdl-metal-branco.jpg', 'Cobre': '2026/12/produto/43398/mdl-metal-cobre.jpg',
    'Vidro Cristal': '2026/12/produto/43264/mdl-vidro-piastra-cristal-94.jpg', 'Vidro Âmbar': '2026/12/produto/43265/mdl-vidro-piastra-ambar-89.jpg',
    'Base preta e metal preto': '2026/12/produto/43271/mdl-base-preto-metal-preto.jpg', 'Base castanho e metal dourado': '2026/12/produto/43272/mdl-base-castanho-metal-dourado.jpg', 'Base castanho e metal champagne': '2026/12/produto/43273/mdl-base-castanho-metal-champagne.jpg', 'Base nogueira e metal dourado': '2026/12/produto/43274/mdl-base-nogueira-metal-dourado.jpg', 'Base nogueira e metal champagne': '2026/12/produto/43275/mdl-base-nogueira-metal-champagne.jpg' },
  linhas: [['Tecidos da cúpula', ['Linho Square 93', 'Bouclê Natural 94', 'Linho Cru 97']]],
  mini: { arquivo: 'mdl/tecidos-mini.jpg', colunas: 4, linhas: 3, ordem: ['linho-square-93', 'boucle-natural-94', 'linho-cru-97', 'linho-da-cupula', 'linho-preto-80', 'linho-cru-83', 'linho-orion-84', 'boucle-natural-88', 'boucle-areia-89', 'linho-robust-92', 'tela-sintetica-87'] },
  // madeira: [nome igual à opção do site, cor da bolinha, textura em mdl/madeiras]
  madeiras: [['Castanho', '#946B3F', 'castanho.jpg'], ['Imbuia', '#4B322B', 'imbuia.jpg'], ['Nogueira', '#8E6F62', 'nogueira.jpg'], ['Preto', '#181818', 'preto.jpg'],
    ['Base preta e metal preto', '#181818', 'preto.jpg'], ['Base castanho e metal dourado', '#946B3F', 'castanho.jpg'], ['Base castanho e metal champagne', '#946B3F', 'castanho.jpg'], ['Base nogueira e metal dourado', '#8E6F62', 'nogueira.jpg'], ['Base nogueira e metal champagne', '#8E6F62', 'nogueira.jpg']],
  telas: [['—', 'x.jpg']],
  // metal: [nome igual à opção do site, cor média da amostra, , , chave da amostra]
  metais: [['Dourado', '#B29270'], ['Preto', '#101010', , , 'Metal Preto'], ['Champagne', '#B6ABA2'], ['Cobre', '#AD6251'], ['Branco', '#E7E7E7', , , 'Metal Branco'], ['Titânio', '#807A77']]
};
