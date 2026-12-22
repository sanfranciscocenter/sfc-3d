// Catálogo da marca AJ para o configurador (mesmo formato de kf/catalogo.js e sv/catalogo.js). T-266, 22/12/2026.
// Tecidos: texto exato das opções de "Escolha o tecido (AJ):"; arquivo aj/tecidos/<código em minúsculas>.jpg, feito da amostra do próprio anúncio.
// Linhas de preço = derivação 208 (Essencial, Standard, Premium), na mesma divisão que o anúncio usa.
const lista = (s) => s.split('|');
export const AJ = {
  pasta: 'aj',
  selTecido: 'Escolha o tecido (AJ):',
  cod: v => String(v || '').trim().split(' ')[0].toLowerCase(),
  tipo: k => /Boucl/.test(k) ? 'boucle' : /^T4\d\d /.test(k) ? 'couroFosco' : /Camurça|Veludo/.test(k) ? 'camurca' : /Linho/.test(k) ? 'linhoKF' : 'medio',
  escala: () => 1,
  tile: 0.12, tileCouro: 0.12, telaTile: 0.054,   // lado real da textura, em metros (estimado; a amostra não tem escala)
  linhas: [
    ['Essencial', lista('T37 Linho Chuva|T38 Linho Aqua|T39 Linho Creme|T43 Linho Capim|T55 Linho Neve|T59 Lã Mostarda|T60 Lã Prata|T63 Bouclê Cinza|T64 Bouclê Castor|T65 Bouclê Marrom|T66 Linho Trigo|T67 Linho Cru|T68 Linho Areia|T69 Linho Verde|T1968 Tricô Cru|T1969 Tricô Castor|T1970 Tricô Azul|T1971 Tricô Cobre|T1975 Tricô Verde|T1979 Linho Bege|T1980 Linho Cinza|T1981 Linho Verde Oliva')],
    ['Standard', lista('T44 Linho Palha Gengibre|T45 Linho Palha Oliva|T46 Linho Palha Natural|T47 Flamê Gelo|T48 Lã Mármore|T49 Lã Cobre|T54 Flamê Castor|T61 Bouclê Cru|T62 Bouclê Bege|T74 Linho Comman Bege|T79 Bouclê Boss Ocre|T80 Bouclê Cristal|T1976 Canelado Bege|T407 Couríss. Kansas Caramelo|T409 Couríssimo Neruda Bege|T410 Couríssimo Neruda Cinza|T411 Couríss. Neruda Caramelo|T412 Couríssimo Neruda Verde|T413 Couríssimo Neruda Preto')],
    ['Premium', lista('T2000 Super Bouclê|T2001 Tricô Premium Granizo|T2002 Tricô Premium Pêssego|T2005 Mescla Ártico|T2011 Linho Flamê Natural|T2016 Bouclê Evian Granizo|T2019 Tricô Premium Algodão|T2020 Tricô Green|T2021 Veludo Nobre Bege|T2024 Tricô Petra|T2025 Camurça Bege|T2026 Camurça Caramelo|T2027 Camurça Verde|T2028 Bouclê Bege|T2029 Linho Natural Mescla|T2030 Linho Natural Mousse|T2031 Linho Fole|T2032 Linho Route|T2034 Linho Euro Cinza|T2035 Bouclê Branco|T2036 Bouclê Moss')]
  ],
  mini: { arquivo: 'aj/tecidos-mini.jpg', colunas: 10, linhas: 7, ordem: 't37,t38,t39,t43,t55,t59,t60,t63,t64,t65,t66,t67,t68,t69,t1968,t1969,t1970,t1971,t1975,t1979,t1980,t1981,t44,t45,t46,t47,t48,t49,t54,t61,t62,t74,t79,t80,t1976,t407,t409,t410,t411,t412,t413,t2000,t2001,t2002,t2005,t2011,t2016,t2019,t2020,t2021,t2024,t2025,t2026,t2027,t2028,t2029,t2030,t2031,t2032,t2034,t2035,t2036'.split(',') },
  // madeira: [nome igual à opção de "Escolha a madeira (AJ):", cor da bolinha, textura em aj/madeiras]. Cada produto diz os tons que o anúncio oferece em `madeiras`
  madeiras: [
    ['Natural', '#EAC7A2', 'natural.jpg'], ['Mel', '#916731', 'mel.jpg'], ['Castanho', '#886744', 'castanho.jpg'], ['Preto', '#1A1A1A', 'preto.jpg'],
    ['Off White', '#FFFEFA', 'off-white.jpg'], ['Concreto', '#545454', 'concreto.jpg'], ['Carvalho Mel Castanho', '#A25713', 'carvalho.jpg']
  ],
  // tela: nenhum anúncio desta marca tem escolha de tela; a lista existe porque o formato pede (textura de pivot/palhas-v2)
  telas: [['Tela natural', 'pn01-natural.png']],
  tituloTela: 'Tela ', artigoTela: 'a tela',
  // metal: [nome igual à opção de "Escolha o metal (AJ):", cor média da amostra do anúncio]
  metais: [['Preto Fosco', '#242424'], ['Champagne', '#BABCC5'], ['Gold', '#A39D91'], ['Rose Gold', '#AA6B54'], ['Concreto', '#6E6E6E']]
};
