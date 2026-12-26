// Catálogo da marca Seiva para o configurador (mesmo formato de kf/catalogo.js e mcb/catalogo.js). T-264, 22/12/2026.
// Tecidos: texto exato das opções de "Escolha o tecido (SV):" (166A, 44B…); arquivo sv/tecidos/<código em minúsculas>.jpg,
// feito da amostra do próprio anúncio (recorte sem a etiqueta). Preço único: sem linha de tecido (semLinha).
const lista = (s) => s.split('|');
export const SV = {
  pasta: 'sv',
  selTecido: 'Escolha o tecido (SV):',
  semLinha: true,
  cod: v => String(v || '').trim().toLowerCase(),
  tipo: k => /^(22B|133B|155B)$/.test(k) ? 'couroFosco' : /^(137A|165A)$/.test(k) ? 'boucle' : 'linhoKF',
  tile: 0.10, tileCouro: 0.10, telaTile: 0.054,   // lado real da textura, em metros (estimado; a amostra não tem escala)
  linhas: [
    ['Tecidos', lista('166A|165A|164A|163A|160A|159A|154A|150A|137A|136A|135A|115A|108A|71A|157B|152B|132B|104B|47B|44B|156B|155B|133B|22B')]
  ],
  mini: { arquivo: 'sv/tecidos-mini.jpg', colunas: 8, linhas: 3, ordem: '166a,165a,164a,163a,160a,159a,154a,150a,137a,136a,135a,115a,108a,71a,157b,152b,132b,104b,47b,44b,156b,155b,133b,22b'.split(',') },
  // madeira: [nome igual à opção do site, cor da bolinha, textura em sv/madeiras]. Os anúncios usam três listas:
  // "Escolha a madeira (SV3):" Champagne/Castanho/Preto · "(SV2):" Champagne/Castanho · "(SV):" Lam. … e Laca … — cada produto diz a sua em `madeiras`
  madeiras: [
    ['Champagne', '#986E44', 'champagne.jpg'], ['Castanho', '#58382A', 'castanho.jpg'], ['Preto', '#1E1D1C', 'preto.jpg'],
    ['Lam. Champagne', '#986E44', 'champagne.jpg'], ['Lam. Castanho', '#58382A', 'castanho.jpg'], ['Lam. Preto', '#1E1D1C', 'preto.jpg'],
    ['Laca Branco', '#F0EFEB', 'laca-branco.jpg'], ['Laca Offwhite', '#E3DDD2', 'laca-offwhite.jpg'],
    // "Escolha o acabamento (SV):" (T-279): madeira e metal na mesma opção; o metal de cada uma está em metalDaMadeira, no alma/produtos.js
    ['Champagne + Metal Dourado', '#986E44', 'champagne.jpg'], ['Preto + Metal Preto', '#1E1D1C', 'preto.jpg']
  ],
  // tela natural do encosto (Cadeira Verônica): textura com transparência de pivot/palhas-v2; o anúncio não tem escolha de tela
  telas: [['Tela natural', 'pn01-natural.png']],
  tituloTela: 'Tela ', artigoTela: 'a tela',
  // metal: [nome igual à opção de "Escolha o metal (SV):", cor]
  metais: [['Dourado', '#B3966A'], ['Preto', '#1C1C1C']]
};
