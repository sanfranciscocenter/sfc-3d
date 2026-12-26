// Catálogo da Velluto para o configurador (mesmo formato de kf/catalogo.js e bur/catalogo.js).
// Tecidos: texto exato das opções de "Escolha o tecido (VEL):". O número no fim é o código e dá o arquivo vel/tecidos/<código>.jpg;
// os couros naturais não têm número no nome e usam 501 a 510, na ordem da lista.
// Linhas (derivação 208): Essencial = 1xx, Standard = 2xx, Premium = 3xx, Exclusivo = 4xx, Couro legítimo = couro natural.
// Fotos: miolo de cada amostra do anúncio (sem a lupa), nivelado e com as bordas fundidas para repetir sem emenda.
const lista = s => s.split(';').map(x => x.trim());
const COUROS = lista('Couro natural Camel vintage;Couro natural Caramelo vintage;Couro natural Café vintage;Couro natural Grafite vintage;Couro natural Preto vintage;Couro natural Bege vintage;Couro natural Bege fosco;Couro natural Caramelo fosco;Couro natural Marrom fosco;Couro natural Preto fosco');
// Tecidos de capa: texto exato das opções de "Escolha o tecido de capa (VEL):" (sofás e pufes de capa). Arquivos vel/tecidos/c501.jpg a c508.jpg
// (501 a 510 já são os couros naturais). Não entram em `linhas`: o produto de capa traz a lista própria em alma/produtos.js.
const CAPA = lista('Sarja 501;Sarja 502;Linho 503;Sarja 504;Sarja 505;Linho 506;Lona 507;Lona 508');

export const VEL = {
  pasta: 'vel',
  selTecido: 'Escolha o tecido (VEL):',
  cod: v => { const i = COUROS.indexOf(v); return i >= 0 ? String(501 + i) : CAPA.includes(v) ? 'c' + v.slice(-3) : (/(\d{3})\s*$/.exec(v) || [])[1]; },
  tipo: k => /^Boucl/.test(k) ? 'boucle' : /^(Veludo|Camur|Toque)/.test(k) ? 'camurca' : /^Couro/.test(k) ? 'couroFosco' : 'linhoKF',
  tile: 0.12, tileCouro: 0.12, fator: 0.64,   // fator: escurece a cor do tecido para o 3D sair no tom da amostra (a luz do estúdio clareia)
    // lado real da textura, em metros (estimado; a amostra não traz escala)
  linhas: [
    ['Essencial', lista('Linho 101;Linho 102;Veludo 103;Veludo 104;Linho 105;Linho 106;Linho 107;Linho 108;Veludo 109;Veludo 110;Veludo 111;Linho 112;Linho 113;Linho 114;Linho 115;Linho 116')],
    ['Standard', lista('Linho 201;Linho 202;Linho 203;Couro ecológico 204;Couro ecológico 205;Couro ecológico 206;Couro ecológico 207;Couro ecológico 208;Couro ecológico 209;Texturizado 210;Texturizado 211;Texturizado 212;Bouclê 213;Bouclê 214;Linho 215;Bouclê 216;Bouclê 217;Bouclê 218;Bouclê 219;Bouclê 220;Bouclê 221;Bouclê 222;Bouclê 223;Toque pêssego 224;Toque pêssego 225;Toque pêssego 226;Toque pêssego 227')],
    ['Premium', lista('Veludo 301;Veludo 302;Veludo 303;Veludo 304;Veludo 305;Veludo 306;Linho 307;Linho 308;Linho 309;Bouclê 310;Bouclê 311;Camurça 312;Camurça 313;Camurça 314;Camurça 315;Camurça 316;Linho 317;Linho 318;Linho 319;Veludo 320;Veludo 321;Veludo 322')],
    ['Exclusivo', lista('Lona 401;Lona 402;Bouclê 403;Bouclê 404;Veludo 405;Veludo 406;Bouclê 407;Bouclê 408')],
    ['Couro legítimo', COUROS]
  ],
  mini: { arquivo: 'vel/tecidos-mini2.jpg', colunas: 12, linhas: 8, ordem: '101,102,103,104,105,106,107,108,109,110,111,112,113,114,115,116,201,202,203,204,205,206,207,208,209,210,211,212,213,214,215,216,217,218,219,220,221,222,223,224,225,226,227,301,302,303,304,305,306,307,308,309,310,311,312,313,314,315,316,317,318,319,320,321,322,401,402,403,404,405,406,407,408,501,502,503,504,505,506,507,508,509,510,-,c501,c502,c503,c504,c505,c506,c507,c508'.split(',') },
  // pés: o anúncio não tem escolha de madeira nem de metal
  madeiras: [['Padrão', '#6B4A36', '../kf/madeiras/imbuia.jpg'],
    ['Lâmina natural', '#C0936A', 'lamina.jpg', { esp: 'lamina', valor: 'Natural' }]],   // T-284: mesas em lâmina única (tom medido nas fotos)
  especies: { lamina: { linha: '', sel: '' } },
  madPainel: { pasta: 'painel', larg: 1.2, comp: 1.8, relevo: 0.8, fora: /^vel-(?!mesa)/ },   // só as mesas usam a textura longa
  metais: []
};
