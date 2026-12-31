/* San Francisco Center · Configurador 3D
   Carregador que roda na página do produto: põe o botão "Personalize em 3D" sobre a foto,
   abre o pop-up e, ao confirmar, marca na página a madeira, a palha, o tecido e a linha escolhidos.
   Só age nos produtos listados em PRODUTOS. O 3D só é baixado quando o cliente clica. */
(() => {
  if (window.__sfc3d) return; window.__sfc3d = true;

  const BASE = 'https://sanfranciscocenter.github.io/sfc-3d/';
  const ORIGEM = 'https://sanfranciscocenter.github.io';
  // caminho da página do produto -> página do configurador e nome exato de cada personalização
  const PRODUTOS = {
    '/cadeira-pivot': {
      pagina: 'pivot.html', params: 'enc=palha', derivacao: 208,
      sel: { madeira: 'Escolha a madeira (AL):', tela: 'Escolha a tela (AL):', acabamento: 'Escolha o acabamento (CRN):' }
    },
    // mesmo modelo, anúncio separado: só encosto estofado (não tem a personalização de tela)
    '/cadeira-pivot-encosto-estofado': {
      pagina: 'pivot.html', params: 'enc=estofado', derivacao: 208,
      sel: { madeira: 'Escolha a madeira (AL):', acabamento: 'Escolha o acabamento (CRN):' }
    },
    // configurador genérico (produto.html?p=<chave>); sem derivacao = produto sem linhas de tecido
    '/cadeira-cassa': {
      pagina: 'produto.html', params: 'p=cassa-cadeira', derivacao: 208,
      sel: { madeira: 'Escolha a madeira (AL):', acabamento: 'Escolha o acabamento (CRN):' }
    },
    '/banqueta-cassa': {
      pagina: 'produto.html', params: 'p=cassa-banqueta', derivacao: 208,
      sel: { madeira: 'Escolha a madeira (AL):', acabamento: 'Escolha o acabamento (CRN):' }
    },
    '/cadeira-origami': {
      pagina: 'produto.html', params: 'p=origami-cadeira', derivacao: 208,
      sel: { madeira: 'Escolha a madeira (AL):', acabamento: 'Escolha o acabamento (CRN):' }
    },
    '/cadeira-origami-assento-em-palha': {
      pagina: 'produto.html', params: 'p=origami-cadeira-palha', derivacao: 208,
      sel: { madeira: 'Escolha a madeira (AL):', tela: 'Escolha a tela (AL):', acabamento: 'Escolha o acabamento (CRN):' }
    },
    '/banqueta-origami': {
      pagina: 'produto.html', params: 'p=origami-banqueta', derivacao: 208,
      sel: { madeira: 'Escolha a madeira (AL):', acabamento: 'Escolha o acabamento (CRN):' }
    },
    '/cadeira-mestre': {
      pagina: 'produto.html', params: 'p=mestre-cadeira', derivacao: 208,
      sel: { madeira: 'Escolha a madeira (AL):', acabamento: 'Escolha o acabamento (CRN):' }
    },
    '/cadeira-maracaja': {
      pagina: 'produto.html', params: 'p=maracaja-cadeira', derivacao: 208,
      sel: { madeira: 'Escolha a madeira (AL):', tela: 'Escolha a tela (AL):', acabamento: 'Escolha o acabamento (CRN):' }
    },
    // KF Mobiliário: tecido + metal (ou madeira) + tamanho (derivação 181, cartões .sfc-tamc)
    '/sofa-portos': {
      pagina: 'produto.html', params: 'p=kf-portos-sofa', derivacao: 208, tamanho: 181,
      sel: { acabamento: 'Escolha o tecido (KF):', metal: 'Escolha o metal (KF)' }
    },
    '/poltrona-flow-kf-polflow': {
      pagina: 'produto.html', params: 'p=kf-flow-poltrona', derivacao: 208,
      sel: { acabamento: 'Escolha o tecido (KF):', madeira: 'Escolha a madeira (KF):' }
    },
    // KF: poltronas ativadas em 16/11/2026 (T-136). A Base tem base em lâmina de cinamomo (personalização 85)
    '/poltrona-base': { pagina: 'produto.html', params: 'p=kf-base-poltrona', derivacao: 208, sel: { acabamento: 'Escolha o tecido (KF):', madeira: 'Escolha a lâmina de cinamomo (KF):' } },
    '/poltrona-e-puff-paturi': { pagina: 'produto.html', params: 'p=kf-paturi-poltrona-puff', derivacao: 208, sel: { acabamento: 'Escolha o tecido (KF):', metal: 'Escolha o metal (KF)' } },
    '/poltrona-e-puff-isa': { pagina: 'produto.html', params: 'p=kf-isa-puff', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):' } },
    '/poltrona-paturi': { pagina: 'produto.html', params: 'p=kf-paturi-poltrona', derivacao: 208, sel: { acabamento: 'Escolha o tecido (KF):', metal: 'Escolha o metal (KF)' } },
    '/poltrona-isa': { pagina: 'produto.html', params: 'p=kf-isa', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):' } },
    '/poltrona-giz': { pagina: 'produto.html', params: 'p=kf-giz', derivacao: 208, sel: { acabamento: 'Escolha o tecido (KF):', metal: 'Escolha o metal (KF)' } },
    '/poltrona-rio': { pagina: 'produto.html', params: 'p=kf-rio', derivacao: 208, sel: { acabamento: 'Escolha o tecido (KF):', metal: 'Escolha o metal (KF)' } },
    // KF: sofás com tamanho (derivação 181) — ligados em 13/11/2026 a pedido de Matheus
    '/sofa-celine-com-chaise': { pagina: 'produto.html', params: 'p=kf-celine', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):', metal: 'Escolha o metal (KF)' } },
    '/sofa-retratil-sollo': { pagina: 'produto.html', params: 'p=kf-sollo', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):' } },
    '/sofa-retratil-orion': { pagina: 'produto.html', params: 'p=kf-orion', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):' } },
    '/sofa-less': { pagina: 'produto.html', params: 'p=kf-less', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):', metal: 'Escolha o metal (KF)' } },
    '/sofa-gaia': { pagina: 'produto.html', params: 'p=kf-gaia', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):', metal: 'Escolha o metal (KF)' } },
    '/sofa-soul-com-chaise': { pagina: 'produto.html', params: 'p=kf-soul', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):' } },
    '/sofa-nina-com-chaise': { pagina: 'produto.html', params: 'p=kf-nina', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):' } },
    '/sofa-otto-organico': { pagina: 'produto.html', params: 'p=kf-otto', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):' } },
    // Litoral (T-132): linha de preço na derivação 208; tecido, madeira e tela de ratan são personalizações (LG)
    '/cadeira-enseada-estofada-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-enseada-estofada', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/cadeira-enseada-ratan-aberto-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-enseada-ratan', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):', tela: 'Escolha a tela de ratan (LG):' } },
    '/cadeira-geriba-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-geriba', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/cadeira-tucuns-estofada-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-tucuns-estofada', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/cadeira-tucuns-madeira-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-tucuns-madeira', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/cadeira-tucuns-ratan-aberto-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-tucuns-ratan', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):', tela: 'Escolha a tela de ratan (LG):' } },
    '/cadeira-conchas-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-conchas', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/cadeira-itamambuca-ratan-aberto-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-itamambuca-ratan', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):', tela: 'Escolha a tela de ratan (LG):' } },
    '/cadeira-arpoador-estofada-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-arpoador-estofada', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/cadeira-arpoador-madeira-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-arpoador-madeira', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/cadeira-guarau-estofada-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-guarau-estofada', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/cadeira-guarau-madeira-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-guarau-madeira', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/cadeira-maragogi-ratan-aberto-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-maragogi-ratan', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):', tela: 'Escolha a tela de ratan (LG):' } },
    '/cadeira-caioba-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-caioba', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/cadeira-trindade-ratan-aberto-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-trindade-ratan', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):', tela: 'Escolha a tela de ratan (LG):' } },
    '/cadeira-tabatinga-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-tabatinga', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/cadeira-imbe-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-imbe', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/cadeira-leblon-estofada-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-leblon', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/cadeira-ipanema-estofada-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-ipanema-estofada', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/cadeira-caraiva-estofada-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-caraiva', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/cadeira-garopaba-estofada-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-garopaba-estofada', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/banquetatucunslaminada-essencial': { pagina: 'produto.html', params: 'p=lit-banqueta-tucuns-laminada', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/banquetatucunsrattan-essencial': { pagina: 'produto.html', params: 'p=lit-banqueta-tucuns-rattan', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):', tela: 'Escolha a tela de ratan (LG):' } },
    '/banquetaenseadarattan-essencial': { pagina: 'produto.html', params: 'p=lit-banqueta-enseada-rattan', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):', tela: 'Escolha a tela de ratan (LG):' } },
    '/banquetagaropabaestofada-essencial': { pagina: 'produto.html', params: 'p=lit-banqueta-garopaba-estofada', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/banquetagaropabarattan-essencial': { pagina: 'produto.html', params: 'p=lit-banqueta-garopaba-rattan', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):', tela: 'Escolha a tela de ratan (LG):' } },
    '/banquetaipanemaestofada-essencial': { pagina: 'produto.html', params: 'p=lit-banqueta-ipanema-estofada', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/banquetaitamambucarattan-essencial': { pagina: 'produto.html', params: 'p=lit-banqueta-itamambuca-rattan', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):', tela: 'Escolha a tela de ratan (LG):' } },
    '/banquetaarpoadorlaminada-essencial': { pagina: 'produto.html', params: 'p=lit-banqueta-arpoador-laminada', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/banco-camboinhas-com-ratan-essencial': { pagina: 'produto.html', params: 'p=lit-banco-camboinhas-ratan', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):', tela: 'Escolha a tela de ratan (LG):' } },
    // Ancezki (15/11/2026): linha do tecido na derivação 208; madeira maciça, lâmina e cor do metal como personalização
    '/cadeira-moa': { pagina: 'produto.html', params: 'p=anc-cadeira-moa', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a madeira (ANC):' } },
    '/cadeira-emy': { pagina: 'produto.html', params: 'p=anc-cadeira-emy', derivacao: 208, semPreco: true, sel: { acabamento: 'Escolha o tecido (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-hug': { pagina: 'produto.html', params: 'p=anc-poltrona-hug', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-hana': { pagina: 'produto.html', params: 'p=anc-poltrona-hana', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):' } },
    '/banqueta-hellenia': { pagina: 'produto.html', params: 'p=anc-banqueta-hellenia', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-geo': { pagina: 'produto.html', params: 'p=anc-poltrona-geo', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):' } },
    '/poltrona-need': { pagina: 'produto.html', params: 'p=anc-poltrona-need', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):' } },
    '/poltrona-aloe': { pagina: 'produto.html', params: 'p=anc-poltrona-aloe', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):' } },
    '/banqueta-revea': { pagina: 'produto.html', params: 'p=anc-banqueta-revea', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-revea-media': { pagina: 'produto.html', params: 'p=anc-poltrona-revea-media', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-assai': { pagina: 'produto.html', params: 'p=anc-poltrona-assai', derivacao: 208, semPreco: true, sel: { acabamento: 'Escolha o tecido (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-hellenia-compacta': { pagina: 'produto.html', params: 'p=anc-poltrona-hellenia-compacta', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-moon': { pagina: 'produto.html', params: 'p=anc-poltrona-moon', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):' } },
    '/poltrona-franti': { pagina: 'produto.html', params: 'p=anc-poltrona-franti', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a madeira (ANC):' } },
    '/puff-veluti': { pagina: 'produto.html', params: 'p=anc-puff-veluti', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):' } },
    '/poltrona-stella': { pagina: 'produto.html', params: 'p=anc-poltrona-stella', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/puff-stella': { pagina: 'produto.html', params: 'p=anc-puff-stella', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-guyra-lamina': { pagina: 'produto.html', params: 'p=anc-poltrona-guyra-lamina', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-guyra-estofada': { pagina: 'produto.html', params: 'p=anc-poltrona-guyra-estofada', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-andorinha': { pagina: 'produto.html', params: 'p=anc-poltrona-andorinha', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-lea': { pagina: 'produto.html', params: 'p=anc-poltrona-lea', derivacao: 208, semPreco: true, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/cadeira-de-escritorio-istmo-ancezki': { pagina: 'produto.html', params: 'p=anc-cadeira-de-escritorio-istmo', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/puff-ginko': { pagina: 'produto.html', params: 'p=anc-puff-ginko', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):' } },
    '/mesa-lateral-ginko': { pagina: 'produto.html', params: 'p=anc-mesa-lateral-ginko', sel: { madeira: 'Escolha a lâmina (ANC):' } },
    '/mesa-lateral-zen': { pagina: 'produto.html', params: 'p=anc-mesa-lateral-zen', sel: { madeira: 'Escolha a madeira (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/mesa-lateral-luma': { pagina: 'produto.html', params: 'p=anc-mesa-lateral-luma', sel: { madeira: 'Escolha a madeira (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/carrinho-bar-aruna': { pagina: 'produto.html', params: 'p=anc-carrinho-bar-aruna', sel: { madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/abajur-pax': { pagina: 'produto.html', params: 'p=anc-luminaria-pax', sel: { madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    // luminárias com cúpula: a "laca ou pintura" fica só na página (o 3D não troca)
    '/abajur-aura': { pagina: 'produto.html', params: 'p=anc-luminaria-aura', sel: { madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/abajur-ginko': { pagina: 'produto.html', params: 'p=anc-luminaria-ginko', derivacao: 212, sel: { madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):', laca: 'Escolha a laca ou pintura (ANC):' } },
    '/abajur-aster': { pagina: 'produto.html', params: 'p=anc-luminaria-aster', derivacao: 212, sel: { madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):', laca: 'Escolha a laca ou pintura (ANC):' } },
    '/abajur-ada': { pagina: 'produto.html', params: 'p=anc-luminaria-ada', derivacao: 212, sel: { madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):', laca: 'Escolha a laca ou pintura (ANC):' } },
    '/abajur-neg': { pagina: 'produto.html', params: 'p=anc-luminaria-neg', derivacao: 212, sel: { madeira: 'Escolha a madeira (ANC):', metal: 'Escolha a cor do metal (ANC):', laca: 'Escolha a laca ou pintura (ANC):' } },
    // mesas Porte e Gole: Modelo (derivação 212, lista padrão do tema) + tamanho em cartão; o Modelo vai como "linha"
    '/mesa-lateral-porte-ancezki': { pagina: 'produto.html', params: 'p=anc-mesa-lateral-porte', derivacao: 212, cartoes: true, sel: { madeira: 'Escolha a lâmina (ANC):', laca: 'Escolha a laca ou pintura (ANC):' } },
    '/mesa-lateral-gole-ancezki': { pagina: 'produto.html', params: 'p=anc-mesa-lateral-gole', derivacao: 212, cartoes: true, sel: { metal: 'Escolha a cor do metal (ANC):' } },
    '/mesa-lateral-gio-ancezki': { pagina: 'produto.html', params: 'p=anc-mesa-lateral-gio', derivacao: 212, cartoes: true, sel: { acabamento: 'Escolha o revestimento da bandeja (ANC):', metal: 'Escolha a cor do metal (ANC):', laca: 'Escolha a laca ou pintura (ANC):' } },
    '/mesa-de-centro-gio-ancezki': { pagina: 'produto.html', params: 'p=anc-mesa-de-centro-gio', derivacao: 212, cartoes: true, sel: { acabamento: 'Escolha o revestimento da bandeja (ANC):', metal: 'Escolha a cor do metal (ANC):', laca: 'Escolha a laca ou pintura (ANC):' } },
    // blocos convertidos do Collada da fábrica (sem GLB no perfil)
    '/poltrona-deva': { pagina: 'produto.html', params: 'p=anc-poltrona-deva', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):' } },
    '/poltrona-alix': { pagina: 'produto.html', params: 'p=anc-poltrona-alix', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-ceres': { pagina: 'produto.html', params: 'p=anc-poltrona-ceres', derivacao: 208, semPreco: true, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-hellenia-media': { pagina: 'produto.html', params: 'p=anc-poltrona-hellenia-media', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-verena': { pagina: 'produto.html', params: 'p=anc-poltrona-verena', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):' } },
    '/puff-verena': { pagina: 'produto.html', params: 'p=anc-puff-verena', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):' } },
    '/poltrona-luna': { pagina: 'produto.html', params: 'p=anc-poltrona-luna', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):' } },
    // blocos do perfil do Asadesign Studio e de lojista da marca
    '/poltrona-alma1': { pagina: 'produto.html', params: 'p=anc-poltrona-alma', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-verbena': { pagina: 'produto.html', params: 'p=anc-poltrona-verbena', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-zest': { pagina: 'produto.html', params: 'p=anc-poltrona-zest', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):' } },
    '/cadeira-de-escritorio-lince-ancezki': { pagina: 'produto.html', params: 'p=anc-cadeira-de-escritorio-lince', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-cegonha': { pagina: 'produto.html', params: 'p=anc-poltrona-cegonha', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    // lote 8: blocos de lojistas da marca (conferidos com a foto)
    '/banco-carriola': { pagina: 'produto.html', params: 'p=anc-banco-carriola', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/banco-cord-01-lugar': { pagina: 'produto.html', params: 'p=anc-banco-cord-1', sel: { madeira: 'Escolha a madeira (ANC):' } },
    '/cadeira-ion': { pagina: 'produto.html', params: 'p=anc-cadeira-ion', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-raizes-lamina': { pagina: 'produto.html', params: 'p=anc-poltrona-raizes-lamina', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/banqueta-raizes-lamina': { pagina: 'produto.html', params: 'p=anc-banqueta-raizes-lamina', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/cadeira-raizes-lamina': { pagina: 'produto.html', params: 'p=anc-cadeira-raizes-lamina', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/cadeira-horus-sem-braco': { pagina: 'produto.html', params: 'p=anc-cadeira-horus-sem-braco', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a madeira (ANC):' } },
    '/cadeira-horus-com-braco': { pagina: 'produto.html', params: 'p=anc-cadeira-horus-com-braco', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a madeira (ANC):' } },
    '/cadeira-de-escritorio-ammie-ancezki': { pagina: 'produto.html', params: 'p=anc-cadeira-de-escritorio-ammie', derivacao: 208, semPreco: true, sel: { acabamento: 'Escolha o tecido (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/cadeira-de-escritorio-liz-ancezki': { pagina: 'produto.html', params: 'p=anc-cadeira-de-escritorio-liz', derivacao: 208, semPreco: true, sel: { acabamento: 'Escolha o tecido (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/cadeira-de-escritorio-liv-ancezki': { pagina: 'produto.html', params: 'p=anc-cadeira-de-escritorio-liv', derivacao: 208, semPreco: true, sel: { acabamento: 'Escolha o tecido (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/cadeira-de-escritorio-veneza-presidente-ancezki': { pagina: 'produto.html', params: 'p=anc-cadeira-de-escritorio-veneza-presidente', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):' } },
    '/cadeira-liz': { pagina: 'produto.html', params: 'p=anc-cadeira-liz', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/cadeira-suzi': { pagina: 'produto.html', params: 'p=anc-cadeira-suzi', derivacao: 208, semPreco: true, sel: { acabamento: 'Escolha o tecido (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/cadeira-de-escritorio-bosco-presidente-ancezki': { pagina: 'produto.html', params: 'p=anc-cadeira-de-escritorio-bosco-presidente', derivacao: 208, semPreco: true, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a madeira (ANC):' } },
    '/cadeira-de-escritorio-bosco-diretor-ancezki': { pagina: 'produto.html', params: 'p=anc-cadeira-de-escritorio-bosco-diretor', derivacao: 208, semPreco: true, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a madeira (ANC):' } },
    '/cadeira-de-escritorio-cedrus-ancezki': { pagina: 'produto.html', params: 'p=anc-cadeira-de-escritorio-cedrus', derivacao: 208, semPreco: true, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a madeira (ANC):' } },
    '/poltrona-bliss': { pagina: 'produto.html', params: 'p=anc-poltrona-bliss', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-bliss-plus': { pagina: 'produto.html', params: 'p=anc-poltrona-bliss-plus', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-caja': { pagina: 'produto.html', params: 'p=anc-poltrona-caja', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a madeira (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-carte': { pagina: 'produto.html', params: 'p=anc-poltrona-carte', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):' } },
    '/poltrona-emy': { pagina: 'produto.html', params: 'p=anc-poltrona-emy', derivacao: 208, semPreco: true, sel: { acabamento: 'Escolha o tecido (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-liora': { pagina: 'produto.html', params: 'p=anc-poltrona-liora', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-pariisi': { pagina: 'produto.html', params: 'p=anc-poltrona-pariisi', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-peg': { pagina: 'produto.html', params: 'p=anc-poltrona-peg', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-pequi': { pagina: 'produto.html', params: 'p=anc-poltrona-pequi', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):' } },
    '/poltrona-seiva': { pagina: 'produto.html', params: 'p=anc-poltrona-seiva', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-solar': { pagina: 'produto.html', params: 'p=anc-poltrona-solar', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):' } },
    '/poltrona-sting': { pagina: 'produto.html', params: 'p=anc-poltrona-sting', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a madeira (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/poltrona-umbra': { pagina: 'produto.html', params: 'p=anc-poltrona-umbra', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a madeira (ANC):' } },
    '/poltrona-yuna': { pagina: 'produto.html', params: 'p=anc-poltrona-yuna', derivacao: 208, sel: { acabamento: 'Escolha o tecido (ANC):', madeira: 'Escolha a lâmina (ANC):' } },
    '/mesa-lateral-tucano': { pagina: 'produto.html', params: 'p=anc-mesa-lateral-tucano', sel: { madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/mesa-centro-ramos-alta': { pagina: 'produto.html', params: 'p=anc-mesa-de-centro-ramos', cartoes: true, sel: { madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/mesa-lateral-franci-ancezki': { pagina: 'produto.html', params: 'p=anc-mesa-lateral-franci', derivacao: 212, cartoes: true, sel: { madeira: 'Escolha a lâmina (ANC):', metal: 'Escolha a cor do metal (ANC):' } },
    '/mesa-de-centro-porte-ancezki': { pagina: 'produto.html', params: 'p=anc-mesa-de-centro-porte', derivacao: 212, cartoes: true, sel: { madeira: 'Escolha a lâmina (ANC):', laca: 'Escolha a laca ou pintura (ANC):' } },
    '/mesa-centro-veluti': { pagina: 'produto.html', params: 'p=anc-mesa-de-centro-veluti', sel: { madeira: 'Escolha a lâmina (ANC):' } },
    '/poltrona-geriba-essencial': { pagina: 'produto.html', params: 'p=lit-poltrona-geriba', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/poltrona-prainha-essencial': { pagina: 'produto.html', params: 'p=lit-poltrona-prainha', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/puff-prainha-essencial': { pagina: 'produto.html', params: 'p=lit-puff-prainha', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/cadeira-ilhabela-ratan-aberto-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-ilhabela-ratan', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):', tela: 'Escolha a tela de ratan (LG):' } },
    '/cadeira-garopaba-ratan-aberto-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-garopaba-ratan', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):', tela: 'Escolha a tela de ratan (LG):' } },
    '/cadeira-taipu-ratan-aberto-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-taipu-ratan', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):', tela: 'Escolha a tela de ratan (LG):' } },
    '/cadeira-taipu-madeira-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-taipu-madeira', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/cadeira-taipu-estofada-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-taipu-estofada', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/cadeira-torres-laminada-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-torres-laminada', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/cadeira-torres-metalizada-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-torres-metalizada', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/cadeira-tramandai-estofada-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-tramandai-estofada', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/cadeira-tramandai-ratan-aberto-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-tramandai-ratan', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):', tela: 'Escolha a tela de ratan (LG):' } },
    '/cadeira-itacoatiara-estofada-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-itacoatiara-estofada', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/cadeira-itacoatiara-madeira-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-itacoatiara-madeira', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):' } },
    '/cadeira-itacoatiara-ratan-aberto-essencial': { pagina: 'produto.html', params: 'p=lit-cadeira-itacoatiara-ratan', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):', tela: 'Escolha a tela de ratan (LG):' } },
    '/poltrona-enseada-ratan-essencial': { pagina: 'produto.html', params: 'p=lit-poltrona-enseada-ratan', derivacao: 208, sel: { acabamento: 'Escolha o tecido (LG):', madeira: 'Escolha a madeira (LG):', tela: 'Escolha a tela de ratan (LG):' } },
    // Litoral, móveis em lâmina (T-132): o cartão de acabamento (derivação 211) e a lâmina (personalização 177) vêm da madeira escolhida no 3D
    '/carrinho-bar-geriba-unico': { pagina: 'produto.html', params: 'p=lit-carrinho-bar-geriba', sel: { madeira: 'Escolha a madeira (LG):' } },
    '/carrinho-bar-corumbau-laminado-cinamomo-carvalho': { pagina: 'produto.html', params: 'p=lit-carrinho-bar-corumbau', cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    '/bar-pero-laminado-cinamomo-carvalho': { pagina: 'produto.html', params: 'p=lit-bar-pero', cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    '/aparador-guaratuba-laminado-cinamomo-carvalho': { pagina: 'produto.html', params: 'p=lit-aparador-guaratuba', cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    '/aparador-itauna-laminado-cinamomo-carvalho': { pagina: 'produto.html', params: 'p=lit-aparador-itauna', cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    '/mesa-de-centro-boraceia-quadrada-laminado-cinamomo-carvalho': { pagina: 'produto.html', params: 'p=lit-mesa-de-centro-boraceia-quadrada', cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    '/mesa-de-centro-peruibe-laminado-cinamomo-carvalho': { pagina: 'produto.html', params: 'p=lit-mesa-de-centro-peruibe', cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    '/mesa-de-centro-prumirim-laminado-cinamomo-carvalho': { pagina: 'produto.html', params: 'p=lit-mesa-de-centro-prumirim', cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    '/sofa-table-corumbau-laminado-cinamomo-carvalho': { pagina: 'produto.html', params: 'p=lit-sofa-table-corumbau', cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    '/sofa-table-saquarema-vidro-fusing-laminado-cinamomo-carvalho': { pagina: 'produto.html', params: 'p=lit-sofa-table-saquarema', cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    // Litoral, mesas de jantar: tamanho pela largura (derivação 205) + cartão de acabamento + lâmina
    '/mesa-de-jantar-juquehy-laminada-laminado-cinamomo-carvalho-200': { pagina: 'produto.html', params: 'p=lit-mesa-de-jantar-juquehy-laminada', tamanho: 205, cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    '/mesa-de-jantar-juquehy-madeira-macica-laminado-cinamomo-carvalho-200': { pagina: 'produto.html', params: 'p=lit-mesa-de-jantar-juquehy-macica', tamanho: 205, cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    '/mesa-de-jantar-patacho-laminado-cinamomo-carvalho-180': { pagina: 'produto.html', params: 'p=lit-mesa-de-jantar-patacho', tamanho: 205, cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    '/mesa-de-jantar-prea-laminado-cinamomo-carvalho-160': { pagina: 'produto.html', params: 'p=lit-mesa-de-jantar-prea', tamanho: 205, cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    '/mesa-de-jantar-pipa-laminado-cinamomo-carvalho-220': { pagina: 'produto.html', params: 'p=lit-mesa-de-jantar-pipa', tamanho: 205, cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    '/mesa-de-jantar-guaeca-laminado-cinamomo-carvalho-220': { pagina: 'produto.html', params: 'p=lit-mesa-de-jantar-guaeca', tamanho: 205, cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    '/mesa-de-jantar-trancoso-laminado-cinamomo-carvalho-200': { pagina: 'produto.html', params: 'p=lit-mesa-de-jantar-trancoso', tamanho: 205, cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    '/mesa-de-jantar-ubatuba-laminado-cinamomo-carvalho-220': { pagina: 'produto.html', params: 'p=lit-mesa-de-jantar-ubatuba', tamanho: 205, cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    // Litoral, mesas com tamanho pelo nome do cartão (tamanhoNomes): sem "tamanho", o cartão de tamanho vai junto com o de acabamento
    '/mesa-de-jantar-taipu-laminado-cinamomo-carvalho-180x90': { pagina: 'produto.html', params: 'p=lit-mesa-de-jantar-taipu', cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    '/mesa-de-jantar-toque-base-preta-laminado-cinamomo-carvalho-160': { pagina: 'produto.html', params: 'p=lit-mesa-de-jantar-toque-base-preta', cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    '/mesa-de-jantar-caraiva-base-laminada-laminado-cinamomo-carvalho-160': { pagina: 'produto.html', params: 'p=lit-mesa-de-jantar-caraiva', cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    '/mesa-de-jantar-arpoador-laminado-cinamomo-carvalho-120': { pagina: 'produto.html', params: 'p=lit-mesa-de-jantar-arpoador', cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    '/mesa-de-jantar-itacare-redonda-laminado-cinamomo-carvalho-150': { pagina: 'produto.html', params: 'p=lit-mesa-de-jantar-itacare-redonda', cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    '/aparador-caraiva-laminado-cinamomo-carvalho-160': { pagina: 'produto.html', params: 'p=lit-aparador-caraiva', tamanho: 205, cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    '/buffet-caioba-com-ratan-laminado-cinamomo-carvalho-180': { pagina: 'produto.html', params: 'p=lit-buffet-caioba-ratan', tamanho: 205, cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):', tela: 'Escolha a tela de ratan (LG):' } },
    '/escrivaninha-itauna-laminado-cinamomo-carvalho-160': { pagina: 'produto.html', params: 'p=lit-escrivaninha-itauna', tamanho: 205, cartoes: true, sel: { madeira: 'Escolha a lâmina (LG):' } },
    '/sofa-bonno-kf-bonno': { pagina: 'produto.html', params: 'p=kf-bonno', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):', metal: 'Escolha o metal (KF)' } },
    '/sofa-oasis': { pagina: 'produto.html', params: 'p=kf-oasis', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):' } },
    '/sofa-orla': { pagina: 'produto.html', params: 'p=kf-orla', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):', madeira: 'Escolha a madeira (KF):' } },
    '/sofa-fluxo': { pagina: 'produto.html', params: 'p=kf-fluxo', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):' } },   // base rente ao piso: sem madeira aparente no 3D (o anúncio tem a escolha de madeira, 141)
    // Solenne (área externa, T-158): anúncios sem linha de preço por tecido (sem derivacao). Corda náutica entra como "tela".
    '/poltrona-agave': { pagina: 'produto.html', params: 'p=sol-poltrona-agave', sel: { acabamento: 'Escolha o tecido (SOL):', tela: 'Escolha a cor da corda (SOL):', metal: 'Escolha a cor do alumínio (SOL):' } },
    '/sofa-agave-2-lugares': { pagina: 'produto.html', params: 'p=sol-sofa-agave-2', sel: { acabamento: 'Escolha o tecido (SOL):', tela: 'Escolha a cor da corda (SOL):', metal: 'Escolha a cor do alumínio (SOL):' } },
    '/mesa-de-centro-agave': { pagina: 'produto.html', params: 'p=sol-mesa-centro-agave', sel: { metal: 'Escolha a cor do alumínio (SOL):' } },
    '/mesa-de-canto-agave': { pagina: 'produto.html', params: 'p=sol-mesa-canto-agave', sel: { metal: 'Escolha a cor do alumínio (SOL):' } },
    // Villa, Sirênia e Halo (26/11/2026): [url do anúncio, chave do modelo]
    ...Object.fromEntries([['poltrona-villa'], ['namoradeira-villa'], ['cadeira-villa-sem-almofada-de-assento', 'cadeira-villa'], ['cadeira-sirenia-com-bracos'], ['poltrona-sirenia'], ['sofa-sirenia'], ['balanco-halo'], ['cadeira-halo'], ['espreguicadeira-halo'], ['poltrona-halo']]
      .map(([u, k]) => ['/' + u, { pagina: 'produto.html', params: 'p=sol-' + (k || u), sel: { acabamento: 'Escolha o tecido (SOL):', tela: 'Escolha a cor da corda (SOL):', metal: 'Escolha a cor do alumínio (SOL):' } }])),
    // só alumínio volta para a página (a Espreguiçadeira Villa não tem corda no bloco; a almofada do 3D é só ilustrativa)
    ...Object.fromEntries(['espreguicadeira-villa', 'mesa-de-canto-sirenia'].map(u => ['/' + u, { pagina: 'produto.html', params: 'p=sol-' + u, sel: { metal: 'Escolha a cor do alumínio (SOL):' } }])),
    // Lote de 03/12/2026: cada lista leva só os seletores que o anúncio tem
    ...Object.fromEntries(['cadeira-sequoia', 'cadeira-sequoia-com-bracos', 'banqueta-sequoia', 'chaise-sequoia'].map(u => ['/' + u, { pagina: 'produto.html', params: 'p=sol-' + u, sel: { acabamento: 'Escolha o tecido (SOL):', tela: 'Escolha a cor da corda (SOL):', metal: 'Escolha a cor do alumínio (SOL):' } }])),
    ...Object.fromEntries(['cadeira-clara', 'banqueta-clara', 'cadeira-hera', 'banqueta-hera', 'espreguicadeira-hera'].map(u => ['/' + u, { pagina: 'produto.html', params: 'p=sol-' + u, sel: { tela: 'Escolha a cor da corda (SOL):', metal: 'Escolha a cor do alumínio (SOL):' } }])),
    ...Object.fromEntries(['cadeira-acucena', 'banqueta-acucena', 'espreguicadeira-acucena', 'poltrona-reclinavel-acucena', 'pufe-acucena'].map(u => ['/' + u, { pagina: 'produto.html', params: 'p=sol-' + u, sel: { tela: 'Escolha a cor da tela (SOL):', metal: 'Escolha a cor do alumínio (SOL):' } }])),
    ...Object.fromEntries(['cadeira-boulevard', 'banqueta-fixa-boulevard'].map(u => ['/' + u, { pagina: 'produto.html', params: 'p=sol-' + u, sel: { tela: 'Escolha a cor da fibra (SOL):', metal: 'Escolha a cor do alumínio (SOL):' } }])),
    '/banqueta-giratoria-boulevard': { pagina: 'produto.html', params: 'p=sol-banqueta-giratoria-boulevard', sel: { acabamento: 'Escolha o tecido (SOL):', tela: 'Escolha a cor da fibra (SOL):', metal: 'Escolha a cor do alumínio (SOL):' } },
    ...Object.fromEntries(['poltrona-insula-com-bracos', 'poltrona-insula-sem-bracos', 'poltrona-de-canto-insula'].map(u => ['/' + u, { pagina: 'produto.html', params: 'p=sol-' + u, sel: { acabamento: 'Escolha o tecido (SOL):', tela: 'Escolha a cor da corda (SOL):', metal: 'Escolha a cor do alumínio (SOL):' } }])),
    ...Object.fromEntries(['cadeira-terral', 'namoradeira-terroir', 'poltrona-terroir', 'poltrona-bromelia', 'balanco-fronde'].map(u => ['/' + u, { pagina: 'produto.html', params: 'p=sol-' + u, sel: { acabamento: 'Escolha o tecido (SOL):', tela: 'Escolha a cor da corda (SOL):', metal: 'Escolha a cor do alumínio (SOL):' } }])),
    ...Object.fromEntries(['pufe-alva', 'poltrona-alta-alva'].map(u => ['/' + u, { pagina: 'produto.html', params: 'p=sol-' + u, sel: { acabamento: 'Escolha o tecido (SOL):', tela: 'Escolha a cor da corda (SOL):', metal: 'Escolha a cor do alumínio (SOL):' } }])),
    ...Object.fromEntries(['mesa-de-centro-botanica', 'mesa-de-canto-botanica'].map(u => ['/' + u, { pagina: 'produto.html', params: 'p=sol-' + u, sel: { metal: 'Escolha a cor do alumínio (SOL):' } }])),
    ...Object.fromEntries(['cadeira-taiti', 'banqueta-terroir', 'cadeira-terroir', 'carrinho-de-cha-iris', 'poltrona-botanica'].map(u => ['/' + u, { pagina: 'produto.html', params: 'p=sol-' + u, sel: { tela: 'Escolha a cor da corda (SOL):', metal: 'Escolha a cor do alumínio (SOL):' } }])),
    ...Object.fromEntries(['poltrona-arace', 'pufe-arace'].map(u => ['/' + u, { pagina: 'produto.html', params: 'p=sol-' + u, sel: { acabamento: 'Escolha o tecido (SOL):', metal: 'Escolha a cor do alumínio (SOL):' } }])),
    '/mesa-de-apoio-vallee': { pagina: 'produto.html', params: 'p=sol-mesa-de-apoio-vallee', sel: { metal: 'Escolha a cor do alumínio (SOL):' } },
    ...Object.fromEntries(['sofa-de-canto-alexandria', 'sofa-alexandria-sem-braco'].map(u => ['/' + u, { pagina: 'produto.html', params: 'p=sol-' + u, sel: { acabamento: 'Escolha o tecido (SOL):', metal: 'Escolha a cor do alumínio (SOL):' } }])),
    '/namoradeira-insula': { pagina: 'produto.html', params: 'p=sol-namoradeira-insula', sel: { acabamento: 'Escolha o tecido (SOL):', tela: 'Escolha a cor da corda (SOL):', metal: 'Escolha a cor do alumínio (SOL):' } },
    // trama é a linha de preço (derivação 209, "Trama:"): corda náutica ou fibra sintética, cada uma com a sua lista de cor
    ...Object.fromEntries(['cadeira-marina', 'cadeira-marina-com-bracos', 'cadeira-serena', 'banqueta-serena', 'chaise-nuance', 'chaise-remanso'].map(u => ['/' + u + '-fibra-sintetica', { pagina: 'produto.html', params: 'p=sol-' + u, derivacao: 209, tramas: { 'Corda náutica': 'tela', 'Fibra sintética': 'telaFibra' }, sel: { tela: 'Escolha a cor da corda (SOL):', telaFibra: 'Escolha a cor da fibra (SOL):', metal: 'Escolha a cor do alumínio (SOL):' } }])),
    ...Object.fromEntries(['poltrona-pasargada', 'sofa-pasargada'].map(u => ['/' + u, { pagina: 'produto.html', params: 'p=sol-' + u, sel: { acabamento: 'Escolha o tecido (SOL):', tela: 'Escolha a cor da fibra (SOL):', metal: 'Escolha a cor do alumínio (SOL):' } }])),
    ...Object.fromEntries(['mesa-de-centro-pasargada', 'mesa-de-canto-pasargada'].map(u => ['/' + u, { pagina: 'produto.html', params: 'p=sol-' + u, sel: { tela: 'Escolha a cor da fibra (SOL):', metal: 'Escolha a cor do alumínio (SOL):' } }])),
    ...Object.fromEntries(['pufe-insula', 'daybed-alexandria', 'modulo-1-galeao', 'modulo-2-galeao', 'modulo-de-canto-galeao', 'sofa-galeao', 'daybed-galeao'].map(u => ['/' + u, { pagina: 'produto.html', params: 'p=sol-' + u, sel: { acabamento: 'Escolha o tecido (SOL):', metal: 'Escolha a cor do alumínio (SOL):' } }])),
    ...Object.fromEntries(['chaise-silhueta', 'poltrona-silhueta'].map(u => ['/' + u, { pagina: 'produto.html', params: 'p=sol-' + u, sel: { acabamento: 'Escolha o tecido (SOL):' } }])),   // toda estofada: o alumínio não aparece
    ...Object.fromEntries(['mesa-de-centro-cambuci-grande', 'mesa-de-centro-cambuci-pequena', 'mesa-de-apoio-cambuci-grande', 'mesa-de-apoio-cambuci-pequena'].map(u => ['/' + u, { pagina: 'produto.html', params: 'p=sol-' + u, sel: { metal: 'Escolha a cor do alumínio (SOL):' } }])),
    ...Object.fromEntries(['mesa-alta-acucena', 'mesa-alta-clara'].map(u => ['/' + u, { pagina: 'produto.html', params: 'p=sol-' + u, sel: { metal: 'Escolha a cor do alumínio (SOL):' } }])),
    '/chaise-curva-moss': { pagina: 'produto.html', params: 'p=kf-moss-chaise-curva', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):', metal: 'Escolha o metal (KF)' } },   // chaise tirada do bloco do Sofá Moss
    // Lunna: modelo GERADO (a fábrica não tem bloco), um GLB por medida — cada medida acrescenta um gomo de 33 cm. Só tecido (sem linha Couro).
    '/sofa-lunna': { pagina: 'produto.html', params: 'p=kf-lunna', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):' } },
    '/sofa-lunna-com-chaise': { pagina: 'produto.html', params: 'p=kf-lunna-chaise', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):' } },
    '/sofa-paturi': { pagina: 'produto.html', params: 'p=kf-paturi-sofa', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):', metal: 'Escolha o metal (KF)' } },   // 3D montado do bloco da poltrona
    '/sofa-legado-kf-legado26': { pagina: 'produto.html', params: 'p=kf-legado', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):' } },
    '/sofa-jades-com-chaise': { pagina: 'produto.html', params: 'p=kf-jades-chaise', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):', metal: 'Escolha o metal (KF)' } },
    '/sofa-orla-com-chaise': { pagina: 'produto.html', params: 'p=kf-orla-chaise', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):', madeira: 'Escolha a madeira (KF):' } },   // pés de madeira (personalização 141 desde 16/11/2026)
    '/sofa-panna': { pagina: 'produto.html', params: 'p=kf-panna', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):', metal: 'Escolha o metal (KF)' } },
    '/sofa-pulso-curvo': { pagina: 'produto.html', params: 'p=kf-pulso', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):' } },
    '/sofa-moss-com-chaise-curva': { pagina: 'produto.html', params: 'p=kf-moss-chaise', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):', metal: 'Escolha o metal (KF)' } },
    '/sofa-base-kf-base2026': { pagina: 'produto.html', params: 'p=kf-base-sofa', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):', madeira: 'Escolha a lâmina de cinamomo (KF):' } },
    '/sofa-base-a': { pagina: 'produto.html', params: 'p=kf-base-a-sofa', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):' } },   // pés de madeira; o anúncio não tem escolha de madeira
    '/sofa-jades-kf-jades': { pagina: 'produto.html', params: 'p=kf-jades-sofa', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):', metal: 'Escolha o metal (KF)' } },
    '/sofa-retratil-aura': { pagina: 'produto.html', params: 'p=kf-aura-sofa', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):' } },
    '/sofa-retratil-vitta': { pagina: 'produto.html', params: 'p=kf-vitta-sofa', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):', metal: 'Escolha o metal (KF)' } },
    '/sofa-alva-kf-alva': { pagina: 'produto.html', params: 'p=kf-alva-sofa', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):', metal: 'Escolha o metal (KF)' } },   // montado a partir do bloco "Alva com Mesa" (07/12/2026)
    '/sofa-verona': { pagina: 'produto.html', params: 'p=kf-verona-sofa', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):', metal: 'Escolha o metal (KF)' } },
    '/sofa-flow-kf-flow': { pagina: 'produto.html', params: 'p=kf-flow-sofa', derivacao: 208, tamanho: 181, sel: { acabamento: 'Escolha o tecido (KF):', madeira: 'Escolha a madeira (KF):' } },
    // Buriti: poltronas, pufes e chaise — só tecido/couro (uma personalização), linhas de preço na derivação 208
    ...Object.fromEntries([['poltrona-giratoria-omen', 'poltrona-olden'], ['poltrona-amora', 'poltrona-aurora'], ['poltrona-lauren', 'poltrona-lauren'], ['poltrona-vicenzo', 'poltrona-vicenzo'], ['poltrona-zoe', 'poltrona-zoe'], ['chaise-luna', 'chaise-luna'], ['pufe-luna-chaise', 'pufe-luna-chaise'], ['poltrona-melissa', 'poltrona-melissa'], ['poltrona-lucy', 'poltrona-lucy'], ['pufe-olden', 'pufe-olden'], ['poltrona-luna-antigo', 'poltrona-luna'], ['poltrona-donatella', 'poltrona-donatella'], ['poltrona-costela', 'poltrona-costela'], ['pufe-costela', 'pufe-costela'], ['poltrona-mirela', 'poltrona-mirela'], ['poltrona-bela', 'poltrona-bela'], ['pufe-zoe', 'pufe-zoe'], ['pufe-albany', 'pufe-albany'], ['pufe-target', 'pufe-target'], ['recamier-target', 'recamier-target'], ['pufe-paleta', 'pufe-paleta']]
      .map(([url, chave]) => ['/' + url, { pagina: 'produto.html', params: 'p=bur-' + chave, derivacao: 208, sel: { acabamento: 'Escolha o tecido: (BUR)' } }])),
    // Buriti, sofás: tecido/couro + tamanho (derivação 186 "Tamanhos Buriti"); o Madri de Canto não tem tamanho
    ...Object.fromEntries(['sofa-sonata', 'sofa-solace-2-modulos', 'sofa-sevilha', 'sofa-sevilha-com-chaise', 'sofa-pluma-linhas', 'sofa-naturale-linhas', 'sofa-hype-2-modulos', 'sofa-milano-2-modulos', 'sofa-antares-super-modulo', 'sofa-austin-2-modulos', 'sofa-valentina-2-modulos', 'sofa-duomo-3-modulos', 'sofa-cartago-3-modulos', 'sofa-madri-3-modulos', 'sofa-retratil-empireo-linhas', 'sofa-new-audax-com-summie', 'sofa-freedom-3-modulos-com-chaise', 'sofa-reboot-3-modulos', 'sofa-hush-3-modulos', 'sofa-vigore-3-modulos', 'sofa-vicenzo', 'sofa-finale-3-modulos-com-consoles', 'sofa-lumier-2-modulos-com-puf',
      // montados por recomposição de módulos (o bloco da fábrica traz outra configuração)
      'sofa-madri-2-modulos', 'sofa-madri-com-chaise', 'sofa-madri-com-chaise-4-modulos', 'sofa-duomo-2-modulos', 'sofa-milano-3-modulos', 'sofa-antares-com-chaise', 'sofa-empireo-2-modulos', 'sofa-new-audax-2-modulos', 'sofa-freedom-2-modulos', 'sofa-freedom-2-modulos-com-chaise', 'sofa-pluma-bipartido', 'sofa-vigore-2-modulos']
      .map(u => ['/' + u, { pagina: 'produto.html', params: 'p=bur-' + u, derivacao: 208, tamanho: 186, sel: { acabamento: 'Escolha o tecido: (BUR)' } }])),
    '/sofa-madri-de-canto': { pagina: 'produto.html', params: 'p=bur-sofa-madri-de-canto', derivacao: 208, sel: { acabamento: 'Escolha o tecido: (BUR)' } },
    // Velluto (T-257): tecido + tamanho em cartões (derivação 2), linhas de preço na derivação 208
    ...Object.fromEntries(['mesa-de-centro-delta', 'mesa-de-centro-nervura', 'mesa-de-escritorio-nervura', 'mesa-de-jantar-ampulheta', 'mesa-de-jantar-apice', 'mesa-de-jantar-delta'].map(u => ['/' + u, { pagina: 'produto.html', params: 'p=vel-' + u, sel: {} }])),   // T-284: só visualização
    ...Object.fromEntries(['mesa-de-jantar-nacar', 'mesa-lateral-apice', 'mesa-lateral-nacar'].map(u => ['/' + u, { pagina: 'produto.html', params: 'p=vel-' + u, cartoes: true, sel: {} }])),
    '/sofa-onix': { pagina: 'produto.html', params: 'p=vel-onix-sofa', derivacao: 208, tamanho: 2, sel: { acabamento: 'Escolha o tecido (VEL):' } },
    '/sofa-onix-angular': { pagina: 'produto.html', params: 'p=vel-onix-angular-sofa', derivacao: 208, tamanho: 2, sel: { acabamento: 'Escolha o tecido (VEL):' } },
    ...Object.fromEntries([['poltrona-abraco', 'vel-abraco-poltrona'], ['poltrona-bloco', 'vel-bloco-poltrona'], ['poltrona-orbe', 'vel-orbe-poltrona'], ['poltrona-rotunda', 'vel-rotunda-poltrona'], ['poltrona-faia', 'vel-faia-poltrona'],
      ['poltrona-casulo', 'vel-casulo-poltrona'], ['chaise-onix', 'vel-onix-chaise']]   // lote 1 (22/12/2026): medida única, só tecido
      .map(([u, p]) => ['/' + u, { pagina: 'produto.html', params: 'p=' + p, derivacao: 208, sel: { acabamento: 'Escolha o tecido (VEL):' } }])),
    '/poltrona-onix': { pagina: 'produto.html', params: 'p=vel-onix-poltrona', derivacao: 208, semPreco: true, sel: { acabamento: 'Escolha o tecido (VEL):' } },   // o Modelo (fixa ou giratória) fica na página e muda o preço: o pop-up não mostra preço
    ...Object.fromEntries(['plano', 'ondina', 'metropole', 'petala'].map(u => ['/poltrona-' + u, { pagina: 'produto.html', params: 'p=vel-' + u + '-poltrona', derivacao: 208, sel: { acabamento: 'Escolha o tecido (VEL):' } }])),   // lote 2 (22/12/2026)
    ...Object.fromEntries(['novelo', 'nacar', 'argila', 'luar'].map(u => ['/poltrona-' + u, { pagina: 'produto.html', params: 'p=vel-' + u + '-poltrona', derivacao: 208, semPreco: true, sel: { acabamento: 'Escolha o tecido (VEL):' } }])),   // com Modelo na página
    '/poltrona-abside': { pagina: 'produto.html', params: 'p=vel-abside-poltrona', derivacao: 208, sel: { acabamento: 'Escolha o tecido (VEL):' } },   // lote 3 (22/12/2026)
    ...Object.fromEntries(['girassol', 'espiral', 'recanto'].map(u => ['/poltrona-' + u, { pagina: 'produto.html', params: 'p=vel-' + u + '-poltrona', derivacao: 208, semPreco: true, sel: { acabamento: 'Escolha o tecido (VEL):' } }])),   // lote 3, com Modelo na página
    // lote 4 (22/12/2026): Recosto refeita pela foto; pufes. Girassol tem Modelo na página; Casulo, Meandro e Recanto têm tamanho em cartões
    ...Object.fromEntries([['poltrona-recosto', 'vel-recosto-poltrona'], ['pufe-arena', 'vel-arena-pufe']].map(([u, p]) => ['/' + u, { pagina: 'produto.html', params: 'p=' + p, derivacao: 208, sel: { acabamento: 'Escolha o tecido (VEL):' } }])),
    '/pufe-girassol': { pagina: 'produto.html', params: 'p=vel-girassol-pufe', derivacao: 208, semPreco: true, sel: { acabamento: 'Escolha o tecido (VEL):' } },
    ...Object.fromEntries(['casulo', 'meandro', 'recanto'].map(u => ['/pufe-' + u, { pagina: 'produto.html', params: 'p=vel-' + u + '-pufe', derivacao: 208, tamanho: 2, sel: { acabamento: 'Escolha o tecido (VEL):' } }])),
    // lote 5 (22/12/2026): Quartzo (Modelo na página) e sofás inteiros; Meia-Lua tem medida única
    '/poltrona-quartzo': { pagina: 'produto.html', params: 'p=vel-quartzo-poltrona', derivacao: 208, semPreco: true, sel: { acabamento: 'Escolha o tecido (VEL):' } },
    '/sofa-meia-lua': { pagina: 'produto.html', params: 'p=vel-meia-lua-sofa', derivacao: 208, sel: { acabamento: 'Escolha o tecido (VEL):' } },
    ...Object.fromEntries(['albion', 'plano', 'casulo', 'ondina'].map(u => ['/sofa-' + u, { pagina: 'produto.html', params: 'p=vel-' + u + '-sofa', derivacao: 208, tamanho: 2, sel: { acabamento: 'Escolha o tecido (VEL):' } }])),
    // lote 6 (22/12/2026): Abrigo, Espiral com Chaise e as peças de capa (lista "Escolha o tecido de capa (VEL):", sem linha de preço: sem derivacao)
    '/sofa-abrigo': { pagina: 'produto.html', params: 'p=vel-abrigo-sofa', derivacao: 208, tamanho: 2, sel: { acabamento: 'Escolha o tecido (VEL):' } },
    '/sofa-espiral-com-chaise': { pagina: 'produto.html', params: 'p=vel-espiral-sofa', derivacao: 208, sel: { acabamento: 'Escolha o tecido (VEL):' } },   // o lado da chaise fica na página; o 3D mostra a chaise à esquerda, como a foto
    ...Object.fromEntries(['nimbo', 'menorca'].map(u => ['/sofa-' + u, { pagina: 'produto.html', params: 'p=vel-' + u + '-sofa', tamanho: 2, sel: { acabamento: 'Escolha o tecido de capa (VEL):' } }])),
    ...Object.fromEntries([['pufe-menorca', 'menorca-pufe'], ['pufe-taormina', 'taormina-pufe'], ['poltrona-nimbo', 'nimbo-poltrona']].map(([u, p]) => ['/' + u, { pagina: 'produto.html', params: 'p=vel-' + p, sel: { acabamento: 'Escolha o tecido de capa (VEL):' } }])),
    // lote 7 (22/12/2026): Meia-Lua Franzido (83 tecidos) e os sofás de capa Ravello e Portofino
    '/sofa-meia-lua-franzido': { pagina: 'produto.html', params: 'p=vel-franzido-sofa', derivacao: 208, sel: { acabamento: 'Escolha o tecido (VEL):' } },
    ...Object.fromEntries(['ravello', 'portofino'].map(u => ['/sofa-' + u, { pagina: 'produto.html', params: 'p=vel-' + u + '-sofa', tamanho: 2, sel: { acabamento: 'Escolha o tecido de capa (VEL):' } }])),
    // lote 8 (22/12/2026): modulares de composição fixa (2 braços + N módulos); Capri é de capa (sem derivacao)
    ...Object.fromEntries(['metropole', 'alcova', 'cumulo-retratil'].map(u => ['/sofa-' + u, { pagina: 'produto.html', params: 'p=vel-' + u + '-sofa', derivacao: 208, tamanho: 2, sel: { acabamento: 'Escolha o tecido (VEL):' } }])),
    '/sofa-capri': { pagina: 'produto.html', params: 'p=vel-capri-sofa', tamanho: 2, sel: { acabamento: 'Escolha o tecido de capa (VEL):' } },
    // lote 9 (22/12/2026): sofás e sofás-cama com mapa de bloco conferido pela foto
    ...Object.fromEntries([['sofa-veneto', 'veneto-sofa'], ['sofa-visconde', 'visconde-sofa'], ['sofa-cama-anfitriao', 'anfitriao-sofa-cama'], ['sofa-cama-pousada', 'pousada-sofa-cama']].map(([u, p]) => ['/' + u, { pagina: 'produto.html', params: 'p=vel-' + p, derivacao: 208, tamanho: 2, sel: { acabamento: 'Escolha o tecido (VEL):' } }])),
    ...Object.fromEntries([['sofa-plato', 'plato-sofa'], ['sofa-plato-duplo', 'plato-duplo-sofa'], ['sofa-cama-retilineo', 'retilineo-sofa-cama']].map(([u, p]) => ['/' + u, { pagina: 'produto.html', params: 'p=vel-' + p, derivacao: 208, sel: { acabamento: 'Escolha o tecido (VEL):' } }])),
    // lote 10 (22/12/2026): retrátil, modular de módulos iguais e cadeiras
    ...Object.fromEntries([['sofa-quartzo-retratil', 'quartzo-retratil-sofa'], ['sofa-galeria', 'galeria-sofa']].map(([u, p]) => ['/' + u, { pagina: 'produto.html', params: 'p=vel-' + p, derivacao: 208, tamanho: 2, sel: { acabamento: 'Escolha o tecido (VEL):' } }])),
    ...Object.fromEntries([['cadeira-nacar', 'nacar-cadeira'], ['cadeira-facetta', 'facetta-cadeira', { semPreco: true }], ['cadeira-campanula', 'campanula-cadeira', { semPreco: true }]].map(([u, p, c]) => ['/' + u, { pagina: 'produto.html', params: 'p=vel-' + p, derivacao: 208, sel: { acabamento: 'Escolha o tecido (VEL):' }, ...c }])),   // semPreco: a base fica na página e muda o preço
    // Seiva (T-264, 22/12/2026): preço único (sem derivacao); tecido, madeira e metal são personalizações; tamanho em cartões (derivação 187)
    ...Object.fromEntries((() => {
      const T = 'Escolha o tecido (SV):', M3 = 'Escolha a madeira (SV3):', M5 = 'Escolha a madeira (SV):';
      return [
        ['cadeira-cavalet-SV-202309u', 'cadeira-cavalet', { sel: { acabamento: T, madeira: M3 } }],
        ['cadeira-veronica-SV-CVRu', 'cadeira-veronica', { sel: { acabamento: T, madeira: M3 } }],
        ['luminaria-de-chao-argonne-seiva', 'luminaria-argonne', { sel: { madeira: M3 } }],
        ['luminaria-de-chao-dubai-seiva', 'luminaria-dubai', { sel: { madeira: M3 } }],
        ['aparador-san-marino-laminado', 'aparador-san-marino-laminado', { sel: { madeira: M5 } }],
        ['mesa-de-jantar-columbia-laminada', 'mesa-columbia-laminada', { tamanho: 187, sel: { madeira: M5 } }],
        ['mesa-jantar-columbia-vidro', 'mesa-columbia-vidro', { sel: { madeira: M5 } }]
      ].map(([url, u, c]) => ['/' + url, { pagina: 'produto.html', params: 'p=sv-' + u, ...c }]);
    })()),
    // Seiva, 2ª rodada (T-264, 22/12/2026): blocos da biblioteca da fábrica. M2 = "Escolha a madeira (SV2):"; X = "Escolha o metal (SV):"
    ...Object.fromEntries((() => {
      const T = 'Escolha o tecido (SV):', M3 = 'Escolha a madeira (SV3):', M5 = 'Escolha a madeira (SV):', M2 = 'Escolha a madeira (SV2):', X = 'Escolha o metal (SV):';
      const tm = { sel: { acabamento: T, madeira: M3 } }, m3 = { sel: { madeira: M3 } }, m2 = { sel: { madeira: M2 } }, m3x = { sel: { madeira: M3, metal: X } }, m5x = { sel: { madeira: M5, metal: X } };
      return [
        ['aparador-priori-seiva', 'aparador-priori', m3], ['buffet-priori-seiva', 'buffet-priori', m2], ['comoda-charmat-seiva', 'comoda-charmat', m2],
        ['escrivaninha-console-office-seiva', 'escrivaninha-console-office', m2], ['mesa-de-cabeceira-charmat-seiva', 'mesa-de-cabeceira-charmat', m2],
        ['cabideiro-charmat-com-led-seiva', 'cabideiro-charmat', m3x], ['cristaleira-vitro-seiva', 'cristaleira-vitro', m2], ['buffet-vitro-seiva', 'buffet-vitro', m2],
        ['espelho-de-chao-priori-seiva', 'espelho-priori', m2], ['buffet-radiato-seiva-167', 'buffet-radiato', { tamanho: 187, sel: { madeira: M3, metal: X } }],
        ['banqueta-astom-seiva', 'banqueta-astom', tm], ['cadeira-priori-seiva', 'cadeira-priori', tm], ['cadeira-catarina', 'cadeira-catarina', tm],
        ['cadeira-sotille-seiva', 'cadeira-sotille', { sel: { acabamento: T, metal: X } }], ['cadeira-astom-SV-202406u', 'cadeira-astom', tm],
        ['cadeira-olivia', 'cadeira-olivia', tm], ['cadeira-olivia-estofada', 'cadeira-olivia-estofada', tm],
        ['poltrona-merlot-seiva', 'poltrona-merlot', tm], ['poltrona-lusso-seiva', 'poltrona-lusso', tm],
        ['puff-charmat-seiva-72', 'puff-charmat', { tamanho: 187, sel: { acabamento: T, madeira: M3 } }], ['puff-redondo-charmat-seiva', 'puff-redondo-charmat', tm],
        ['mesa-auxiliar-haltere-alta-seiva', 'mesa-auxiliar-haltere-alta', m3], ['mesa-auxiliar-haltere-baixa-seiva', 'mesa-auxiliar-haltere-baixa', m3],
        ['mesa-auxiliar-mahal-alta', 'mesa-auxiliar-mahal-alta', m3], ['mesa-auxiliar-mahal-media', 'mesa-auxiliar-mahal-media', m3],
        ['mesa-auxiliar-teka-alta', 'mesa-auxiliar-teka-alta', m3], ['mesa-auxiliar-teka-media', 'mesa-auxiliar-teka-media', m3],
        ['mesa-auxiliar-loft-alta', 'mesa-auxiliar-loft-alta', m3], ['mesa-auxiliar-loft-media', 'mesa-auxiliar-loft-media', m3],
        ['mesa-auxiliar-hill-alta', 'mesa-auxiliar-hill-alta', m3], ['mesa-auxiliar-hill-media', 'mesa-auxiliar-hill-media', m3],
        ['mesa-auxiliar-duna-alta', 'mesa-auxiliar-duna-alta', m5x], ['mesa-auxiliar-duna-media', 'mesa-auxiliar-duna-media', m5x],
        ['mesa-de-cabeceira-kairos-direita-seiva', 'mesa-de-cabeceira-kairos-direita', m3], ['mesa-de-cabeceira-kairos-esquerda-seiva', 'mesa-de-cabeceira-kairos-esquerda', m3],
        ['mesa-de-cabeceira-agatha-com-luminaria-seiva', 'mesa-de-cabeceira-agatha', m3x], ['luminaria-de-chao-agatha-com-mesa-auxiliar-seiva', 'luminaria-agatha', m3x],
        ['luminaria-de-chao-mahal-seiva', 'luminaria-mahal', m3], ['pe-mesa-dubai-somente-base', 'pe-mesa-dubai', m3],
        ['mesa-de-jantar-priori-seiva-210', 'mesa-priori', { tamanho: 187, sel: { madeira: M3 } }], ['mesa-de-jantar-redonda-dubai-laminada', 'mesa-redonda-dubai', { tamanho: 187, sel: { madeira: M3 } }],
        ['mesa-de-jantar-redonda-mahal', 'mesa-redonda-mahal', { tamanho: 187, sel: { madeira: M3 } }], ['mesa-de-jantar-oval-dubai-laminada', 'mesa-oval-dubai', { tamanho: 187, sel: { madeira: M3 } }],
        ['mesa-de-jantar-retangular-dubai-laminada', 'mesa-retangular-dubai', { tamanho: 187, sel: { madeira: M3 } }], ['aparador-new-columbis', 'aparador-new-columbis', { tamanho: 187, sel: { madeira: M5 } }],
        ['mesa-de-jantar-panamera-laminada', 'mesa-panamera', { tamanho: 187, sel: { madeira: M5 } }], ['mesa-de-jantar-redonda-macan', 'mesa-redonda-macan', { sel: { madeira: M5 } }],
        ['mesa-de-jantar-wave-laminada', 'mesa-wave', { tamanho: 187, sel: { madeira: M5 } }]
      ].map(([url, u, c]) => ['/' + url, { pagina: 'produto.html', params: 'p=sv-' + u, ...c }]);
    })()),
    // Seiva, acabamento combinado (T-279, 26/12/2026): madeira e metal na mesma opção do anúncio
    ...Object.fromEntries(['aparador-city', 'aparador-malbec', 'mesa-de-centro-malbec'].map(u => ['/' + u + '-seiva', { pagina: 'produto.html', params: 'p=sv-' + u, sel: { madeira: 'Escolha o acabamento (SV):' } }])),
    // MTS-INI Mestre Artesão (T-265, 22/12/2026): preço único (sem derivacao); tecido, trama (fibra, corda ou cordão, entra como "tela") e alumínio são personalizações
    ...Object.fromEntries((() => {
      const T = 'Escolha o Tecido (MTS):', A = 'Escolha a cor do alumínio (MTS):', F = 'Escolha a Fibra Sintética (MTS):', C = 'Escolha a Corda Náutica (MTS):', D = 'Escolha o Cordão Torcido (MTS):', S = 'Escolha a Cordas Náuticas Slim (MTS):';   // S: grafia do próprio seletor
      const FD = { fibra: F, cordao: D };   // anúncio com as duas listas: uma ou outra
      return [
        // lote 1: linha Évora e cadeiras Doha
        ['mesa-lateral-evora-unico', 'mesa-lateral-evora', { metal: A }], ['aparador-evora-unico', 'aparador-evora', { metal: A }], ['mesa-de-centro-evora-unico', 'mesa-de-centro-evora', { metal: A }],
        ['banco-evora-unico', 'banco-evora', { metal: A }], ['polterona-evora-unico', 'poltrona-evora', { metal: A }], ['banco-namoradeira-evora-unico', 'namoradeira-evora', { metal: A }],
        ['espreguicadeira-evora-ripada-unico', 'espreguicadeira-evora-ripada', { metal: A }], ['espreguicadeira-evora-estofada-unico', 'espreguicadeira-evora-estofada', { acabamento: T, metal: A }],
        ['cadeira-doha-com-braco-unico', 'cadeira-doha-com-braco', { tela: F, metal: A }], ['cadeira-doha-sem-braco-unico', 'cadeira-doha-sem-braco', { tela: F, metal: A }],
        // lote 2: linha Agave e módulos Zuri
        ['mesa-de-centro-agave-g-unico', 'mesa-de-centro-agave-g', { metal: A }], ['mesa-de-centro-agave-m-unico', 'mesa-de-centro-agave-m', { metal: A }], ['mesa-de-centro-agave-p-unico', 'mesa-de-centro-agave-p', { metal: A }],
        ['modulo-pufe-agave-unico', 'modulo-pufe-agave', { acabamento: T, metal: A }], ['sofa-modular-agave-sem-braco-unico', 'sofa-modular-agave-sem-braco', { acabamento: T, metal: A }],
        ['modulo-poltrona-agave-unico', 'modulo-poltrona-agave', { acabamento: T, metal: A }], ['modulo-pufe-canto-agave', 'modulo-pufe-canto-agave', { acabamento: T, metal: A }],
        ['modulo-poltrona-zuri-mestre-artesao', 'modulo-poltrona-zuri', { acabamento: T, metal: A }], ['modulo-sofa-2-lugares-zuri-mestre-artesao', 'modulo-sofa-2-lugares-zuri', { acabamento: T, metal: A }],
        // lote 3: linha Bangkok
        ['namoradeira-bangkok-mestre-artesao', 'namoradeira-bangkok', { acabamento: T, metal: A }], ['poltrona-bangkok-mestre-artesao', 'poltrona-bangkok', { acabamento: T, metal: A }], ['cachepot-bangkok-mestre-artesao', 'cachepot-bangkok', { tela: F, metal: A }],
        ['mesa-de-centro-bangkok-p-mestre-artesao', 'mesa-de-centro-bangkok-p', { tela: F, metal: A }], ['mesa-de-centro-bangkok-m-mestre-artesao', 'mesa-de-centro-bangkok-m', { tela: F, metal: A }], ['mesa-de-centro-bangkok-g-mestre-artesao', 'mesa-de-centro-bangkok-g', { tela: F, metal: A }],
        // lote 4: Suri corda náutica, Balanço Protéa e Cadeira Emília
        ['poltrona-suri-corda-nautica-mestre-artesao', 'poltrona-suri-corda', { acabamento: T, tela: C, metal: A }], ['namoradeira-suri-corda-nautica-mestre-artesao', 'namoradeira-suri-corda', { acabamento: T, tela: C, metal: A }], ['cadeira-suri-unico', 'cadeira-suri-corda', { acabamento: T, tela: C, metal: A }],
        ['balanco-protea-unico', 'balanco-protea', { acabamento: T, metal: A }], ['base-balanco-protea-unico', 'base-balanco-protea', { metal: A }],
        ['cadeira-emilia', 'cadeira-emilia', { tela: F, metal: A }],
        // lote 5: linha Boston
        ['modulo-boston-sem-braco-unico', 'modulo-boston-sem-braco', { acabamento: T, metal: A }], ['modulo-boston-chaise-unico', 'modulo-boston-chaise', { acabamento: T, metal: A }], ['modulo-boston-pufe-unico', 'modulo-boston-pufe', { acabamento: T, metal: A }],
        ['modulo-boston-mesa-centro-unico', 'modulo-boston-mesa-centro', { metal: A }], ['mesa-de-centro-boston-g-unico', 'mesa-de-centro-boston-g', { metal: A }], ['mesa-de-centro-boston-m-unico', 'mesa-de-centro-boston-m', { metal: A }], ['mesa-de-centro-boston-p-unico', 'mesa-de-centro-boston-p', { metal: A }],
        ['mesa-boston-redonda-6-lugares-tampo-aluminio-ripado-mestre-artesao', 'mesa-boston-redonda-6-lugares-aluminio', { metal: A }], ['mesa-boston-retangular-6-lugares-tampo-aluminio-ripado-mestre-artesao', 'mesa-boston-retangular-6-lugares-aluminio', { metal: A }],
        ['mesa-boston-tampo-ripado-6-lugares-unico', 'mesa-boston-redonda-6-lugares-madeira', { metal: A }], ['mesa-boston-retangular-6-lugares-tampo-madeira-mestre-artesao', 'mesa-boston-retangular-6-lugares-madeira', { metal: A }],
        // lote 6: linha Diva (sem alumínio no modelo)
        ['sofa-chaise-diva-100-unico', 'sofa-chaise-diva-100', { acabamento: T, tela: F }], ['chaise-diva-120-mestre-artesao', 'chaise-diva-120', { acabamento: T, tela: F }], ['sofa-chaise-diva-160-unico', 'sofa-chaise-diva-160', { acabamento: T, tela: F }],
        // lote 7: Poltrona Piatã (sem alumínio no modelo)
        ['poltrona-piata-unico', 'poltrona-piata', { acabamento: T, tela: C }],
        // lote 8 (3ª rodada, blocos da biblioteca da fábrica): Maré, mesas de apoio Fava, mesas Bossa, Lira e mesas Palermo
        ['mesa-de-centro-mare-g-unico', 'mesa-de-centro-mare-g', { metal: A }], ['mesa-de-centro-mare-m-unico', 'mesa-de-centro-mare-m', { metal: A }], ['mesa-de-centro-mare-p-unico', 'mesa-de-centro-mare-p', { metal: A }],
        ['mesa-mare-redonda-110-mestre-artesao', 'mesa-mare-redonda-110', { metal: A }], ['mesa-mare-redonda-unico', 'mesa-mare-redonda-130', { metal: A }], ['mesa-mare-redonda-150-mestre-artesao', 'mesa-mare-redonda-150', { metal: A }],
        ['mesa-mare-retangular-unico', 'mesa-mare-retangular', { metal: A }], ['carro-bar-mare-mestre-artesao', 'carro-bar-mare', { tela: C, metal: A }],
        ['mesa-de-apoio-fava-tampo-aluminio-mestre-artesao', 'mesa-de-apoio-fava-tampo-aluminio', { metal: A }], ['mesa-de-apoio-fava-base-granito-escovado-mestre-artesao', 'mesa-de-apoio-fava-base-granito', { metal: A }], ['mesa-de-apoio-fava-tampo-pedra-sabao-mestre-artesao', 'mesa-de-apoio-fava-tampo-pedra-sabao', { metal: A }],
        ['mesa-redonda-bossa-130-mestre-artesao', 'mesa-redonda-bossa-130', { metal: A }], ['mesa-redonda-bossa-150-mestre-artesao', 'mesa-redonda-bossa-150', { metal: A }], ['mesa-retangular-bossa-240-mestre-artesao', 'mesa-retangular-bossa-240', { metal: A }], ['mesa-retangular-bossa-280-mestre-artesao', 'mesa-retangular-bossa-280', { metal: A }],
        ['carrinho-bar-lira-tampo-porcelanato-unico', 'carrinho-bar-lira-porcelanato', { metal: A }], ['banqueta-lira-com-braco-unico', 'banqueta-lira-com-braco', { metal: A }],
        ['mesa-palermo-6-lugares-unico', 'mesa-palermo-6-lugares', { metal: A }], ['mesa-palermo-8-lugares-unico', 'mesa-palermo-8-lugares', { metal: A }], ['mesa-palermo-tampo-cumaru-unico', 'mesa-palermo-180-madeira', { metal: A }],
        ['mesa-palermo-retangular-220-tampo-madeira-mestre-artesao', 'mesa-palermo-220-madeira', { metal: A }], ['mesa-palermo-retangular-260-tampo-madeira-mestre-artesao', 'mesa-palermo-260-madeira', { metal: A }],
        ['mesa-azaleia-redonda-4Lmadeira', 'mesa-azalea-redonda-110-madeira', { metal: A }], ['mesa-azalea-redonda-4Laluminio-', 'mesa-azalea-redonda-110-aluminio', { metal: A }], ['mesa-azalea-redonda-6-lugares-madeira', 'mesa-azalea-redonda-130-madeira', { metal: A }],
        ['mesa-azalea-redonda-6-lugares-aluminio', 'mesa-azalea-redonda-130-aluminio', { metal: A }], ['mesa-azalea-redonda-8-lugares-madeira', 'mesa-azalea-redonda-150-madeira', { metal: A }], ['mesa-azalea-redonda-8-lugares-aluminio', 'mesa-azalea-redonda-150-aluminio', { metal: A }],
        ['mesa-azaleia-quadrada-4lmadeira', 'mesa-azalea-quadrada-120-madeira', { metal: A }], ['mesa-azaleia-quadrada-4laluminio', 'mesa-azalea-quadrada-120-aluminio', { metal: A }], ['mesa-azalea-quadrada-8-lugares-madeira', 'mesa-azalea-quadrada-150-madeira', { metal: A }], ['mesa-azalea-quadrada-8-lugares-aluminio', 'mesa-azalea-quadrada-150-aluminio', { metal: A }],
        ['espreguicadeira-azalea-fibra-sintetica-mestre-artesao', 'espreguicadeira-azalea-fibra', { tela: F, metal: A }], ['cadeira-lira-unico', 'cadeira-lira', { metal: A }], ['luminaria-fava-mestre-artesao', 'luminaria-fava', { tela: C, metal: A }], ['modulo-puff-bossa-mestre-artesao', 'modulo-puff-bossa', { acabamento: T, metal: A }],
        // lote 9 (3ª rodada): Poltrona Maré Baixa e Mesa Lateral Bossa
        ['poltrona-mare-baixa-unico', 'poltrona-mare-baixa', { acabamento: T, tela: C, metal: A }], ['mesa-lateral-bossa-mestre-artesao', 'mesa-lateral-bossa', { tela: F, metal: A }],
        ['mesa-de-centro-pilotis-quadrada-tampo-madeira-alta-mestre-artesao', 'mesa-de-centro-pilotis-quadrada-madeira-alta', { metal: A }], ['mesa-de-centro-pilotis-quadrada-tampo-madeira-baixa-mestre-artesao', 'mesa-de-centro-pilotis-quadrada-madeira-baixa', { metal: A }], ['mesa-de-centro-pilotis-quadrada-tampo-aluminio-alta-mestre-artesao', 'mesa-de-centro-pilotis-quadrada-aluminio-alta', { metal: A }], ['mesa-de-centro-pilotis-quadrada-tampo-aluminio-baixa-mestre-artesao', 'mesa-de-centro-pilotis-quadrada-aluminio-baixa', { metal: A }], ['mesa-de-centro-pilotis-retangular-tampo-madeira-alta-mestre-artesao', 'mesa-de-centro-pilotis-retangular-madeira-alta', { metal: A }], ['mesa-de-centro-pilotis-retangular-tampo-madeira-baixa-mestre-artesao', 'mesa-de-centro-pilotis-retangular-madeira-baixa', { metal: A }], ['mesa-de-centro-pilotis-retangular-tampo-aluminio-alta-mestre-artesao', 'mesa-de-centro-pilotis-retangular-aluminio-alta', { metal: A }], ['mesa-de-centro-pilotis-retangular-tampo-aluminio-baixa-mestre-artesao', 'mesa-de-centro-pilotis-retangular-aluminio-baixa', { metal: A }], ['mesa-de-centro-pilotis-redonda-tampo-madeira-alta-mestre-artesao', 'mesa-de-centro-pilotis-redonda-madeira-alta', { metal: A }], ['mesa-de-centro-pilotis-redonda-tampo-madeira-baixa-mestre-artesao', 'mesa-de-centro-pilotis-redonda-madeira-baixa', { metal: A }], ['mesa-de-centro-pilotis-redonda-tampo-aluminio-alta-mestre-artesao', 'mesa-de-centro-pilotis-redonda-aluminio-alta', { metal: A }], ['mesa-de-centro-pilotis-redonda-tampo-aluminio-baixa-mestre-artesao', 'mesa-de-centro-pilotis-redonda-aluminio-baixa', { metal: A }], 
        ['modulo-puff-pilotis-g-mestre-artesao', 'modulo-puff-pilotis-g', { acabamento: T, metal: A }], ['modulo-puff-pilotis-m-mestre-artesao', 'modulo-puff-pilotis-m', { acabamento: T, metal: A }],
        // lote 10
        ['mesa-lira-4-lugares-tampo-aluminio-mestre-artesao', 'mesa-lira-4-lugares-aluminio', { metal: A }], ['mesa-lira-6-lugares-aluminio-unico', 'mesa-lira-6-lugares-aluminio', { metal: A }], ['mesa-lira-8-lugares-tampo-aluminio-mestre-artesao', 'mesa-lira-8-lugares-aluminio', { metal: A }],
        ['mesa-lateral-lira-p-unico', 'mesa-lateral-lira-p', { tela: C, metal: A }], ['mesa-lateral-lira-m-unico', 'mesa-lateral-lira-m', { tela: C, metal: A }], ['mesa-lateral-lira-oval-unico', 'mesa-lateral-lira-oval', { metal: A }],
        ['mesa-de-centro-bossa-p-mestre-artesao', 'mesa-de-centro-bossa-p', { tela: F, metal: A }], ['mesa-de-centro-bossa-m-mestre-artesao', 'mesa-de-centro-bossa-m', { tela: F, metal: A }],
        // lote 11
        ['mesa-brava-retangular-unico', 'mesa-brava-retangular-180', { tela: C, metal: A }], ['mesa-brava-retangular-200cm', 'mesa-brava-retangular-200', { tela: C, metal: A }], ['banqueta-brava-unico', 'banqueta-brava', { tela: C, metal: A }],
        ['mesa-de-apoio-dalia-mestre-artesao', 'mesa-de-apoio-dalia', { metal: A }], ['mesa-dalia-6-lugares', 'mesa-dalia-6-lugares', { metal: A }], ['mesa-dalia-8-lugares', 'mesa-dalia-8-lugares', { metal: A }],
        ['mesa-leme-4-lugares-mestre-artesao', 'mesa-leme-4-lugares', { metal: A }], ['mesa-leme-6-lugares-mestre-artesao', 'mesa-leme-6-lugares', { metal: A }], ['mesa-leme-8-lugares-mestre-artesao', 'mesa-leme-8-lugares', { metal: A }], ['mesa-leme-10-lugares-mestre-artesao', 'mesa-leme-10-lugares', { metal: A }],
        ['mesa-de-jantar-doha-unico', 'mesa-de-jantar-doha', { metal: A }], ['base-de-mesa-doha-aluminio-80-mestre-artesao', 'base-de-mesa-doha-aluminio-80', { metal: A }], ['base-de-mesa-doha-aluminio-100-mestre-artesao', 'base-de-mesa-doha-aluminio-100', { metal: A }], ['base-de-mesa-doha-aluminio-130-mestre-artesao', 'base-de-mesa-doha-aluminio-130', { metal: A }],
        ['banqueta-doha-unico', 'banqueta-doha', { tela: F, metal: A }], ['banqueta-doha-cordao-torcido-mestre-artesao', 'banqueta-doha-cordao', { tela: D, metal: A }],
        ['modulo-manhatan-canto-mestre-artesao', 'modulo-manhatan-canto', { acabamento: T, metal: A }], ['modulo-manhatan-intermediario-unico', 'modulo-manhatan-intermediario', { acabamento: T, metal: A }], ['poltrona-manhatan-unico', 'poltrona-manhatan', { acabamento: T, metal: A }],
        ['cadeira-jumbo-unico', 'cadeira-jumbo', { acabamento: T, tela: C, metal: A }], ['banquetas-jumbo-unico', 'banqueta-jumbo', { acabamento: T, tela: C, metal: A }],
        ['mesa-dalia-4-lugares-unico', 'mesa-dalia-4-lugares', { metal: A }], ['mesa-brava-quadrada-unico', 'mesa-brava-6-lugares', { tela: C, metal: A }],
        ['modulo-manhatan-mesa-de-centro-unico', 'modulo-manhatan-mesa-de-centro', { metal: A }], ['modulo-manhatan-sem-braco-unico', 'modulo-manhatan-sem-braco', { acabamento: T, metal: A }], ['sofa-manhatan-2-lugares-mestre-artesao', 'sofa-manhatan-2-lugares', { acabamento: T, metal: A }],
        ['espreguicadeira-doha-unico', 'espreguicadeira-doha', { tela: D, metal: A }], ['espreguicadeira-doha-cordao-liso-mestre-artesao', 'espreguicadeira-doha-cordao-liso', { tela: F, metal: A }],
        ['chaise-jumbo-unico', 'chaise-jumbo', { acabamento: T, tela: C, metal: A }], ['poltrona-jumbo-unico', 'poltrona-jumbo', { acabamento: T, tela: C, metal: A }], ['cadeira-leme-unico', 'cadeira-leme', { tela: F, metal: A }],
        // lote 12
        ['cadeira-wana-unico', 'cadeira-wana', { acabamento: T, metal: A }], ['mesa-de-centro-wana-g-unico', 'mesa-de-centro-wana-g', { metal: A }], ['poltrona-wana-mestre-artesao', 'poltrona-wana', { acabamento: T, metal: A }],
        ['sofa-wana-2-lugares-unico', 'sofa-wana-2-lugares', { acabamento: T, metal: A }], ['sofa-wana-3-lugares-unico', 'sofa-wana-3-lugares', { acabamento: T, metal: A }],
        ['modulo-puff-aria-unico', 'modulo-puff-aria', { acabamento: T, metal: A }], ['poltrona-aria-unico', 'poltrona-aria', { acabamento: T, tela: C, metal: A }],
        ['sofa-2-lugares-aria-unico', 'sofa-2-lugares-aria', { acabamento: T, tela: C, metal: A }], ['sofa-2-lugares-aria-sem-braco-unico', 'sofa-2-lugares-aria-sem-braco', { acabamento: T, tela: C, metal: A }],
        ['poltrona-emilia-mestre-artesao', 'poltrona-emilia', { acabamento: T, tela: F, metal: A }], ['banqueta-raizes-em-corda-nautica-mestre-artesao', 'banqueta-raizes-corda', { metal: A }],
        ['banqueta-raizes-em-tecido-mestre-artesao', 'banqueta-raizes-tecido', { acabamento: T, metal: A }], ['banqueta-raizes-em-tela-mestre-artesao', 'banqueta-raizes-tela', { metal: A }],
        ['cadeira-raizes-em-tecido-mestre-artesao', 'cadeira-raizes-tecido', { acabamento: T, metal: A }], ['cadeira-raizes-em-tela-mestre-artesao', 'cadeira-raizes-tela', { metal: A }],
        ['cadeira-voga-mestre-artesao', 'cadeira-voga', { acabamento: T, metal: A }], ['mesa-de-centro-voga-mestre-artesao', 'mesa-de-centro-voga', { metal: A }],
        ['mesa-de-centro-tab-quadrada-unico', 'mesa-de-centro-tab-quadrada', { metal: A }], ['mesa-de-cento-retangular-tab-unico', 'mesa-de-centro-tab-retangular', { metal: A }],
        ['sofa-modular-sem-braco-tab-unico', 'sofa-modular-sem-braco-tab', { acabamento: T, metal: A }], ['mesa-de-centro-soho', 'mesa-de-centro-soho', { metal: A }],
        ['modulo-pufe-soho-unico', 'modulo-puff-soho', { acabamento: T, metal: A }], ['modulo-puff-soho-com-madeira-mestre-artesao', 'modulo-puff-soho-com-madeira', { acabamento: T, metal: A }],
        ['poltrona-modular-soho-unico', 'poltrona-modular-soho', { acabamento: T, metal: A }], ['sofa-modular-2-lugares-soho-unico', 'sofa-modular-2-lugares-soho', { acabamento: T, metal: A }],
        ['sofa-soho-2-lugares-unico', 'sofa-soho-2-lugares', { acabamento: T, metal: A }], ['espreguicadeira-voga-mestre-artesao', 'espreguicadeira-voga', { acabamento: T, metal: A }],
        // lote 13
        ['poltrona-voga-mestre-artesao', 'poltrona-voga', { acabamento: T, metal: A }], ['sofa-voga-2-lugares-mestre-artesao', 'sofa-voga-2-lugares', { acabamento: T, metal: A }],
        ['luminaria-solsticio-zen-140-mestre-artesao', 'luminaria-solsticio-zen-140', { tela: F }],
        // lote 14
        ['mesa-pipe-4-lugares-unico', 'mesa-pipe-4-lugares', { metal: A }], ['mesa-pipe-6-lugares-unico', 'mesa-pipe-6-lugares', { metal: A }], ['mesa-pipe-8-lugares-unico', 'mesa-pipe-8-lugares', { metal: A }],
        ['mesa-aura-240-mestre-artesao', 'mesa-aura-240', { metal: A }], ['mesa-aura-280-mestre-artesao', 'mesa-aura-280', { metal: A }], ['mesa-aura-300-mestre-artesao', 'mesa-aura-300', { metal: A }],
        ['mesa-sand-4-lugares-mestre-artesao', 'mesa-sand-4-lugares', { metal: A }], ['mesa-sand-6-lugares-mestre-artesao', 'mesa-sand-6-lugares', { metal: A }],
        ['mesa-xaxado-6-lugares-mestre-artesao', 'mesa-xaxado-6-lugares', { metal: A }], ['mesa-xaxado-8-lugares-mestre-artesao', 'mesa-xaxado-8-lugares', { metal: A }], ['mesa-xaxado-10-lugares-mestre-artesao', 'mesa-xaxado-10-lugares', { metal: A }],
        ['carrinho-bar-pino-unico', 'carrinho-bar-pino', { metal: A }], ['mesa-de-centro-pino-mestre-artesao', 'mesa-de-centro-pino', { metal: A }],
        ['cadeira-sunna-com-braco-mestre-artesao', 'cadeira-sunna-com-braco', { metal: A }],
        ['espreguicadeira-sunna-com-madeira-mestre-artesao', 'espreguicadeira-sunna-com-madeira', { metal: A }], ['espreguicadeira-sunna-sem-madeira-mestre-artesao', 'espreguicadeira-sunna-sem-madeira', { metal: A }],
        ['cadeira-sand-mestre-artesao', 'cadeira-sand', { metal: A }], ['espreguicadeira-sand-mestre-artesao', 'espreguicadeira-sand', { metal: A }],
        ['cadeira-flecheira-unico', 'cadeira-flecheiras-com-futon', { acabamento: T, tela: F, metal: A }], ['banqueta-flecheiras-com-futon-mestre-artesao', 'banqueta-flecheiras-com-futon', { acabamento: T, tela: F, metal: A }],
        ['banqueta-flecheira-unico', 'banqueta-flecheira', { tela: F, metal: A }], ['modulo-puff-2l-amara', 'modulo-puff-2l-amara', { acabamento: T }],
        ['poltrona-salsa-unico', 'poltrona-salsa', { acabamento: T, tela: C, metal: A }], ['sofa-salsa-2-lugares-unico', 'sofa-salsa-2-lugares', { acabamento: T, tela: C, metal: A }], ['chaise-salsa-unico', 'chaise-salsa', { acabamento: T, tela: C, metal: A }],
        ['modulo-puff-amara', 'modulo-puff-amara', { acabamento: T }], ['modulo-puff-curvo-amara', 'modulo-puff-curvo-amara', { acabamento: T }], ['modulo-encosto-amara-l', 'modulo-encosto-amara-l', { acabamento: T }], ['modulo-encosto-amara-reto', 'modulo-encosto-amara-reto', { acabamento: T }],
        ['cadeira-pipe-unico', 'cadeira-pipe', { tela: C, metal: A }], ['cadeira-aura-mestre-artesao', 'cadeira-aura', { acabamento: T, metal: A }], ['poltrona-flecheira-unico', 'poltrona-flecheira', { acabamento: T, tela: F, metal: A }],
        ['poltrona-nexo-mestre-artesao', 'poltrona-nexo', { acabamento: T, metal: A }], ['sofa-nexo-2-lugares-mestre-artesao', 'sofa-nexo-2-lugares', { acabamento: T, metal: A }], ['sofa-nexo-3-lugares-mestre-artesao', 'sofa-nexo-3-lugares', { acabamento: T, metal: A }],
        // lote 15
        ['cadeira-wave-mestre-artesao', 'cadeira-wave', { metal: A }], ['espreguicadeira-wave-mestre-artesao', 'espreguicadeira-wave', { metal: A }], ['cadeira-zig-mestre-artesao', 'cadeira-zig', { acabamento: T, metal: A }],
        ['puff-bangkok-mestre-artesao', 'puff-bangkok', { tela: F, metal: A }], ['poltrona-vaivem-unico', 'poltrona-vaivem', { acabamento: T, tela: F, metal: A }], ['espreguicadeira-diamante-unico', 'espreguicadeira-diamante', { tela: F, metal: A }],
        ['modulo-menduim-lounge-intermediario-mestre-artesao', 'modulo-menduim-lounge-intermediario', { acabamento: T, tela: F }], ['cadeira-trama-mestre-artesao', 'cadeira-trama', { tela: F, metal: A }],
        ['modulo-puff-zuri-mestre-artesao', 'modulo-puff-zuri', { acabamento: T }], ['modulo-puff-2-lugares-zuri-mestre-artesao', 'modulo-puff-2-lugares-zuri', { acabamento: T }],
        ['cadeira-balaio-mestre-artesao', 'cadeira-balaio', { acabamento: T, metal: A }], ['poltrona-balaio-mestre-artesao', 'poltrona-balaio', { acabamento: T, metal: A }],
        ['banqueta-arua-mestre-artesao', 'banqueta-arua', { acabamento: T }], ['poltrona-arua-mestre-artesao', 'poltrona-arua', { acabamento: T }], ['poltrona-lev-mestre-artesao', 'poltrona-lev', { acabamento: T, metal: A }],
        ['sofa-chaise-tulip-sem-cobertura-unico', 'sofa-chaise-tulip', { acabamento: T, tela: F }], ['sofa-chaise-tulip-com-cobertura-unico', 'sofa-chaise-tulip-com-cobertura', { acabamento: T, tela: F }],
        ['banqueta-lina-corda-nautica-mestre-artesao', 'banqueta-lina-corda-nautica', { tela: C, metal: A }], ['cadeira-jack-mestre-artesao', 'cadeira-jack', { acabamento: T, metal: A }],
        ['poltrona-giratoria-pietra-mestre-artesao', 'poltrona-giratoria-pietra', { acabamento: T }],
        // lote 16
        ['cadeira-lotus-unico', 'cadeira-lotus', { acabamento: T, tela: C, metal: A }], ['poltrona-lotus-mestre-artesao', 'poltrona-lotus', { acabamento: T, tela: C, metal: A }], ['sofa-namoradeira-lotus-unico', 'sofa-namoradeira-lotus', { acabamento: T, tela: C, metal: A }],
        ['mesa-lotus-redonda-tampo-aluminio-mestre-artesao', 'mesa-lotus-redonda-tampo-aluminio', { metal: A }], ['mesa-lotus-redonda-tampo-mdf-mestre-artesao', 'mesa-lotus-redonda-tampo-mdf', { metal: A }],
        ['mesa-lotus-quadrada-tampo-aluminio-mestre-artesao', 'mesa-lotus-quadrada-tampo-aluminio', { metal: A }], ['mesa-lotus-quadrada-tampo-mdf-mestre-artesao', 'mesa-lotus-quadrada-tampo-mdf', { metal: A }],
        ['sofa-2-lugares-vaivem-unico', 'sofa-2-lugares-vaivem', { acabamento: T, tela: F, metal: A }], ['balanco-casu-fibra-sintetica-unico', 'balanco-casu-fibra-sintetica', { acabamento: T, tela: F, metal: A }],
        ['mesa-boston-redonda-4-lugares-tampo-aluminio-ripado-mestre-artesao', 'mesa-boston-redonda-4-lugares-aluminio', { metal: A }], ['mesa-boston-redonda-8-lugares-tampo-aluminio-ripado-mestre-artesao', 'mesa-boston-redonda-8-lugares-aluminio', { metal: A }],
        ['mesa-bostom-tampo-ripado-4-lugares-unico', 'mesa-boston-redonda-4-lugares-madeira', { metal: A }], ['mesa-boston-redonda-8-lugares-tampo-madeira-mestre-artesao', 'mesa-boston-redonda-8-lugares-madeira', { metal: A }],
        ['mesa-boston-retangular-8-lugares-tampo-aluminio-ripado-mestre-artesao', 'mesa-boston-retangular-8-lugares-aluminio', { metal: A }], ['mesa-boston-retangular-8-lugares-tampo-madeira-mestre-artesao', 'mesa-boston-retangular-8-lugares-madeira', { metal: A }],
        ['cadeira-raizes-em-corda-nautica-mestre-artesao', 'cadeira-raizes-corda', { metal: A }],
        // lote 17
        ['poltrona-veredas-em-corda-nautica-mestre-artesao', 'poltrona-veredas-corda', { acabamento: T, tela: C, metal: A }], ['poltrona-veredas-em-tecido-mestre-artesao', 'poltrona-veredas-tecido', { acabamento: T, metal: A }],
        ['poltrona-veredas-em-tela-mestre-artesao', 'poltrona-veredas-tela', { acabamento: T, metal: A }],
        // T-283 (26/12/2026)
        ['cadeira-azalea-com-braco-corda-nautica-mestre-artesao', 'cadeira-azalea-com-braco', { tela: S, metal: A }],
        ['cadeira-azalea-sem-braco-corda-nautica-mestre-artesao', 'cadeira-azalea-sem-braco', { tela: S, metal: A }],
        ['espreguicadeira-azalea', 'espreguicadeira-azalea-corda', { tela: S, metal: A }],
        ['cadeira-dalia-unico', 'cadeira-dalia', { acabamento: T, tela: S, metal: A }],
        ['poltrona-dalia-unico', 'poltrona-dalia', { acabamento: T, tela: S, metal: A }],
        ['sofa-dalia-2-lugares-unico', 'sofa-dalia-2-lugares', { acabamento: T, tela: S, metal: A }],
        ['sofa-dalia-3-lugares', 'sofa-dalia-3-lugares', { acabamento: T, tela: S, metal: A }],
        ['balanco-casu-fita-slim-nautica-unico', 'balanco-casu-slim', { acabamento: T, tela: S, metal: A }],
        ['luminaria-solsticio-vetra-mestre-artesao', 'luminaria-solsticio-vetra', { tela: S, metal: A }],
        ['poltrona-pino-unico', 'poltrona-pino', { acabamento: T, tela: F, metal: A }, FD],
        ['sofa-pino-2-lugares-unico', 'sofa-pino-2-lugares', { acabamento: T, tela: F, metal: A }, FD],
        ['sofa-pino-3-lugares-unico', 'sofa-pino-3-lugares', { acabamento: T, tela: F, metal: A }, FD],
        ['cadeira-huelva-com-braco-unico', 'cadeira-huelva-com-braco', { acabamento: T, tela: F, metal: A }, FD],
        ['cadeira-huelva-sem-braco-unico', 'cadeira-huelva-sem-braco', { tela: F, metal: A }, FD],
        ['base-de-mesa-huelva-mestre-artesao', 'base-de-mesa-huelva', { tela: F, metal: A }, FD],
        ['cadeira-xaxado-unico', 'cadeira-xaxado', { tela: S, metal: A }],
        ['cadeira-xaxado-com-futon-mestre-artesao', 'cadeira-xaxado-com-futon', { acabamento: T, tela: S, metal: A }],
        ['modulo-intermediario-taiba-unico', 'modulo-intermediario-taiba', { acabamento: T, tela: S, metal: A }],
        ['modulo-canto-taiba-unico', 'modulo-canto-taiba', { acabamento: T, tela: S, metal: A }],
        ['modulo-taiba-canto-90-mestre-artesao', 'modulo-taiba-canto-90', { acabamento: T, tela: S, metal: A }],
        ['cadeira-suri-fibra-sintetica-mestre-artesao', 'cadeira-suri-fibra', { acabamento: T, tela: F, metal: A }, FD],
        ['poltrona-suri-unico', 'poltrona-suri-fibra', { acabamento: T, tela: F, metal: A }, FD],
        ['sofa-namoradeira-suri-unico', 'namoradeira-suri-fibra', { acabamento: T, tela: F, metal: A }, FD],
        ['mesa-lateral-lira-p-fibra-sintetica-mestre-artesao', 'mesa-lateral-lira-p-fibra', { tela: F, metal: A }, FD],
        ['mesa-lateral-lira-m-fibra-sintetica-mestre-artesao', 'mesa-lateral-lira-m-fibra', { tela: F, metal: A }, FD],
        ['cadeira-viena-unico-mts-c50-1', 'cadeira-viena', { acabamento: T, tela: F, metal: A }, FD],
        ['mesa-de-centro-viena-unico', 'mesa-de-centro-viena', { tela: F, metal: A }, FD],
        ['luminaria-viena-mestre-artesao', 'luminaria-viena', { tela: F, metal: A }, FD],
        ['mesa-leme-6-lugares-com-prato-giratorio-mestre-artesao', 'mesa-leme-prato-giratorio-6-lugares', { metal: A }],
        ['mesa-leme-8-lugares-com-prato-giratorio-mestre-artesao', 'mesa-leme-prato-giratorio-8-lugares', { metal: A }],
        ['mesa-leme-10-lugares-com-prato-giratorio-mestre-artesao', 'mesa-leme-prato-giratorio-10-lugares', { metal: A }]
      ].map(([url, u, sel, ou]) => ['/' + url, { pagina: 'produto.html', params: 'p=mts-' + u, sel, ...(ou ? { ou } : {}) }]);
    })()),
    // MTS-FIM
    // AJ-INI marca AJ (T-266, 22/12/2026): linha de preço = tecido (derivação 208); tecido, madeira e metal são personalizações
    ...Object.fromEntries((() => {
      const T = 'Escolha o tecido (AJ):', M = 'Escolha a madeira (AJ):', X = 'Escolha o metal (AJ):';
      return [
        // lote 1
        ['cadeira-helena', { acabamento: T, metal: X }], ['cadeira-loop', { acabamento: T, metal: X }], ['cadeira-ivone', { acabamento: T, metal: X }], ['banqueta-ivone', { acabamento: T, metal: X }],
        ['poltrona-vinicius', { acabamento: T, metal: X }], ['poltrona-livia', { acabamento: T, madeira: M }], ['poltrona-syrah', { acabamento: T, madeira: M }],
        // lote 2 (c.semPreco: a base fixa ou giratória fica na página e muda o preço)
        ['poltrona-gil', { acabamento: T, metal: X }], ['poltrona-milton', { acabamento: T, metal: X }], ['poltrona-bia', { acabamento: T, metal: X }], ['poltrona-olga', { acabamento: T, metal: X }], ['poltrona-fernanda', { acabamento: T, metal: X }],
        ['poltrona-beatriz', { acabamento: T, metal: X }], ['puff-beatriz', { acabamento: T, metal: X }], ['kit-poltrona-e-puff-beatriz', { acabamento: T, metal: X }],
        ['poltrona-brioche', { acabamento: T }, { semPreco: true }], ['puff-brioche', { acabamento: T }], ['poltrona-tonia', { acabamento: T }, { semPreco: true }],
        ['banco-belmonte', { acabamento: T }, { tamanho: 199 }],
        // lote 3 + ajustes de 22/12 (sem linha de preço): o tampo (derivação 196, cartões com nome) acompanha o 3D e é gravado na página
        ['mesa-avela', { madeira: M }, { derivacao: undefined, cartoes: true }],
        // ajustes de 22/12: cama com tamanho em cartões com nome (derivação 196); a linha de preço segue na 208
        ['cama-serafim', { acabamento: T, metal: X }, { cartoes: true }],
      ].map(([url, sel, c]) => ['/' + url, { pagina: 'produto.html', params: 'p=aj-' + url, derivacao: 208, sel, ...c }]);
    })()),
    // AJ-FIM
    // SHD-INI Sheldon (T-270, 22/12/2026): assentos com linha de preço = tecido (derivação 208). Mesas sem linha de preço no 3D: o cartão de acabamento (derivação 211) e a cor dele saem da "madeira" do 3D; o tamanho é a derivação 205 (cartões)
    ...Object.fromEntries((() => {
      const T = 'Escolha o tecido (SH):', M = 'Escolha a madeira (SH):', X = 'Escolha o metal (SH):', LM = { madeira: 'Escolha a lâmina (SH):' }, MESA = { derivacao: undefined, tamanho: 205, cartoes: true };
      return [
        ['cadeira-chronos', 'cadeira-chronos', { acabamento: T, madeira: M }], ['poltrona-tube', 'poltrona-tube', { acabamento: T, metal: X }],
        ['mesa-de-jantar-cone', 'mesa-cone', LM, MESA], ['mesa-de-jantar-adesso', 'mesa-adesso', LM, MESA], ['mesa-de-jantar-rest', 'mesa-rest', LM, MESA], ['mesa-de-jantar-org', 'mesa-org', LM, MESA],
        ['mesa-de-jantar-vivir', 'mesa-vivir', LM, MESA], ['mesa-de-jantar-chronos', 'mesa-chronos', LM, MESA], ['mesa-de-jantar-curve', 'mesa-curve', LM, MESA], ['mesa-de-centro-aramada', 'mesa-de-centro-aramada', LM, MESA],
      ].map(([url, p, sel, c]) => ['/' + url, { pagina: 'produto.html', params: 'p=shd-' + p, derivacao: 208, sel, ...c }]);
    })()),
    // SHD-FIM
    // MSL-INI Msul (T-297, 29/12/2026): anúncios no painel de escolhas por etapas (esc = ids das etapas, na ordem da página). Assentos: linha de preço = tecido (208). Mesas: tamanho (2), tampo (208) e pés (223), sem linha de preço no 3D
    ...Object.fromEntries((() => {
      const T = 'Escolha o tecido (MSL):', M = 'Escolha a madeira (MSL):', MESA = { derivacao: undefined, esc: [2, 208, 223] };
      return [
        ['cadeira-guara', 'cadeira-guara', { acabamento: T, madeira: M }],
        ...'cadeira-tangara-madeira cadeira-tangara-tela cadeira-saira cadeira-araponga cadeira-macuco cadeira-juriti cadeira-jacana cadeira-azulao-madeira cadeira-azulao-tecido poltrona-jacana poltrona-guara poltrona-acaua poltrona-jandaia cadeira-rendeira banqueta-rendeira banqueta-juriti banqueta-jacana'.split(' ').map(u => [u, u, { acabamento: T, madeira: M }]),
        ['mesa-de-jantar-curicaca', 'mesa-de-jantar-curicaca', {}, MESA],
        ['mesa-de-jantar-curicaca-redonda', 'mesa-de-jantar-curicaca-redonda', {}, MESA],
        // lote de mesas e complementos (29/12/2026): etapas de cada página, na ordem
        ['mesa-de-jantar-saracura', 'mesa-de-jantar-saracura', {}, { derivacao: undefined, esc: [2, 208] }],
        ['mesa-de-jantar-cisne-redonda', 'mesa-de-jantar-cisne-redonda', {}, { derivacao: undefined, esc: [2, 208, 223] }],
        ['mesa-de-jantar-cisne-oval', 'mesa-de-jantar-cisne-oval', {}, { derivacao: undefined, esc: [2, 208, 223] }],
        ['mesa-de-jantar-urutau-retangular', 'mesa-de-jantar-urutau-retangular', {}, { derivacao: undefined, esc: [2, 208, 223] }],
        ['mesa-de-jantar-urutau-redonda', 'mesa-de-jantar-urutau-redonda', {}, { derivacao: undefined, esc: [2, 208, 223] }],
        ['mesa-de-jantar-canario', 'mesa-de-jantar-canario', {}, { derivacao: undefined, esc: [2, 208, 223] }],
        ['mesa-de-jantar-anaca', 'mesa-de-jantar-anaca', {}, { derivacao: undefined, esc: [2, 208, 223] }],
        ['mesa-de-jantar-arara-organica', 'mesa-de-jantar-arara-organica', {}, { derivacao: undefined, esc: [208, 223] }],
        ['mesa-de-jantar-anhuma', 'mesa-de-jantar-anhuma', {}, { derivacao: undefined, esc: [2, 208, 223] }],
        ['mesa-de-jantar-anhuma-organica', 'mesa-de-jantar-anhuma-organica', {}, { derivacao: undefined, esc: [208, 223] }],
        ['mesa-de-jantar-cambacica', 'mesa-de-jantar-cambacica', {}, { derivacao: undefined, esc: [2, 208, 223] }],
        ['mesa-de-jantar-mutum', 'mesa-de-jantar-mutum', {}, { derivacao: undefined, esc: [2, 208, 223] }],
        ['mesa-de-jantar-suindara', 'mesa-de-jantar-suindara', {}, { derivacao: undefined, esc: [2, 208, 223] }],
        ['mesa-de-jantar-aracari-organica', 'mesa-de-jantar-aracari-organica', {}, { derivacao: undefined, esc: [2, 208, 223] }],
        ['mesa-de-jantar-aracari-retangular', 'mesa-de-jantar-aracari-retangular', {}, { derivacao: undefined, esc: [2, 208, 223] }],
        ['mesa-de-jantar-aracari-redonda', 'mesa-de-jantar-aracari-redonda', {}, { derivacao: undefined, esc: [2, 208, 223] }],
        ['mesa-de-jantar-xexeu', 'mesa-de-jantar-xexeu', {}, { derivacao: undefined, esc: [2, 208, 223] }],
        ['mesa-de-jantar-jacutinga', 'mesa-de-jantar-jacutinga', {}, { derivacao: undefined, esc: [2, 208, 223] }],
        ['mesa-de-jantar-tacha', 'mesa-de-jantar-tacha', {}, { derivacao: undefined, esc: [2, 208, 223] }],
        ['mesa-de-jantar-calhandra', 'mesa-de-jantar-calhandra', {}, { derivacao: undefined, esc: [2, 208, 223] }],
        ['mesa-de-jantar-irauna', 'mesa-de-jantar-irauna', {}, { derivacao: undefined, esc: [2, 208, 223] }],
        ['mesa-de-jantar-guaracava', 'mesa-de-jantar-guaracava', {}, { derivacao: undefined, esc: [2, 208, 223] }],
        ['mesa-de-jantar-gralha', 'mesa-de-jantar-gralha', {}, { derivacao: undefined, esc: [2, 208, 223] }],
        ['carrinho-bar-macarico', 'carrinho-bar-macarico', {}, { derivacao: undefined, esc: [208] }],
        ['carrinho-bar-suiriri', 'carrinho-bar-suiriri', {}, { derivacao: undefined, esc: [208] }],
        ['carrinho-bar-gaturamo', 'carrinho-bar-gaturamo', {}, { derivacao: undefined, esc: [208] }],
        ['aparador-mutum', 'aparador-mutum', {}, { derivacao: undefined, esc: [2, 208] }],
        ['mesa-de-centro-mutum', 'mesa-de-centro-mutum', {}, { derivacao: undefined, esc: [2, 208] }],
        ['mesa-de-centro-tesourinha', 'mesa-de-centro-tesourinha', {}, { derivacao: undefined, esc: [2, 208] }],
        ['mesa-lateral-atoba-redonda', 'mesa-lateral-atoba-redonda', {}, { derivacao: undefined, esc: [2, 208] }],
        ['mesa-lateral-quiriquiri', 'mesa-lateral-quiriquiri', {}, { derivacao: undefined, esc: [2, 208] }],
        ['mesa-lateral-jacutinga', 'mesa-lateral-jacutinga', {}, { derivacao: undefined, esc: [2, 208] }],
        ['mesa-lateral-marianinha', 'mesa-lateral-marianinha', {}, { derivacao: undefined, esc: [2, 208] }],
        ['mesa-de-centro-tietinga-porcelanato', 'mesa-de-centro-tietinga-porcelanato', {}, { derivacao: undefined, esc: [208] }],
        ['mesa-de-centro-tietinga-couro', 'mesa-de-centro-tietinga-couro', {}, { derivacao: undefined, esc: [208] }],
        ['mesa-de-centro-tapera', 'mesa-de-centro-tapera', {}, { derivacao: undefined, esc: [208] }],
        ['mesa-de-centro-ararajuba', 'mesa-de-centro-ararajuba', {}, { derivacao: undefined, esc: [208] }],
      ].map(([url, p, sel, c]) => ['/' + url, { pagina: 'produto.html', params: 'p=msl-' + p, derivacao: 208, esc: [208], sel, ...c }]);
    })()),
    // MSL-FIM
    // GS Tramas (T-306, 31/12/2026). Painel de etapas: Tamanho (2), Tampo ou linha do tecido (208). volta = o 3D também devolve corda e alumínio à página. so = [id, cartões com bloco 3D, outro id, cartões...]: nos outros tamanhos a página fica sem 3D. capa = cores da foto de capa (vistas na foto)
    ...Object.fromEntries((() => {
      const CO = 'Escolha a cor da corda náutica (GST):', FI = 'Escolha a cor da fita slim (GST):', AL = 'Escolha a cor do alumínio (GST):', TR = 'Escolha a cor do tricô náutico (GST):', TE = 'Escolha o tecido (GST):';
      return [
        ['mesa-de-jantar-sereno-gs', 'mesa-de-jantar-sereno', [208], { tela: CO, metal: AL }, { tela: 'Areia', metal: 'Fendi' }],
        ['mesa-de-jantar-copan', 'mesa-de-jantar-copan', [2], { tela: CO, metal: AL }, { tela: 'Preto', metal: 'Preto' }, { so: [2, ['120 cm de diâmetro x 72 cm de altura']] }],
        ['mesa-de-centro-helena', 'mesa-de-centro-helena', [208], { metal: AL }, { metal: 'Preto' }],
        ['mesa-de-centro-guaruja', 'mesa-de-centro-guaruja', [208], { tela: CO, metal: AL }, { tela: 'Areia', metal: 'Fendi' }],
        ['mesa-lateral-iris', 'mesa-lateral-iris', [], { metal: AL }, { metal: 'Verde musgo' }],
        ['mesa-lateral-orbe', 'mesa-lateral-orbe', [208], { tela: FI, metal: AL }, { tela: 'Azul marinho', metal: 'Azul marinho' }],
        ['mesa-lateral-zenith', 'mesa-lateral-zenith', [], { tela: CO, metal: AL }, { tela: 'Cinza', metal: 'Cinza' }],
        ['aparador-sereno', 'aparador-sereno', [208], { tela: CO, metal: AL }, { tela: 'Ocre', metal: 'Fendi' }],
        ['banco-sereno', 'banco-sereno', [], { tela: CO, metal: AL }, { tela: 'Areia', metal: 'Fendi' }],
        ['banqueta-sereno', 'banqueta-sereno', [2, 208], { tela: CO, metal: AL, acabamento: TE }, { tela: 'Areia', metal: 'Fendi' }, { so: [2, ['Média, 50 cm x 85 cm x 53 cm (L x A x P)']] }],
        ['cadeira-sossego', 'cadeira-sossego', [], { tela: CO, metal: AL }, { tela: 'Areia', metal: 'Fendi' }],
        ['poltrona-lorena', 'poltrona-lorena', [208], { tela: CO, metal: AL, acabamento: TE }, { tela: 'Areia', metal: 'Nude' }],
        ['pufe-buriti', 'pufe-buriti', [208], { tela: CO, metal: AL, acabamento: TE }, { tela: 'Verde musgo', metal: 'Verde musgo' }],
        ['sofa-lumen', 'sofa-lumen', [2, 208], { tela: CO, metal: AL, acabamento: TE }, { tela: 'Preto', metal: 'Preto' }, { so: [2, ['3 lugares, 252 cm x 76 cm x 80 cm (L x A x P)']] }],
        ['mesa-de-centro-elipse', 'mesa-de-centro-elipse', [208], { tela: CO, metal: AL }, { tela: 'Rami', metal: 'Fendi' }],
        ['mesa-de-centro-orbe', 'mesa-de-centro-orbe', [208], { tela: FI, metal: AL }, { tela: 'Azul marinho', metal: 'Azul marinho' }],
        ['carrinho-de-cha-sereno', 'carrinho-de-cha-sereno', [], { tela: CO, metal: AL }, { tela: 'Areia', metal: 'Fendi' }],
        ['aparador-amaris', 'aparador-amaris', [2, 208], { metal: AL }, { metal: 'Fendi' }, { so: [2, ['200 cm x 75 cm x 50 cm (L x A x P)'], 208, ['Cumaru']] }],
        ['balanco-ritmo', 'balanco-ritmo', [208], { tela: FI, acabamento: TE }, { tela: 'Rami' }],
        ['banqueta-guanabara', 'banqueta-guanabara', [208], { tela: CO, metal: AL, acabamento: TE }, { tela: 'Rami', metal: 'Preto' }],
        ['cadeira-benguela', 'cadeira-benguela', [], { tela: CO, metal: AL }, { tela: 'Ocre', metal: 'Terracota' }],
        ['cadeira-camelia-gs', 'cadeira-camelia', [208], { tela: CO, metal: AL, acabamento: TE }, { tela: 'Areia', metal: 'Preto' }],
        ['cadeira-guanabara', 'cadeira-guanabara', [208], { tela: CO, metal: AL, acabamento: TE }, { tela: 'Rami', metal: 'Preto' }],
        ['cadeira-pacifico', 'cadeira-pacifico', [208], { tela: CO, metal: AL, acabamento: TE }, { tela: 'Azul marinho', metal: 'Preto' }],
        ['chaise-buriti', 'chaise-buriti', [208], { tela: CO, metal: AL, acabamento: TE }, { tela: 'Verde musgo', metal: 'Verde musgo' }],
        ['chaise-celeste', 'chaise-celeste', [208], { tela: CO, metal: AL, acabamento: TE }, { tela: 'Cinza', metal: 'Cinza' }],
        ['poltrona-devaneio', 'poltrona-devaneio', [208], { tela: CO, metal: AL, acabamento: TE }, { tela: 'Preto', metal: 'Preto' }],
        ['poltrona-duetto', 'poltrona-duetto', [208], { tela: CO, metal: AL, acabamento: TE }, { tela: 'Rami', metal: 'Fendi' }],
        ['poltrona-eloa', 'poltrona-eloa', [208], { tela: TR, metal: AL, acabamento: TE }, { tela: 'Ocre', metal: 'Marrom' }],
        ['poltrona-guaruja', 'poltrona-guaruja', [8, 208], { tela: CO, metal: AL, acabamento: TE }, { tela: 'Rami', metal: 'Fendi' }, { so: [8, ['Base com aro em cumaru']] }],
        ['poltrona-sereno', 'poltrona-sereno', [208], { tela: CO, metal: AL, acabamento: TE }, { tela: 'Areia', metal: 'Fendi' }],
        ['sofa-guaruja', 'sofa-guaruja', [8, 208], { tela: CO, metal: AL, acabamento: TE }, { tela: 'Rami', metal: 'Fendi' }, { so: [8, ['Tampo e detalhe em cumaru']] }],
      ].map(([url, p, esc, sel, capa, c]) => ['/' + url, { pagina: 'produto.html', params: 'p=gst-' + p, derivacao: sel.acabamento ? 208 : undefined, esc, sel, capa, volta: true, ...c }]);
    })()),
    // GST-FIM
    // T271-INI Litoral e Ancezki (T-271, 22/12/2026). semPreco: outra escolha da página (modelo, rodízios) muda o preço
    ...Object.fromEntries((() => {
      const T = 'Escolha o tecido (ANC):', LA = 'Escolha a lâmina (ANC):', MA = 'Escolha a madeira (ANC):', ME = 'Escolha a cor do metal (ANC):', LT = 'Escolha o tecido (LG):', LM = 'Escolha a madeira (LG):';
      return [
        ['abajur-ramos', 'anc-luminaria-ramos', { madeira: LA, metal: ME }], ['mesa-centro-ybira-alta', 'anc-mesa-de-centro-ybira-alta', { madeira: MA }],
        ['mesa-lateral-folha', 'anc-mesa-lateral-folha', { madeira: LA, metal: ME }], ['mesa-lateral-ybira', 'anc-mesa-lateral-ybira', { madeira: LA }],
        ['mesa-centro-yacy-com-puf', 'anc-mesa-de-centro-yacy-com-puf', { acabamento: T, madeira: LA }, { derivacao: 208, semPreco: true }],
        ['cadeira-de-escritorio-luf-ancezki', 'anc-cadeira-de-escritorio-luf', { acabamento: T, madeira: LA }, { derivacao: 208 }],
        ['cadeira-itamambuca-estofada-essencial', 'lit-cadeira-itamambuca-estofada', { acabamento: LT, madeira: LM }, { derivacao: 208 }],
        ['banquetaarpoadorestofada-essencial', 'lit-banqueta-arpoador-estofada', { acabamento: LT, madeira: LM }, { derivacao: 208 }],
        ['mesa-lateral-maragogi-laminado-cinamomo-carvalho', 'lit-mesa-lateral-maragogi', { madeira: 'Escolha a lâmina (LG):' }, { cartoes: true }],
        // 2ª rodada: tamanho em cartão (derivação 205) com um GLB por tamanho; Arraial e Itaguá pelo nome do cartão
        ['mesa-de-jantar-arraial-base-laminada-laminado-cinamomo-carvalho-200', 'lit-mesa-de-jantar-arraial', { madeira: 'Escolha a lâmina (LG):' }, { cartoes: true }],
        ['buffet-itacare-laminado-cinamomo-carvalho-120', 'lit-buffet-itacare', { madeira: 'Escolha a lâmina (LG):' }, { tamanho: 205, cartoes: true }],
        ['mesa-de-centro-iguape-laminado-cinamomo-carvalho-baixa', 'lit-mesa-de-centro-iguape', { madeira: 'Escolha a lâmina (LG):' }, { tamanho: 205, cartoes: true }],
        ['mesa-de-centro-maranduba-laminado-cinamomo-carvalho-baixa', 'lit-mesa-de-centro-maranduba', { madeira: 'Escolha a lâmina (LG):' }, { tamanho: 205, cartoes: true }],
        ['mesa-lateral-itagua-base-madeira-43', 'lit-mesa-lateral-itagua', { madeira: LM }, { cartoes: true }],
      ].map(([url, p, sel, c]) => ['/' + url, { pagina: 'produto.html', params: 'p=' + p, sel, ...c }]);
    })()),
    // T271-FIM
    // MDL-INI (T-288, 27/12/2026): preço por tamanho; o vidro da mesa é a derivação 208
    '/abajur-parelha': { pagina: 'produto.html', params: 'p=mdl-abajur-parelha', sel: { acabamento: 'Escolha o tecido da cúpula em MDF (MDF3):', madeira: 'Escolha a madeira (MDCNP):', metal: 'Escolha o metal (MDDP):' } },
    '/mesa-lateral-quaresmeira': { pagina: 'produto.html', params: 'p=mdl-mesa-lateral-quaresmeira', derivacao: 208, cartoes: true, sel: { madeira: 'Escolha a madeira (MDCNP):' } },
    '/pendente-ciranda': { pagina: 'produto.html', params: 'p=mdl-pendente-ciranda', cartoes: true, sel: { madeira: 'Escolha a madeira (MDCN):' } },
    '/luminaria-de-piso-cruzeiro': { pagina: 'produto.html', params: 'p=mdl-luminaria-de-piso-cruzeiro', sel: { madeira: 'Escolha a madeira (MDL):', acabamento: 'Escolha o tecido da cúpula (MDT7):' } },
    '/luminaria-de-piso-plenilunio': { pagina: 'produto.html', params: 'p=mdl-luminaria-de-piso-plenilunio', sel: { madeira: 'Escolha a madeira (MDL):', metal: 'Escolha o metal (MDCDP):' } },
    '/luminaria-de-piso-palmeira': { pagina: 'produto.html', params: 'p=mdl-luminaria-de-piso-palmeira', sel: { madeira: 'Escolha a madeira (MDCN):', acabamento: 'Escolha o tecido da cúpula (MDT4):' } },
    '/luminaria-de-piso-bem-te-vi': { pagina: 'produto.html', params: 'p=mdl-luminaria-de-piso-bem-te-vi', sel: { madeira: 'Escolha a madeira (MDCN):', metal: 'Escolha o metal (MDCDP):' } },
    '/luminaria-de-piso-manaca': { pagina: 'produto.html', params: 'p=mdl-luminaria-de-piso-manaca', sel: { madeira: 'Escolha a madeira (MDCN):', acabamento: 'Escolha o tecido da cúpula (MDT5):' } },
    '/luminaria-de-piso-parelha': { pagina: 'produto.html', params: 'p=mdl-luminaria-de-piso-parelha', sel: { madeira: 'Escolha a madeira (MDCP):', acabamento: 'Escolha o tecido da cúpula em MDF (MDF2):', metal: 'Escolha o metal (MDDP):' } },
    '/abajur-plenilunio': { pagina: 'produto.html', params: 'p=mdl-abajur-plenilunio', sel: { madeira: 'Escolha a madeira (MDCIN):' } },
    '/abajur-manaca': { pagina: 'produto.html', params: 'p=mdl-abajur-manaca', sel: { madeira: 'Escolha a madeira (MDCIN):', acabamento: 'Escolha o tecido da cúpula (MDT5):' } },
    '/abajur-umbela': { pagina: 'produto.html', params: 'p=mdl-abajur-umbela', cartoes: true, sel: { madeira: 'Escolha a madeira (MDCIN):' } },
    '/pendente-tonel': { pagina: 'produto.html', params: 'p=mdl-pendente-tonel', cartoes: true, sel: { madeira: 'Escolha a madeira (MDCIN):' } },
    '/luminaria-de-piso-veleiro': { pagina: 'produto.html', params: 'p=mdl-luminaria-de-piso-veleiro', cartoes: true, sel: { madeira: 'Escolha a madeira (MDCIN):' } },
    '/abajur-morro': { pagina: 'produto.html', params: 'p=mdl-abajur-morro', cartoes: true, sel: { madeira: 'Escolha a madeira (MDL):' } },
    '/luminaria-de-piso-acorde': { pagina: 'produto.html', params: 'p=mdl-luminaria-de-piso-acorde', sel: { madeira: 'Escolha a madeira (MDCP):', metal: 'Escolha o metal (MDCPM):' } },
    '/luminaria-de-piso-neblina': { pagina: 'produto.html', params: 'p=mdl-luminaria-de-piso-neblina', sel: { madeira: 'Escolha a base e o metal (MDBM):' } },
    '/abajur-vigia': { pagina: 'produto.html', params: 'p=mdl-abajur-vigia', sel: { madeira: 'Escolha a base e o metal (MDBM):' } },
    '/garrafa-decorativa-adega-baixa': { pagina: 'produto.html', params: 'p=mdl-garrafa-decorativa-adega-baixa', sel: {} },
    '/vaso-olaria-trapezio': { pagina: 'produto.html', params: 'p=mdl-vaso-olaria-trapezio', derivacao: 208, cartoes: true, sel: { madeira: 'Escolha a madeira (MDCN):' } },
    '/vaso-olaria-bojo': { pagina: 'produto.html', params: 'p=mdl-vaso-olaria-bojo', derivacao: 208, cartoes: true, sel: { madeira: 'Escolha a madeira (MDCN):' } },
    '/vaso-olaria-solitario': { pagina: 'produto.html', params: 'p=mdl-vaso-olaria-solitario', derivacao: 208, cartoes: true, sel: { madeira: 'Escolha a madeira (MDCN):' } },
    '/mesa-lateral-chapadao': { pagina: 'produto.html', params: 'p=mdl-mesa-lateral-chapadao', cartoes: true, sel: { madeira: 'Escolha a madeira (MDCN):', metal: 'Escolha o metal (MDCDP):', tela: 'Escolha o vidro (MDCA):' } },
    '/pendente-telheiro': { pagina: 'produto.html', params: 'p=mdl-pendente-telheiro', sel: { madeira: 'Escolha a madeira (MDL):' } },
    '/pendente-tubinho': { pagina: 'produto.html', params: 'p=mdl-pendente-tubinho', sel: {} },
    '/lustre-enxame': { pagina: 'produto.html', params: 'p=mdl-lustre-enxame', sel: {} },
    '/pendente-zabumba': { pagina: 'produto.html', params: 'p=mdl-pendente-zabumba', cartoes: true, sel: { madeira: 'Escolha a madeira (MDL):' } },
    '/pendente-travessa': { pagina: 'produto.html', params: 'p=mdl-pendente-travessa', sel: { madeira: 'Escolha a madeira (MDL):' } },
    '/pendente-coreto': { pagina: 'produto.html', params: 'p=mdl-pendente-coreto', sel: { madeira: 'Escolha a madeira (MDCN):' } },
    '/pendente-pandeiro': { pagina: 'produto.html', params: 'p=mdl-pendente-pandeiro', sel: { madeira: 'Escolha a madeira (MDCN):', acabamento: 'Escolha o tecido da cúpula em MDF (MDF5):' } },
    '/lustre-quermesse': { pagina: 'produto.html', params: 'p=mdl-lustre-quermesse', sel: { madeira: 'Escolha a madeira (MDCIP):', acabamento: 'Escolha o tecido da cúpula (MDT2):' } },
    '/abajur-garimpo': { pagina: 'produto.html', params: 'p=mdl-abajur-garimpo', sel: {} },
    '/abajur-chuvisco': { pagina: 'produto.html', params: 'p=mdl-abajur-chuvisco', cartoes: true, sel: { madeira: 'Escolha a madeira (MDCIN):' } },
    '/pendente-barcaca': { pagina: 'produto.html', params: 'p=mdl-pendente-barcaca', cartoes: true, sel: { madeira: 'Escolha a madeira (MDL):' } },
    '/pendente-tamborim': { pagina: 'produto.html', params: 'p=mdl-pendente-tamborim', cartoes: 'esc', sel: {} },
    '/lustre-carreiro': { pagina: 'produto.html', params: 'p=mdl-lustre-carreiro', cartoes: true, sel: {} },
    '/pendente-badalo': { pagina: 'produto.html', params: 'p=mdl-pendente-badalo', cartoes: true, sel: { metal: 'Escolha o metal (MDCBD):' } },
    '/pendente-chapeu': { pagina: 'produto.html', params: 'p=mdl-pendente-chapeu', cartoes: true, sel: { metal: 'Escolha o metal (MDVIB):' } },
    '/luminaria-de-piso-lampiao': { pagina: 'produto.html', params: 'p=mdl-luminaria-de-piso-lampiao', sel: {} },
    '/luminaria-de-piso-campanario': { pagina: 'produto.html', params: 'p=mdl-luminaria-de-piso-campanario', sel: { madeira: 'Escolha a madeira (MDCN):' } },
    '/abajur-campanario': { pagina: 'produto.html', params: 'p=mdl-abajur-campanario', sel: { madeira: 'Escolha a madeira (MDCN):' } },
    '/luminaria-de-piso-palmito': { pagina: 'produto.html', params: 'p=mdl-luminaria-de-piso-palmito', sel: { acabamento: 'Escolha o tecido da cúpula em MDF (MDF3):' } },
    '/abajur-arquipelago': { pagina: 'produto.html', params: 'p=mdl-abajur-arquipelago', cartoes: true, sel: { madeira: 'Escolha a madeira (MDL):' } },
    '/mesa-lateral-bau': { pagina: 'produto.html', params: 'p=mdl-mesa-lateral-bau', derivacao: 208, cartoes: true, sel: { madeira: 'Escolha a madeira (MDCNP):' } },
    '/pendente-correnteza': { pagina: 'produto.html', params: 'p=mdl-pendente-correnteza', cartoes: true, sel: { madeira: 'Escolha a madeira (MDL):' } },
    // MDL-FIM
    // Ateliê Ipê: tecido + cor da madeira, linhas de preço na derivação 208
    ...Object.fromEntries(['cadeira-calice', 'cadeira-folhagem', 'poltrona-bruma', 'poltrona-talhe',
      // demais anúncios reativados em 25/11/2026 (T-160); ficam SEM 3D, por decisão de Matheus (a fábrica não tem o bloco): banqueta-cipo-estofada, cadeira-crescente, cadeira-aragem
      'banqueta-arcada', 'banqueta-alada', 'banqueta-malha', 'banqueta-enlace', 'banqueta-moldura', 'banqueta-laco', 'banqueta-contorno', 'banqueta-cipo', 'banqueta-seixo',
      'cadeira-alada', 'cadeira-enlace', 'cadeira-sinuosa', 'cadeira-afago', 'cadeira-trelica', 'cadeira-laco', 'cadeira-veleira', 'cadeira-elo', 'cadeira-cipo', 'cadeira-cipo-estofada', 'cadeira-seixo', 'cadeira-plisse', 'cadeira-totem', 'cadeira-arcada',
      'poltrona-repouso', 'poltrona-regaco', 'poltrona-esquadro', 'poltrona-cipo', 'poltrona-orbita', 'poltrona-tora-fixa']
      .map(u => ['/' + u, { pagina: 'produto.html', params: 'p=ipe-' + u, derivacao: 208, sel: { acabamento: 'Escolha o tecido (IPE):', madeira: 'Escolha a cor da madeira (IPE):' }, ...(['banqueta-malha', 'banqueta-moldura', 'banqueta-contorno'].includes(u) && { semPreco: true }) }])),   // semPreco: a altura fica na página e muda o preço
    // Ateliê Ipê, mesas de jantar (T-253, 21/12/2026): 208 = tampo (madeira, combinado, orgânico), tamanho em cartão com nome e cor da madeira
    ...Object.fromEntries('tangram estribo ogiva ilhos garca'.split(' ').map(n => ['/mesa-de-jantar-' + n, { pagina: 'produto.html', params: 'p=ipe-mesa-de-jantar-' + n, derivacao: 208, cartoes: true, sel: { madeira: 'Escolha a cor da madeira (IPE):' } }])),
    // T-284 (26/12/2026): peças que tinham bloco pronto
    ...Object.fromEntries((() => {
      const T = 'Escolha o tecido (VND):', C = 'Escolha o couro (VND):', TL = 'Escolha a tela (VND):', J = 'Escolha o acabamento do jequitibá (VND):', M = 'Escolha o acabamento da madeira (VND):', X = 'Escolha a cor do metal (VND):', L = 'Escolha a cor da lâmina de cinamomo (VND):';
      return [
        ['cama-chardonnay', { derivacao: 208, cartoes: true, sel: { acabamento: T, couro: C, telaLinha: TL, madeira: J } }],
        ['cama-syrah', { derivacao: 208, cartoes: true, sel: { acabamento: T, couro: C, madeira: L, metal: 'Escolha a cor do pé (VND):' } }],
        ['cama-grignolino', { derivacao: 208, cartoes: true, sel: { acabamento: T, madeira: J } }],
        ['carrinho-de-cha-moscatel', { cartoes: true, sel: { madeira: L, metal: X } }],
        ['luminaria-de-chao-bonarda', { sel: { madeira: M } }],
        ['mesa-auxiliar-cesanese', { sel: { acabamento: C, madeira: L, metal: X } }],
        ['mesa-de-centro-carmenere', { cartoes: true, sel: { madeira: J } }],
        ['mesa-de-jantar-sauvignon', { cartoes: true, sel: { madeira: M } }],
        ['poltrona-verduzzo', { derivacao: 208, sel: { acabamento: T, couro: C, madeira: J } }],
        ['recamier-bacchus', { derivacao: 208, sel: { acabamento: T, couro: C, madeira: M } }]
      ].map(([u, c]) => ['/' + u, { pagina: 'produto.html', params: 'p=vnd-' + u, ...c }]);
    })()),
    ...Object.fromEntries(['balanco-agave', 'balanco-ambar', 'balanco-magnolia', 'chaise-graca', 'chaise-miragem', 'balanco-eclipse', 'pufe-eclipse'].map(u => ['/' + u, { pagina: 'produto.html', params: 'p=sol-' + u, sel: { acabamento: 'Escolha o tecido (SOL):', tela: 'Escolha a cor da corda (SOL):', metal: 'Escolha a cor do alumínio (SOL):' } }])),
    '/rede-riviera': { pagina: 'produto.html', params: 'p=sol-rede-riviera', sel: { acabamento: 'Escolha o tecido (SOL):', tela: 'Escolha a cor da fita (SOL):', metal: 'Escolha a cor do alumínio (SOL):' } },
    ...Object.fromEntries(['mesa-de-centro-villa', 'mesa-de-canto-villa'].map(u => ['/' + u, { pagina: 'produto.html', params: 'p=sol-' + u, sel: { tela: 'Escolha a cor da corda (SOL):', metal: 'Escolha a cor do alumínio (SOL):' } }])),
    ...Object.fromEntries([['banqueta-cervo', 'cervo-banqueta'], ['cadeira-cervo', 'cervo-cadeira'], ['cadeira-darco', 'darco-cadeira'], ['cadeira-noma', 'noma-cadeira'], ['cadeira-dragao-do-mar', 'dragao-cadeira']].map(([u, k]) => ['/' + u, { pagina: 'produto.html', params: 'p=' + k, derivacao: 208, sel: { madeira: 'Escolha a madeira (AL):', acabamento: 'Escolha o acabamento (CRN):' } }])),
    '/mesa-de-jantar-espinela-redonda': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-espinela-redonda', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/mesa-de-jantar-topazio-redonda': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-topazio-redonda', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/mesa-lateral-alfinete': { pagina: 'produto.html', params: 'p=bru-mesa-lateral-alfinete', cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/banco-baguete': { pagina: 'produto.html', params: 'p=bru-banco-baguete', derivacao: 208, tamanho: 225, cartoes: true, bru: true, comp: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):', madeira: 'Escolha o acabamento da madeira (BRU):' } },
    '/poltrona-filigrana': { pagina: 'produto.html', params: 'p=bru-poltrona-filigrana', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/sofa-oregon': { pagina: 'produto.html', params: 'p=bur-sofa-oregon', derivacao: 208, cartoes: true, sel: { acabamento: 'Escolha o tecido: (BUR)' } },
    '/poltrona-oregon': { pagina: 'produto.html', params: 'p=bur-poltrona-oregon', derivacao: 208, sel: { acabamento: 'Escolha o tecido: (BUR)' } },
    ...Object.fromEntries(['cadeira-musa', 'banqueta-musa'].map(u => ['/' + u, { pagina: 'produto.html', params: 'p=mcb-' + u, derivacao: 208, sel: { acabamento: 'Escolha o tecido (MAR):', madeira: 'Escolha a madeira (MAR):' } }])),
    '/mesa-de-jantar-oculo': { pagina: 'produto.html', params: 'p=ipe-mesa-de-jantar-oculo', derivacao: 208, cartoes: true, acabOu: true, sel: { acabamento: 'Escolha o tecido da base (IPE):', couro: 'Escolha o couro da base (IPE):', madeira: 'Escolha a cor da madeira (IPE):' } },
    // Vindima: tecido e couro em personalizações separadas (a linha de preço diz qual vale), telas, madeira e,
    // nas camas, tamanho em cartões com nome (Solteiro, Casal, Queen, King); "cartoes" = outras escolhas em cartão
    ...Object.fromEntries((() => {
      const T = 'Escolha o tecido (VND):', C = 'Escolha o couro (VND):', TL = 'Escolha a tela (VND):', J = 'Escolha o acabamento do jequitibá (VND):', M = 'Escolha o acabamento da madeira (VND):';
      return [
        ['cama-pinotage', { derivacao: 208, cartoes: true, sel: { acabamento: T, couro: C, madeira: J } }],
        ['cadeira-gamay', { derivacao: 208, sel: { acabamento: T, couro: C, madeira: M } }],
        ['recamier-friulano', { derivacao: 208, sel: { acabamento: T, couro: C, madeira: M } }],
        ['cama-riesling', { derivacao: 208, cartoes: true, sel: { acabamento: TL, madeira: J } }],
        ['cama-tannat', { derivacao: 208, cartoes: true, sel: { acabamento: T, couro: C, telaLinha: TL, madeira: M } }],
        ['cadeira-moscato', { derivacao: 208, cartoes: true, sel: { acabamento: T, couro: C, tela: TL, madeira: M } }],
        ['cama-viognier', { cartoes: true, sel: { madeira: J } }],
        ['cama-verdicchio', { cartoes: true, sel: { madeira: J } }],
        ['poltrona-trebbiano', { sel: { acabamento: 'Escolha o couro da poltrona (VND):', madeira: J } }],
        ['cadeira-trebbiano', { derivacao: 208, cartoes: true, sel: { acabamento: T, couro: C, tela: TL, madeira: J } }],
        ['cama-teroldego', { cartoes: true, sel: { madeira: J } }]
      ].map(([u, c]) => ['/' + u, { pagina: 'produto.html', params: 'p=vnd-' + u, ...c }]);
    })()),
    // Vindima, fase 2 (mesas, aparadores, cômodas, luminárias…): L = móvel em lâmina (a madeira é um cartão e cada madeira tem
    // a sua personalização de cor; o 3D manda o nome da personalização), J/M = madeira maciça, X = metal, TL = tela
    ...Object.fromEntries((() => {
      const J = 'Escolha o acabamento do jequitibá (VND):', M = 'Escolha o acabamento da madeira (VND):', X = 'Escolha a cor do metal (VND):', TL = 'Escolha a tela (VND):', L = 'Escolha a cor da lâmina de cinamomo (VND):';
      const lam = 'mesa-auxiliar-glera aparador-sagrantino mesa-auxiliar-fiano aparador-pecorino mesa-de-centro-zinfandel mesa-de-centro-tempranillo mesa-auxiliar-tempranillo mesa-de-cabeceira-alvarinho mesa-auxiliar-semillon mesa-auxiliar-lambrusco mesa-de-centro-pinot-com-tampo-de-espelho mesa-auxiliar-pinot mesa-de-cabeceira-marselan comoda-marselan'.split(' ').map(u => [u, { cartoes: true, sel: { madeira: L, metal: X } }]);
      const lamSemMetal = 'mesa-de-jantar-gamay-com-tampo-macico mesa-de-jantar-gamay-com-tampo-laminado mesa-de-centro-sangiovese mesa-de-jantar-moscato espelho-greco comoda-tannat'.split(' ').map(u => [u, { cartoes: true, sel: { madeira: L } }]);
      const jeq = 'escrivaninha-albarino mesa-de-cabeceira-saperavi comoda-saperavi cristaleira-kerner mesa-de-cabeceira-viognier mesa-de-cabeceira-verdicchio comoda-verdicchio mesa-de-cabeceira-mencia'.split(' ').map(u => [u, { sel: { madeira: J } }]);
      const mad = 'estante-chardonnay cabideiro-ciliegiolo cabideiro-monastrell'.split(' ').map(u => [u, { sel: { madeira: M } }]);
      return [...lam, ...lamSemMetal, ...jeq, ...mad,
        ['mesa-de-centro-corvina', { sel: { madeira: M } }],
        ['mesa-de-centro-negroamaro', { sel: { madeira: J, metal: X } }],
        ['buffet-bual', { sel: { madeira: J, metal: X } }],
        ['aparador-parellada', { sel: { madeira: M, metal: X } }],
        ['aparador-sercial', { sel: { madeira: M, metal: X } }],
        ['mesa-de-jogos-nerello', { sel: { madeira: J, acabamento: 'Escolha a cor do feltro (VND):' } }],
        ['estante-freisa', { cartoes: true, sel: { madeira: J } }],
        // com tela: a linha de preço (derivação 208) é o tipo de tela
        ['mesa-de-cabeceira-riesling', { derivacao: 208, cartoes: true, sel: { tela: TL, madeira: J } }],
        ['luminaria-de-chao-zweigelt', { derivacao: 208, cartoes: true, sel: { tela: TL, madeira: M } }],
        ['luminaria-de-chao-furmint', { derivacao: 208, cartoes: true, sel: { tela: TL, madeira: M } }],
        ['mesa-de-centro-chenin', { derivacao: 208, cartoes: true, sel: { tela: TL, madeira: J } }],
        ['mesa-auxiliar-carmenere', { derivacao: 208, cartoes: true, sel: { tela: TL, madeira: J } }],
        ['buffet-moscato', { derivacao: 208, cartoes: true, sel: { tela: TL, madeira: L } }]
      ].map(([u, c]) => ['/' + u, { pagina: 'produto.html', params: 'p=vnd-' + u, ...c }]);
    })()),
    // Combinare: tecido (linhas na derivação 208), madeira, pintura epóxi (metal) e recouro; sofás e alguns pufes com tamanho (derivação 2)
    ...Object.fromEntries((() => {
      const T = 'Escolha o tecido (SUP):', M = 'Escolha a madeira (SUP):', E = 'Escolha a pintura epóxi (SUP):', R = 'Escolha o recouro (SUP):';
      const base = { acabamento: T, madeira: M, metal: E };
      return [
        ...'poltrona-avana poltrona-bethara poltrona-cloara poltrona-flexara poltrona-florena poltrona-gavena poltrona-jasvara poltrona-kairona-com-mesa-lateral poltrona-lorana poltrona-lucara poltrona-maisara poltrona-manira poltrona-marvella poltrona-melora poltrona-oxfel poltrona-perlina poltrona-unora poltrona-windara pufe-florena pufe-parina pufe-belara poltrona-giuliara poltrona-senzia poltrona-drevia pufe-lunara pufe-serrana pufe-classena poltrona-embrace poltrona-serena poltrona-soul poltrona-soft poltrona-xilo poltrona-delicata poltrona-belinha poltrona-bela poltrona-luna poltrona-ivy poltrona-ceu poltrona-olivia cadeira-ava cadeira-jasmin namoradeira-jasmin'.split(' ').map(u => [u, { sel: base }]),
        ...'poltrona-galena poltrona-lizara poltrona-parina pufe-framera poltrona-frame'.split(' ').map(u => [u, { sel: { ...base, tela: R } }]),
        ...'pufe-clubia-055cm pufe-hapera-048cm sofa-avana-reto-1-50-m sofa-mattea-reto-1-50-m sofa-mezzara-reto-1-50-m sofa-olvera-reto-1-50-m sofa-tamara-reto-1-50-m sofa-mondara-reto-1-50-m sofa-sharena-2-bracos-1-80-m sofa-belora-2-bracos-1-80-m sofa-confera-1-80-m'.split(' ').map(u => [u, { tamanho: 2, sel: base }])
      ].map(([u, c]) => ['/' + u + '-essencial', { pagina: 'produto.html', params: 'p=cmb-' + u, derivacao: 208, ...c }]);
    })()),
    // Buriti, Cama Belluno: tecido + tamanho em cartões com nome ("Para colchão de 138 cm"), derivação 186
    '/cama-belluno': { pagina: 'produto.html', params: 'p=bur-cama-belluno', derivacao: 208, cartoes: true, sel: { acabamento: 'Escolha o tecido: (BUR)' } },
    // Marcobin: tecido (linhas Essencial/Premium na derivação 208), madeira e, nas Natura, metal do encosto.
    // "Tecido das costas", altura do assento e cor do vidro continuam só na página (o 3D não mexe neles).
    ...Object.fromEntries((() => {
      const T = 'Escolha o tecido (MAR):', M = 'Escolha a madeira (MAR):', ME = 'Escolha o acabamento do metal (MAR):';
      const est = { derivacao: 208, sel: { acabamento: T, madeira: M } };
      return [
        ...'banqueta-bosque poltrona-galho poltrona-oasis'.split(' ').map(u => [u, u, est]),
        ...'cadeira-bosque banqueta-moara-encosto-estofado cadeira-moara-encosto-estofado banqueta-nubia-giratoria banqueta-prince-giratoria banqueta-sara-fixa banqueta-tria cadeira-tria cadeira-tria-com-braco cadeira-agata-encosto-estofado cadeira-aida-giratoria cadeira-anne-fixa cadeira-anne-giratoria cadeira-atenas-com-braco cadeira-laura-encosto-estofado cadeira-laura-com-braco-encosto-estofado cadeira-quaddra cadeira-quaddra-com-braco cadeira-sofia-giratoria poltrona-oca puff-oasis'.split(' ').map(u => [u + '-marcobin', u, est]),
        ...'banqueta-natura-estofada cadeira-natura-estofada banqueta-natura-palha cadeira-natura-palha'.split(' ').map(u => [u, u, { derivacao: 208, sel: { acabamento: T, madeira: M, metal: ME } }]),
        ['mesa-de-centro-jaspe', 'mesa-de-centro-jaspe', { sel: { madeira: M } }],
        ...'bistro-doha-tampo-em-lamina-de-madeira bistro-doha-tampo-em-vidro'.split(' ').map(u => [u + '-marcobin', u, { sel: { madeira: M } }])
      ].map(([url, u, c]) => ['/' + url, { pagina: 'produto.html', params: 'p=mcb-' + u, ...c }]);
    })()),
    // Share: tecido + madeira, três linhas de preço (derivação 208), sem tamanhos
    '/cadeira-tainhas': { pagina: 'produto.html', params: 'p=ser-cadeira-tainhas', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    '/cadeira-bento': { pagina: 'produto.html', params: 'p=ser-cadeira-bento', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    '/poltrona-canela': { pagina: 'produto.html', params: 'p=ser-poltrona-canela', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    '/poltrona-gramado': { pagina: 'produto.html', params: 'p=ser-poltrona-gramado', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    '/puff-gramado': { pagina: 'produto.html', params: 'p=ser-puff-gramado', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    '/cadeira-malacara': { pagina: 'produto.html', params: 'p=ser-cadeira-malacara', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    '/cadeira-ivoti': { pagina: 'produto.html', params: 'p=ser-cadeira-ivoti', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    '/cadeira-encantado': { pagina: 'produto.html', params: 'p=ser-cadeira-encantado', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    '/cadeira-guapore': { pagina: 'produto.html', params: 'p=ser-cadeira-guapore', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    '/cadeira-caracol': { pagina: 'produto.html', params: 'p=ser-cadeira-caracol', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    '/cadeira-serafina': { pagina: 'produto.html', params: 'p=ser-cadeira-serafina', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    '/cadeira-piratini': { pagina: 'produto.html', params: 'p=ser-cadeira-piratini', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    '/poltrona-ronda': { pagina: 'produto.html', params: 'p=ser-poltrona-ronda', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    '/cadeira-itaimbe': { pagina: 'produto.html', params: 'p=ser-cadeira-itaimbe', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    '/cadeira-joaneta': { pagina: 'produto.html', params: 'p=ser-cadeira-joaneta', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    '/cadeira-canela': { pagina: 'produto.html', params: 'p=ser-cadeira-canela', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    '/banqueta-joaneta': { pagina: 'produto.html', params: 'p=ser-banqueta-joaneta', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    '/cadeira-ferradura': { pagina: 'produto.html', params: 'p=ser-cadeira-ferradura', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    '/cadeira-monte-belo': { pagina: 'produto.html', params: 'p=ser-cadeira-monte-belo', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    '/cadeira-ametista': { pagina: 'produto.html', params: 'p=ser-cadeira-ametista', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    '/cadeira-barao': { pagina: 'produto.html', params: 'p=ser-cadeira-barao', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    '/cadeira-cambara': { pagina: 'produto.html', params: 'p=ser-cadeira-cambara', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    '/banqueta-guapore': { pagina: 'produto.html', params: 'p=ser-banqueta-guapore', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    '/cadeira-taquara': { pagina: 'produto.html', params: 'p=ser-cadeira-taquara', derivacao: 208, sel: { acabamento: 'Escolha o tecido (SER):', madeira: 'Escolha a madeira (SER):' } },
    /*BRU-INI Ateliê Brunido*/
    '/cadeira-alianca': { pagina: 'produto.html', params: 'p=bru-cadeira-alianca', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/cadeira-bombe': { pagina: 'produto.html', params: 'p=bru-cadeira-bombe', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/cadeira-briolette': { pagina: 'produto.html', params: 'p=bru-cadeira-briolette', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/cadeira-calcedonia': { pagina: 'produto.html', params: 'p=bru-cadeira-calcedonia', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/cadeira-carre': { pagina: 'produto.html', params: 'p=bru-cadeira-carre', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/cadeira-esmeralda': { pagina: 'produto.html', params: 'p=bru-cadeira-esmeralda', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/cadeira-heliodoro': { pagina: 'produto.html', params: 'p=bru-cadeira-heliodoro', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/cadeira-marquise': { pagina: 'produto.html', params: 'p=bru-cadeira-marquise', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/cadeira-navete': { pagina: 'produto.html', params: 'p=bru-cadeira-navete', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/cadeira-roseta': { pagina: 'produto.html', params: 'p=bru-cadeira-roseta', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/cadeira-solitario': { pagina: 'produto.html', params: 'p=bru-cadeira-solitario', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/cadeira-turmalina': { pagina: 'produto.html', params: 'p=bru-cadeira-turmalina', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/cadeira-zircao': { pagina: 'produto.html', params: 'p=bru-cadeira-zircao', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/banqueta-cornalina-assento-65-cm': { pagina: 'produto.html', params: 'p=bru-banqueta-cornalina', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/banqueta-cornalina-assento-76-cm': { pagina: 'produto.html', params: 'p=bru-banqueta-cornalina', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/banqueta-cornalina': { pagina: 'produto.html', params: 'p=bru-banqueta-cornalina', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/banqueta-roseta-assento-65-cm': { pagina: 'produto.html', params: 'p=bru-banqueta-roseta', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/banqueta-roseta-assento-76-cm': { pagina: 'produto.html', params: 'p=bru-banqueta-roseta', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/banqueta-roseta': { pagina: 'produto.html', params: 'p=bru-banqueta-roseta', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/poltrona-cabochao-giratoria': { pagina: 'produto.html', params: 'p=bru-poltrona-cabochao-giratoria', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/poltrona-entrelace': { pagina: 'produto.html', params: 'p=bru-poltrona-entrelace', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/poltrona-faceta': { pagina: 'produto.html', params: 'p=bru-poltrona-faceta', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/poltrona-pensil': { pagina: 'produto.html', params: 'p=bru-poltrona-pensil', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/poltrona-serpentina': { pagina: 'produto.html', params: 'p=bru-poltrona-serpentina', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/puff-serpentina': { pagina: 'produto.html', params: 'p=bru-puff-serpentina', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/chaise-entrelace': { pagina: 'produto.html', params: 'p=bru-chaise-entrelace', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/banco-argola-120-cm': { pagina: 'produto.html', params: 'p=bru-banco-argola-120-cm', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/banco-argola-140-cm': { pagina: 'produto.html', params: 'p=bru-banco-argola-140-cm', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/banco-argola-160-cm': { pagina: 'produto.html', params: 'p=bru-banco-argola-160-cm', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/banco-manchete-65-5-cm': { pagina: 'produto.html', params: 'p=bru-banco-manchete-65-5-cm', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/banco-manchete-90-cm': { pagina: 'produto.html', params: 'p=bru-banco-manchete-90-cm', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/banco-manchete-120-cm': { pagina: 'produto.html', params: 'p=bru-banco-manchete-120-cm', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/banco-manchete-140-cm': { pagina: 'produto.html', params: 'p=bru-banco-manchete-140-cm', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/banco-manchete-160-cm': { pagina: 'produto.html', params: 'p=bru-banco-manchete-160-cm', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    // T-263: anúncio único com 208 composta 'Linha · Estrutura' (o widget separa em Linha + Estrutura); comp liga a leitura e a marcação pelos botões sfc-esc
    '/banco-manchete': { pagina: 'produto.html', params: 'p=bru-banco-manchete', derivacao: 208, tamanho: 225, cartoes: true, bru: true, comp: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/banco-argola': { pagina: 'produto.html', params: 'p=bru-banco-argola', derivacao: 208, tamanho: 225, cartoes: true, bru: true, comp: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/banco-tiara': { pagina: 'produto.html', params: 'p=bru-banco-tiara', derivacao: 208, tamanho: 225, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/banco-trilogia': { pagina: 'produto.html', params: 'p=bru-banco-trilogia', derivacao: 208, cartoes: true, bru: true, sel: { acabamento: 'Escolha o tecido (BRU):', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/aparador-argola': { pagina: 'produto.html', params: 'p=bru-aparador-argola', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/aparador-pave': { pagina: 'produto.html', params: 'p=bru-aparador-pave', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/aparador-chancela-120-cm': { pagina: 'produto.html', params: 'p=bru-aparador-chancela-120-cm', cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):' } },
    '/aparador-chancela-140-cm': { pagina: 'produto.html', params: 'p=bru-aparador-chancela-140-cm', cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):' } },
    '/aparador-chancela-160-cm': { pagina: 'produto.html', params: 'p=bru-aparador-chancela-160-cm', cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):' } },
    '/aparador-chancela-180-cm': { pagina: 'produto.html', params: 'p=bru-aparador-chancela-180-cm', cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):' } },
    '/aparador-chancela': { pagina: 'produto.html', params: 'p=bru-aparador-chancela', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):' } },
    '/aparador-fecho': { pagina: 'produto.html', params: 'p=bru-aparador-fecho', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/aparador-malaquita': { pagina: 'produto.html', params: 'p=bru-aparador-malaquita', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/aparador-pingente': { pagina: 'produto.html', params: 'p=bru-aparador-pingente', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/aparador-pirita-120-cm': { pagina: 'produto.html', params: 'p=bru-aparador-pirita-120-cm', cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):' } },
    '/aparador-pirita-140-cm': { pagina: 'produto.html', params: 'p=bru-aparador-pirita-140-cm', cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):' } },
    '/aparador-pirita-160-cm': { pagina: 'produto.html', params: 'p=bru-aparador-pirita-160-cm', cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):' } },
    '/aparador-pirita-180-cm': { pagina: 'produto.html', params: 'p=bru-aparador-pirita-180-cm', cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):' } },
    '/aparador-pirita': { pagina: 'produto.html', params: 'p=bru-aparador-pirita', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):' } },
    '/aparador-quilate': { pagina: 'produto.html', params: 'p=bru-aparador-quilate', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/aparador-relicario': { pagina: 'produto.html', params: 'p=bru-aparador-relicario', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/aparador-vermeil': { pagina: 'produto.html', params: 'p=bru-aparador-vermeil', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/buffet-paladio': { pagina: 'produto.html', params: 'p=bru-buffet-paladio', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/carrinho-bar-buril': { pagina: 'produto.html', params: 'p=bru-carrinho-bar-buril', cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/carrinho-bar-monograma': { pagina: 'produto.html', params: 'p=bru-carrinho-bar-monograma', cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/mesa-de-centro-entrelace': { pagina: 'produto.html', params: 'p=bru-mesa-de-centro-entrelace', cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/mesa-de-jantar-camafeu': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-camafeu', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/mesa-de-jantar-chancela-140-x-80-cm': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-chancela-140-x-80-cm', cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):' } },
    '/mesa-de-jantar-chancela-160-x-80-cm': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-chancela-160-x-80-cm', cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):' } },
    '/mesa-de-jantar-chancela-180-x-90-cm': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-chancela-180-x-90-cm', cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):' } },
    '/mesa-de-jantar-chancela-200-x-100-cm': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-chancela-200-x-100-cm', cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):' } },
    '/mesa-de-jantar-chancela-220-x-110-cm': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-chancela-220-x-110-cm', cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):' } },
    '/mesa-de-jantar-chancela-240-x-120-cm': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-chancela-240-x-120-cm', cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):' } },
    '/mesa-de-jantar-chancela': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-chancela', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):' } },
    '/mesa-de-jantar-cravacao': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-cravacao', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/mesa-de-jantar-fluorita-redonda-120-cm': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-fluorita-redonda-120-cm', cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):' } },
    '/mesa-de-jantar-fluorita-redonda': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-fluorita-redonda', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):' } },
    '/mesa-de-jantar-fluorita-redonda-140-cm': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-fluorita-redonda-140-cm', cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):' } },
    '/mesa-de-jantar-fluorita-redonda-160-cm': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-fluorita-redonda-160-cm', cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):' } },
    '/mesa-de-jantar-grumet': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-grumet', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/mesa-de-jantar-madreperola': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-madreperola', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/mesa-de-jantar-pave': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-pave', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/mesa-de-jantar-pingente': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-pingente', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/mesa-de-jantar-quilate': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-quilate', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/mesa-de-jantar-tanzanita': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-tanzanita', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/mesa-de-jantar-topazio': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-topazio', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/mesa-de-jantar-trapezio': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-trapezio', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/mesa-de-jantar-turmalina-redonda': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-turmalina-redonda', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/mesa-de-jantar-vermeil': { pagina: 'produto.html', params: 'p=bru-mesa-de-jantar-vermeil', tamanho: 225, cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    '/mesa-lateral-kunzita': { pagina: 'produto.html', params: 'p=bru-mesa-lateral-kunzita', cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):' } },
    '/mesa-lateral-rodio': { pagina: 'produto.html', params: 'p=bru-mesa-lateral-rodio', cartoes: true, bru: true, tampo: true, sel: { madeira: 'tampo', metal: 'Escolha a cor do aço pintado (BRU):', laca: 'Escolha o banho do inox (BRU):' } },
    /*BRU-FIM*/
    '/cadeira-cartier': {
      pagina: 'produto.html', params: 'p=cartier-cadeira',
      sel: { madeira: 'Escolha a madeira (AL):', tela: 'Escolha a tela (AL):' }
    },
    // Zomm: as escolhas ficam no bloco sfc-zomx do anúncio (tampo, cor, madeira, tamanho, canto); zomx liga a leitura e a marcação por ele
    '/mesa-de-jantar-alpendre': { pagina: 'produto.html', params: 'p=zom-mesa-de-jantar-alpendre', tamanho: 220, cartoes: true, derivacao: 208, zomx: { canto: 'Escolha o canto do tampo (ZOM):' }, sel: {} },
    // zomx: nome da personalização de cada passo que o anúncio tem depois do tamanho (formato, borda, canto); vazio = só tampo, madeira e tamanho
    '/mesa-de-jantar-beiral': { pagina: 'produto.html', params: 'p=zom-mesa-de-jantar-beiral', tamanho: 240, cartoes: true, derivacao: 208, zomx: { formato: 'Escolha o formato do tampo (ZOM):', borda: 'Escolha a borda do tampo (ZOM):', canto: 'Escolha o canto do tampo (ZOM):' }, sel: {} },
    '/mesa-de-jantar-soleira': { pagina: 'produto.html', params: 'p=zom-mesa-de-jantar-soleira', tamanho: 240, cartoes: true, derivacao: 208, zomx: { formato: 'Escolha o formato do tampo (ZOM):', borda: 'Escolha a borda do tampo (ZOM):', canto: 'Escolha o canto do tampo (ZOM):' }, sel: {} },
    '/mesa-de-jantar-varanda': { pagina: 'produto.html', params: 'p=zom-mesa-de-jantar-varanda', tamanho: 240, cartoes: true, derivacao: 208, zomx: { formato: 'Escolha o formato do tampo (ZOM):' }, sel: {} },
    '/mesa-de-jantar-quintal': { pagina: 'produto.html', params: 'p=zom-mesa-de-jantar-quintal', tamanho: 260, cartoes: true, derivacao: 208, zomx: {}, sel: {} },
    // Zomm, as outras 39 (T-224, 18/12/2026). Passos de cada anúncio: f = formato, b = borda, c = canto, m = tampo menor e a cor dele; o 3º campo é o nome próprio do formato (Chalé e Paiol)
    ...Object.fromEntries([
      ['terreiro'], ['casarao', 'bc'], ['varal', 'c'], ['planalto', 'c'], ['taipa'], ['oval-garoa', 'b'], ['redonda-orvalho', 'b'], ['oval-lagoa', 'b'], ['redonda-poente', 'b'], ['redonda-gamela', 'b'],
      ['redonda-riacho', 'b'], ['chapada', 'fc'], ['vargem', 'b'], ['sereno', 'b'], ['mirante', 'fbc'], ['caramanchao', 'fbc'], ['moenda'], ['cerrado', 'b'], ['cachoeira', 'b'], ['chacara'],
      ['copa', 'b'], ['batente'], ['pilao'], ['rancho'], ['paiol', 'fb', ' Paiol'], ['redonda-pomar', 'b'], ['sobrado', 'bc'], ['porteira', 'b'], ['cancela'], ['jirau'],
      ['redonda-cisterna', 'b'], ['redonda-ribeirao', 'b'], ['vereda', 'b'], ['coxilha'], ['chale', 'fb', ' Chalé'], ['tulha', 'm'], ['engenho', 'm'], ['redonda-acude'], ['assoalho', 'bc']
    ].map(([n, passos = '', proprio = '']) => {
      const tem = k => passos.includes(k), zomx = {};
      if (tem('f')) zomx.formato = 'Escolha o formato do tampo' + proprio + ' (ZOM):';
      if (tem('b')) zomx.borda = 'Escolha a borda do tampo (ZOM):';
      if (tem('c')) zomx.canto = 'Escolha o canto do tampo (ZOM):';
      if (tem('m')) zomx.menor = { p: 'Escolha o tampo menor (ZOM):', ts: ['TS', 'Escolha o tampo TS (ZOM):'], vidro: ['Vidro pintado', 'Escolha a cor do vidro (ZOM):'] };
      return ['/mesa-de-jantar-' + n, { pagina: 'produto.html', params: 'p=zom-mesa-de-jantar-' + n, tamanho: 240, cartoes: true, derivacao: 208, zomx, sel: {} }];
    })),
  };
  const cfg = PRODUTOS[location.pathname.replace(/\/+$/, '')];
  /* T-299 v5 (item 10): tabela para preencher EM LOTE o acabamento da foto de capa de cada anúncio. Enquanto o cliente não escolhe, o 3D abre nesse acabamento (ver estadoDaPagina).
     Formato: '/caminho-do-anuncio': { acabamento: 'nome da amostra', madeira: '…', metal: '…', tela: '…', laca: '…' } — só as chaves que o 3D daquele produto segue, com o nome igual ao da cartela da página.
     Vazia de propósito: só entra acabamento com fonte (foto conferida com o mostruário ou registro do cadastro); sem fonte, o anúncio fica de fora e o 3D abre no padrão, como hoje. */
  const CAPAS = {};
  try { const cp = CAPAS[location.pathname.replace(/\/+$/, '')]; if (cfg && cp && !cfg.capa) cfg.capa = cp; } catch (e) {}
  if (!cfg) return;

  const zz = ms => new Promise(r => setTimeout(r, ms));
  const sel = nome => document.querySelector('select.select-personaliza[name="' + nome.replace(/"/g, '\\"') + '"]');
  // Ateliê Brunido, bancos com 208 composta (cfg.comp): a escolha de cada passo do widget (208 linha, 223 estrutura, 225 tamanho); sem botão marcado, lê a composta
  const escMarcado = k => (document.querySelector('.sfc-esc-c[data-d="' + k + '"][aria-pressed="true"]') || { dataset: {} }).dataset.i || '';   // Msul (T-297): cartão marcado numa etapa do painel de escolhas
  const compEsc = d => { const b = document.querySelector('.sfc-esc-c[data-d="' + d + '"][aria-pressed="true"]'); if (b) return b.dataset.i || ''; if (d === 225) return ''; const t = (document.querySelector('[class*="variacao-area-id-208"] button')?.innerText || '').split(' · '); return t.length === 2 ? t[d === 208 ? 0 : 1].trim() : ''; };
  const evento = (nome, dados) => { try { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: nome }, dados || {})); if (typeof window.gtag === 'function') window.gtag('event', nome, dados || {}); } catch (e) {} };

  /* ---------- estilo ---------- */
  const css = document.createElement('style');
  css.textContent = `
    #sfc3d-btn{position:absolute;top:12px;right:12px;z-index:6;display:inline-flex;align-items:center;gap:8px;border:1px solid rgba(59,71,48,.18);border-radius:999px;background:rgba(255,255,255,.94);color:#1B1F17;padding:9px 14px 9px 11px;font:500 13px/1 Roboto,system-ui,sans-serif;cursor:pointer;box-shadow:0 2px 10px rgba(27,31,23,.10);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
    #sfc3d-btn:hover{background:#3B4730;color:#fff;border-color:#3B4730}
    #sfc3d-btn:focus-visible{outline:2px solid #3B4730;outline-offset:3px}
    #sfc3d-btn svg{width:18px;height:18px;flex:none}
    #sfc3d-modal{position:fixed;inset:0;z-index:2147483000;background:rgba(27,31,23,.62);display:flex;align-items:center;justify-content:center}
    #sfc3d-caixa{position:relative;display:flex;flex-direction:column;width:100%;height:100%;background:#fff;overflow:hidden}
    #sfc3d-topo{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:10px 12px 10px 18px;border-bottom:1px solid rgba(59,71,48,.14);font:700 11px/1 Roboto,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:#3B4730;flex:none}
    #sfc3d-fechar{border:0;background:#F6F6F5;color:#1B1F17;border-radius:999px;width:36px;height:36px;font-size:20px;line-height:1;cursor:pointer}
    #sfc3d-fechar:hover{background:#D8DBD6}
    #sfc3d-fechar:focus-visible{outline:2px solid #3B4730;outline-offset:2px}
    #sfc3d-modal iframe{flex:1;width:100%;border:0;display:block;background:#fff}
    #sfc3d-aviso{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);z-index:2147483001;background:#1B1F17;color:#fff;border-radius:999px;padding:11px 18px;font:500 14px/1.2 Roboto,system-ui,sans-serif;box-shadow:0 6px 24px rgba(0,0,0,.2);max-width:calc(100vw - 32px);text-align:center}
    @media (min-width:900px){#sfc3d-caixa{width:min(1280px,94vw);height:min(860px,92vh);border-radius:28px;box-shadow:0 30px 80px rgba(0,0,0,.35)}}
    #sfc3d-pop{display:none}
    html.sfc-rc-on.sfc-rc-dk .sfc-rc-p #sfc3d-pop{display:block;grid-column:1;grid-row:2;position:relative;z-index:1;min-width:0;min-height:0;background:#fff;border-right:1px solid #e9e9e5;opacity:0;pointer-events:none;transition:opacity .8s ease}
    html.sfc-rc-on.sfc-rc-dk .sfc-rc-p #sfc3d-pop.is-on{opacity:1;pointer-events:auto}
    #sfc3d-pop iframe{position:absolute;top:0;left:0;width:100%;height:100%;border:0;display:block;background:#fff}
    #sfc3d-pop span{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);padding:7px 13px;border-radius:999px;background:rgba(255,255,255,.88);border:1px solid #e9e9e5;color:#6b6f66;font:500 12px/1 Manrope,Roboto,system-ui,sans-serif;letter-spacing:0;white-space:nowrap;pointer-events:none}
    @media (prefers-reduced-motion:reduce){html.sfc-rc-on.sfc-rc-dk .sfc-rc-p #sfc3d-pop{transition:none}}
  `;
  document.head.appendChild(css);

  /* ---------- botão sobre a foto ---------- */
  function poeBotao() {
    if (document.getElementById('sfc3d-btn')) return;
    const galeria = document.querySelector('#container-swiper') || document.querySelector('.gallery-container') || document.querySelector('#block-imagem');
    if (!galeria) return;
    if (getComputedStyle(galeria).position === 'static') galeria.style.position = 'relative';
    const b = document.createElement('button');
    b.id = 'sfc3d-btn'; b.type = 'button';
    b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><path d="M12 2.8 20 7v10l-8 4.2L4 17V7l8-4.2Z"/><path d="M4 7l8 4.2L20 7M12 11.2v10"/></svg><span>Personalize em 3D</span>';
    b.addEventListener('click', abre);
    galeria.appendChild(b);
  }
  poeBotao();
  setInterval(poeBotao, 1000);   // o tema refaz a galeria às vezes; o botão volta sozinho

  /* ---------- leitura da página ---------- */
  function precosPorLinha() {
    const out = {};
    // produto com "Preço sob consulta": o pop-up não mostra preço nenhum
    // com tamanho o preço depende de duas escolhas (linha × tamanho): o pop-up não mostra preço para não errar
    if (!cfg.derivacao || cfg.tamanho || cfg.cartoes || cfg.semPreco || document.querySelector('.sfc-sc-oculto, .sfc-sc-box')) return out;   // semPreco: outra escolha da página (ex.: modelo fixo ou giratório) muda o preço
    try {
      const txt = [...document.scripts].map(s => s.textContent).find(t => t.includes('derivacoes_produto') && t.includes('"deri_id":' + cfg.derivacao)) || '';
      // [^{}] mantém a leitura dentro do mesmo item (sem isso pega o preço de um produto sugerido)
      const re = new RegExp('"valor":"(\\d+(?:\\.\\d+)?)","valor_de"[^{}]{0,400}?"derivacoes_produto":\\[\\{[^{}]{0,300}?"deri_id":' + cfg.derivacao + '[^{}]{0,200}?"derivacao":"([^"]+)"', 'g');
      let m; while ((m = re.exec(txt))) {
        const nome = JSON.parse('"' + m[2] + '"');
        out[nome] = Number(m[1]).toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
      }
    } catch (e) {}
    return out;
  }
  // tamanho escolhido na página (cartão marcado), em cm de largura
  const tamanhoAtual = () => { const c = (cfg.bru && [...document.querySelectorAll('.sfc-tamc.is-on')].find(x => parseInt(x.dataset.tam, 10))) || document.querySelector('.sfc-tamc.is-on'); return c ? parseInt(c.dataset.tam, 10) || '' : ''; };
  async function trocaTamanho(cm) {
    if (!cfg.tamanho || !cm) return true; if (tamanhoAtual() === +cm) return true;
    const c = [...document.querySelectorAll('.sfc-tamc')].find(b => parseInt(b.dataset.tam, 10) === +cm); if (!c) return false;
    c.click(); for (let i = 0; i < 25; i++) { await zz(200); if (tamanhoAtual() === +cm) { await zz(500); return true; } }
    return false;
  }
  // cartões com nome (tamanho de cama, tipo de encosto): os marcados na página e a troca por nome
  const cartEsc = cfg.cartoes === 'esc';   // tamanho e linha juntos em ids próprios (2 e 19): só os botões do painel de escolhas guardam o que está marcado
  const nomeCartao = c => c.dataset.tam || c.dataset.linha || c.dataset.i, todosCartoes = () => cartEsc ? [...document.querySelectorAll('.sfc-esc-c[data-d="19"]'), ...document.querySelectorAll('.sfc-esc-c[data-d="2"]')] : [...document.querySelectorAll('.sfc-linha, .sfc-tamc')];   // linha antes: trocá-la desmarca o tamanho
  const cartoesAtuais = () => todosCartoes().filter(c => c.classList.contains('is-on')).map(nomeCartao);
  async function trocaCartoes(nomes, volta) {
    if (!cfg.cartoes || !nomes || !nomes.length) return true; let ok = true;
    for (const nome of nomes) {
      const c = todosCartoes().find(b => nomeCartao(b) === nome); if (!c) { ok = false; continue; }
      if (c.classList.contains('is-on')) continue;
      c.click(); let feito = false;
      for (let i = 0; i < (cartEsc ? 8 : 25) && !feito; i++) { await zz(200); feito = cartoesAtuais().includes(nome); }
      if (feito) await zz(500); else ok = false;
    }
    if (!ok && cartEsc && !volta) return trocaCartoes(nomes, true);   // a linha pode estar bloqueada pelo tamanho antigo: depois de trocá-lo, tenta de novo
    return ok;
  }
  // a personalização que guarda o acabamento depende da linha: couro e tela têm lista própria em alguns anúncios
  const selAcab = linha => linha === 'Couro legítimo' && cfg.sel.couro ? cfg.sel.couro : /^Tela/.test(linha || '') && cfg.sel.telaLinha ? cfg.sel.telaLinha : cfg.sel.acabamento;
  // trama como linha (Solenne: corda ou fibra): cada linha tem a sua personalização de cor (cfg.tramas = { linha: chave em sel })
  const selTela = linha => (cfg.tramas && cfg.sel[cfg.tramas[linha]]) || (cfg.ou && Object.values(cfg.ou).find(n => sel(n)?.value)) || cfg.sel.tela;   // cfg.ou = { grupo: seletor }: duas listas de trama, o cliente escolhe uma OU outra
  // Zomm: estado do bloco de escolhas e os tamanhos à venda de cada item de preço (dos filhos do anúncio)
  // medida completa do cartão de tamanho ("180x90"; redonda, "140x140"): há mesas com o mesmo comprimento em duas medidas
  const zomxMed = s => { const n = String(s || '').match(/\d+(?:[.,]\d+)?/g) || []; return /di[âa]metro/i.test(s) ? n[0] + 'x' + n[0] : n.length > 2 ? n[0] + 'x' + n[2] : ''; };
  const zomxEstado = () => {
    try {
      const S = window.sfcZomx.estado, f = {}, fm = {}, M = cfg.zomx.menor;
      (dataProduct.produto.derivacoes_produto || []).forEach(p => { let it = '', z = 0, md = ''; (p.derivacoes || []).forEach(d => { if (+d.deri_id === cfg.derivacao) it = String(d.derivacao).replace(/\s+/g, ' ').trim(); else if (/tamanho/i.test(String(d.deri_nome || ''))) { z = parseInt(d.derivacao, 10); md = zomxMed(d.derivacao); } }); if (it && z) { (f[it] = f[it] || []).push(z); (fm[it] = fm[it] || []).push(md); } });
      const X = p => (p && S.x[p]) || '';
      const mk = M ? ['ts', 'vidro'].find(k => X(M.p) === M[k][0]) || '' : '';
      return { t: S.t, c: S.c, m: S.m, z: parseInt(S.z, 10) || '', med: zomxMed(S.z), filhosMed: fm, menor: M ? { k: mk, c: mk ? X(M[mk][1]) : '' } : undefined, canto: X(cfg.zomx.canto), formato: X(cfg.zomx.formato), borda: X(cfg.zomx.borda), filhos: f };
    } catch (e) { return null; }
  };
  const estadoBase = precos => ({
    zomx: cfg.zomx ? zomxEstado() : undefined,
    sfc3d: 'estado', precos: precos || precosPorLinha(), cartoes: cfg.esc ? cfg.esc.map(k => k + ':' + escMarcado(k)) : cfg.cartoes ? cartoesAtuais().concat(cfg.comp && compEsc(223) ? [compEsc(223)] : []) : [], todos: Object.fromEntries([...document.querySelectorAll('select.select-personaliza')].map(s => [s.name, s.value])),
    madeira: (cfg.sel.madeira && sel(cfg.sel.madeira)?.value) || '', tela: (cfg.sel.tela && sel(selTela(linhaAtual()))?.value) || '', acabamento: (cfg.sel.acabamento && sel(selAcab(linhaAtual()))?.value) || (cfg.acabOu && sel(cfg.sel.couro)?.value) || '',
    metal: (cfg.sel.metal && sel(cfg.sel.metal)?.value) || '', laca: (cfg.sel.laca && sel(cfg.sel.laca)?.value) || '', linha: cfg.derivacao ? linhaAtual() : '', tamanho: tamanhoAtual()
  });
  // Ateliê Brunido: o tampo marcado na página (cartão data-k e a cor, que fica na personalização do tampo ou na de acabamento da madeira)
  // vai no formato que o 3D lê: cartão 'tampo:<tipo>' e a cor em todos['tampo:<tipo>'], sem o sufixo " (até 270 cm)"
  const tampoDaPagina = () => {
    const c = cfg.tampo && document.querySelector('.sfc-tamc[data-k].is-on'); if (!c) return null;
    const k = c.dataset.k.split('@'), fora = [cfg.sel.metal, cfg.sel.laca];
    const s = [k[1] ? sel(k[1]) : null, ...document.querySelectorAll('select.select-personaliza')].find(x => x && x.value && !fora.includes(x.name));
    return ['tampo:' + k[0], s ? s.value.replace(/\s*\(até[^)]*\)$/, '') : ''];
  };
  const estadoDaPagina = precos => { const e = estadoBase(precos), t = tampoDaPagina(); if (cfg.capa && raiz.classList.contains('sfc-b')) for (const k of ['madeira', 'tela', 'acabamento', 'metal', 'laca']) if (!e[k] && cfg.capa[k]) e[k] = cfg.capa[k]; /* T-299 (item 10): enquanto o cliente não escolhe, o 3D abre no acabamento da foto de capa (cfg.capa) */ if (t) { e.cartoes = e.cartoes.concat(t[0]); if (t[1]) e.todos[t[0]] = t[1]; } return e; };

  /* ---------- pop-up ---------- */
  let modal = null, antesOverflow = '', focoAntes = null;
  function fecha() {
    if (!modal) return;
    modal.remove(); modal = null;
    document.documentElement.style.overflow = antesOverflow;
    document.removeEventListener('keydown', tecla);
    if (focoAntes && focoAntes.focus) focoAntes.focus();
  }
  const tecla = e => { if (e.key === 'Escape') fecha(); };
  function abre() {
    if (modal) return;
    // T-299 (formato B, só com a chave sfc-b): o botão da foto abre o personalizador único do anúncio (que já traz o 3D); sem personalizador na página, segue a janela antiga
    // v5.1: só desvia quando o 3D deste produto entra no personalizador (sfc3d-tem, posto abaixo nos produtos de produto.html). Nas duas Cadeiras Pivot (pivot.html) o 3D não entra lá: o botão da foto abre a janela antiga do 3D, como antes do formato B
    if (document.documentElement.classList.contains('sfc-b') && document.documentElement.classList.contains('sfc3d-tem')) { const pb = document.querySelector('.sfc-rc-w [data-rc="abre"], .sfc-rc-w [data-rc="alt"]:not([data-k])'); if (pb) { pb.click(); evento('sfc3d_abrir', { produto: location.pathname, via: 'personalizador' }); return; } }
    focoAntes = document.activeElement;
    modal = document.createElement('div'); modal.id = 'sfc3d-modal'; modal.setAttribute('role', 'dialog'); modal.setAttribute('aria-modal', 'true'); modal.setAttribute('aria-label', 'Personalize em 3D');
    modal.innerHTML = '<div id="sfc3d-caixa"><div id="sfc3d-topo"><span>Personalize em 3D</span><button id="sfc3d-fechar" type="button" aria-label="Fechar">×</button></div>' +
      '<iframe title="Configurador 3D" allow="xr-spatial-tracking; fullscreen; accelerometer; gyroscope; magnetometer; camera; clipboard-write; web-share" src="' + BASE + cfg.pagina + '?embed=1&' + cfg.params + '"></iframe></div>';
    modal.addEventListener('click', e => { if (e.target === modal) fecha(); });
    modal.querySelector('#sfc3d-fechar').addEventListener('click', fecha);
    antesOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = 'hidden';
    document.addEventListener('keydown', tecla);
    document.body.appendChild(modal);
    modal.querySelector('#sfc3d-fechar').focus();
    evento('sfc3d_abrir', { produto: location.pathname });
  }

  /* ---------- 3D na coluna da foto do pop-up "Personalize esta peça" (computador) ---------- */
  // O pop-up de escolhas do anúncio mostra a foto do produto à esquerda. Nos produtos de produto.html, o 3D entra por cima da foto
  // quando avisa que está pronto (a foto fica por baixo: nunca abre em branco) e acompanha cada escolha feita no pop-up.
  // Sem seletores próprios (ver=1): as escolhas vêm da página. Só é baixado depois que o pop-up abriu; ao fechar, sai e libera o WebGL.
  const raiz = document.documentElement;
  let pop = null, popT = 0, popUlt = '', popPrecos = {};
  const fB = () => raiz.classList.contains('sfc-b');   // T-299: formato B ligado neste aparelho (o 3D entra também no celular, com realidade aumentada)
  const popAberto = () => !modal && ['sfc-rc-on', 'sfc-rc-a'].every(c => raiz.classList.contains(c)) && (raiz.classList.contains('sfc-rc-dk') || fB());
  let soFora = false;   // T-306: tamanho marcado sem bloco 3D
  let popCedo = false, popUrl = '';   // T-299: popCedo = o 3D começa a baixar quando o botão do personalizador aparece na tela; popUrl = endereço do 3D com as escolhas (código QR do resumo)
  function popManda() {
    if (!pop || !pop.pronto) return;
    const e = estadoDaPagina(popPrecos), s = JSON.stringify(e); if (s === popUlt) return;
    popUlt = s; try { pop.frame.contentWindow.postMessage(e, ORIGEM); } catch (x) {}
  }
  function popSai() {
    clearTimeout(popT); popT = 0; if (!pop) return;
    const p = pop; pop = null; popUlt = ''; clearInterval(p.iv); p.caixa.classList.remove('is-on'); raiz.classList.remove('sfc3d-ra');
    setTimeout(() => p.caixa.remove(), 500);
  }
  function popEntra() {
    popT = 0; if (pop || !(popAberto() || popCedo)) return;
    const painel = document.querySelector('.sfc-rc-p'); if (!painel || !painel.querySelector('.sfc-rc-pi')) return;
    const caixa = document.createElement('div'); caixa.id = 'sfc3d-pop';
    caixa.innerHTML = '<iframe title="Produto em 3D" tabindex="-1"' + (fB() ? ' allow="xr-spatial-tracking; fullscreen; accelerometer; gyroscope; magnetometer; camera; clipboard-write; web-share"' : '') + ' src="' + BASE + cfg.pagina + '?embed=1&ver=' + (fB() ? 2 : 1) + '&' + cfg.params + '"></iframe><span aria-hidden="true">Arraste para girar</span>';
    painel.appendChild(caixa); popPrecos = precosPorLinha();
    pop = { caixa, frame: caixa.firstChild, pronto: false, iv: setInterval(() => { if (popAberto()) popManda(); else if (!popCedo) popSai(); }, 300) };
  }
  // espera a animação de abertura do pop-up (1 s) antes de começar a baixar o 3D
  function popOlha() { if (popAberto()) { if (!pop && !popT) popT = setTimeout(popEntra, 1100); } else if ((pop || popT) && !popCedo) popSai(); }
  // T-299: a página fica sabendo que o produto tem 3D (sfc3d-tem) e se a realidade aumentada pode abrir (sfc3d-ra); sfc3dRA() pede ao 3D do pop-up que abra a realidade aumentada; sfc3dDiz() manda recados de tela ao 3D; sfc3dURL() devolve o endereço do 3D com as escolhas
  if (cfg.pagina === 'produto.html') raiz.classList.add('sfc3d-tem');
  window.sfc3dDiz = m => { if (!pop || !pop.pronto || !m || typeof m.sfc3d !== 'string') return false; try { pop.frame.contentWindow.postMessage(m, ORIGEM); return true; } catch (x) { return false; } };
  window.sfc3dRA = () => window.sfc3dDiz({ sfc3d: 'abrirRA' });
  window.sfc3dURL = () => soFora ? '' : popUrl;
  // T-306: produto que só tem bloco 3D em alguns tamanhos (cfg.so): com outro tamanho marcado, a página fica sem 3D (foto no lugar; sem botão, código QR nem realidade aumentada); volta quando o cliente marca um tamanho com bloco
  if (cfg.so) setInterval(() => {
    const f = cfg.so.some((v, i) => { const m = i % 2 ? '' : escMarcado(v); return !!m && !cfg.so[i + 1].includes(m); }), b = document.getElementById('sfc3d-btn'); if (f !== soFora) { soFora = f; raiz.classList.toggle('sfc3d-tem', !f); }
    if (b) { if (f) b.style.setProperty('display', 'none', 'important'); else b.style.removeProperty('display'); }
    if (pop) { pop.caixa.classList.toggle('is-on', !f && !!pop.vis); raiz.classList.toggle('sfc3d-ra', !f && !!pop.ra); }
  }, 300);
  // T-299 (item 9): com o formato B ligado, o 3D começa a baixar quando o botão "Personalize esta peça" entra na tela (não 1,1 s depois de abrir). Respeita a economia de dados do aparelho e rede 2G.
  if (cfg.pagina === 'produto.html' && 'IntersectionObserver' in window) {
    let n = 0; const iv = setInterval(() => {
      const b = document.querySelector('.sfc-rc-w'); if (++n > 60) clearInterval(iv); if (!fB() || !b || !document.querySelector('.sfc-rc-p .sfc-rc-pi')) return; clearInterval(iv);
      const c = navigator.connection || {}; if (c.saveData || /(^|-)2g$/.test(c.effectiveType || '')) return;
      const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); popCedo = true; popEntra(); } }, { rootMargin: '120% 0px 120% 0px' }); io.observe(b);   /* T-299 v5: começa pouco mais de uma tela antes de o botão aparecer (no celular o botão fica abaixo da dobra) */
    }, 400);
  }
  if (cfg.pagina === 'produto.html') { new MutationObserver(popOlha).observe(raiz, { attributes: true, attributeFilter: ['class'] }); popOlha(); }

  window.addEventListener('message', ev => {
    if (ev.origin !== ORIGEM || !ev.data) return;
    if (pop && ev.source === pop.frame.contentWindow) {
      if (ev.data.sfc3d === 'pronto') { pop.pronto = true; popUlt = ''; popManda(); }
      if (ev.data.sfc3d === 'visivel') { pop.vis = true; if (!soFora) pop.caixa.classList.add('is-on'); }
      if (ev.data.sfc3d === 'ra') { pop.ra = !!ev.data.pode; raiz.classList.toggle('sfc3d-ra', pop.ra && !soFora); }
      if (ev.data.sfc3d === 'ra-nao') document.dispatchEvent(new CustomEvent('sfc3d-ra-nao'));
      if (ev.data.sfc3d === 'ql-botao') document.dispatchEvent(new CustomEvent('sfc3d-ql-botao'));   /* T-299 v5 (item 11, em teste): o cliente tocou no botão da faixa do Quick Look */
      if (ev.data.sfc3d === 'url') popUrl = String(ev.data.url || '');
      if (ev.data.sfc3d === 'esc') document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }));
      if (ev.data.sfc3d === 'eco' && ev.data.falta && ev.data.falta.length) console.info('[sfc3d] escolha sem textura no 3D (fica a anterior): ' + ev.data.falta.join(' | '));
      return;
    }
    if (!modal) return;
    const frame = modal.querySelector('iframe');
    if (ev.source !== frame.contentWindow) return;
    if (ev.data.sfc3d === 'pronto') frame.contentWindow.postMessage(estadoDaPagina(), ORIGEM);
    if (ev.data.sfc3d === 'usar') { const d = ev.data; fecha(); if (cfg.zomx && d.zomx) aplicaZomx(d.zomx); else aplica(d); }
  });

  /* ---------- grava a escolha na página ---------- */
  function avisa(texto) {
    document.getElementById('sfc3d-aviso')?.remove();
    const a = document.createElement('div'); a.id = 'sfc3d-aviso'; a.setAttribute('role', 'status'); a.textContent = texto;
    document.body.appendChild(a); setTimeout(() => a.remove(), 4000);
  }
  // mesmo caminho que o widget de personalização usa: grava no <select> e marca a amostra
  function grava(nome, valor) {
    const s = sel(nome); if (!s || ![...s.options].some(o => o.value === valor)) return false;
    s.value = valor;
    s.dispatchEvent(new Event('input', { bubbles: true })); s.dispatchEvent(new Event('change', { bubbles: true }));
    const ap = [...document.querySelectorAll('.content-personaliza button')].find(b => /aplicar/i.test(b.textContent)); if (ap) ap.click();
    const g = [...document.querySelectorAll('.sfc-group')].find(x => x.dataset.name === nome);
    if (g) { g.querySelectorAll('.sfc-sw').forEach(x => x.classList.toggle('is-on', x.dataset.valor === valor)); const lb = g.querySelector('.sfc-group-label b'); if (lb) lb.textContent = valor; }
    return sel(nome)?.value === valor;
  }
  const linhaAtual = () => cfg.esc ? (cfg.derivacao ? escMarcado(cfg.derivacao) : '') : cfg.comp ? compEsc(208) : document.querySelector('.sfc-linha.is-on')?.dataset.linha || document.querySelector('[class*="variacao-area-id-' + cfg.derivacao + '"] button')?.innerText.trim() || '';
  async function trocaLinha(linha) {
    if (!linha || linhaAtual() === linha) return true;
    const cartao = [...document.querySelectorAll('.sfc-linha')].find(b => b.dataset.linha === linha);
    if (cartao) cartao.click();
    else {   // sem o widget: usa a lista padrão do tema
      const bt = document.querySelector('[class*="variacao-area-id-' + cfg.derivacao + '"] button'); if (!bt) return false;
      bt.click(); await zz(250);
      const op = [...document.querySelectorAll('[role="option"]')].find(o => o.innerText.trim() === linha); if (!op) return false; op.click();
    }
    for (let i = 0; i < 25; i++) { await zz(200); if (linhaAtual() === linha) { await zz(500); return true; } }
    return false;
  }
  // Zomm: marca a escolha do 3D tocando nos botões do próprio bloco do anúncio (ele vincula a derivação e grava as personalizações)
  async function aplicaZomx(z) {
    const Z = window.sfcZomx, S = () => Z.estado, por = (raiz, k) => [...document.querySelectorAll(raiz + ' [data-k]')].find(b => b.dataset.k === k);
    const mesmo = t => z.med ? zomxMed(t) === z.med : parseInt(t, 10) === +z.z;   // tamanho pela medida completa
    const toca = async (el, ok) => { if (ok()) return true; if (!el) return false; el.click(); for (let i = 0; i < 20 && !ok(); i++) await zz(150); return ok(); };
    let ok = !!(Z && Z.estado && Z.ativo && Z.ativo());
    if (ok) {
      ok = await toca(por('.sfc-zomx [data-et="t"] > .sfc-tam-grid', z.t), () => S().t === z.t); await zz(400);
      if (z.c) ok = (await toca(por('.sfc-zomx .sfc-zomx-cor .sfc-zomx-sws', z.c), () => S().c === z.c)) && ok;
      ok = (await toca(por('.sfc-zomx [data-et="m"] .sfc-zomx-sws', z.m), () => S().m === z.m)) && ok; await zz(300);
      ok = (await toca([...document.querySelectorAll('.sfc-zomx-tam .sfc-tamc')].find(b => mesmo(b.dataset.tam)), () => mesmo(S().z))) && ok;
      // passos depois do tamanho, na ordem da página: formato (sempre um marcado), borda e canto (tocar no marcado desmarca; fora do retangular a página esconde e limpa o canto)
      for (const k of ['formato', 'borda', 'canto']) {
        const p = cfg.zomx[k]; if (!p) continue; const tem = () => S().x[p] || '', quer = z[k] || ''; await zz(250);
        if (tem() !== quer) ok = (await toca(por('.sfc-zomx-ex [data-ex="' + p + '"]', quer || tem()), () => tem() === quer)) && ok;
      }
      // tampo menor (Tulha, Engenho): o material e, depois, a cor dele
      const M = cfg.zomx.menor, mn = z.menor && M && M[z.menor.k];
      if (mn) for (const [p, v] of [[M.p, mn[0]], [mn[1], z.menor.c]]) { await zz(250); ok = (await toca(por('.sfc-zomx-ex [data-ex="' + p + '"]', v), () => S().x[p] === v)) && ok; }
      for (let i = 0; i < 40 && !(Z.igual && Z.igual()); i++) await zz(250);   // o bloco leva a página até a derivação da escolha
      ok = ok && !!(Z.igual && Z.igual()) && S().t === z.t && S().c === (z.c || '') && S().m === z.m && mesmo(S().z) && !(Z.falta && Z.falta());
    }
    avisa(ok ? 'Configuração aplicada: ' + (z.resumo || '') : 'Não consegui marcar todas as opções. Confira a seleção abaixo.');
    const alvo = document.querySelector('.sfc-zomx'); if (alvo && alvo.scrollIntoView) alvo.scrollIntoView({ behavior: 'smooth', block: 'center' });
    evento('sfc3d_usar', { produto: location.pathname, madeira: z.m, tela: '', acabamento: z.t + (z.c ? ' ' + z.c : ''), linha: '', aplicado: ok });
  }
  // Ateliê Brunido, bancos com 208 composta (cfg.comp): toca nos botões do widget na ordem da página (linha, estrutura, tamanho) e grava as cores
  async function aplicaComp(d) {
    const btns = k => [...document.querySelectorAll('.sfc-esc-c[data-d="' + k + '"]')];
    const toca = async (k, nome) => { if (!nome) return false; if (compEsc(k) === nome) return true; const b = btns(k).find(x => x.dataset.i === nome); if (!b) return false; b.click(); for (let i = 0; i < 25 && compEsc(k) !== nome; i++) await zz(200); await zz(300); return compEsc(k) === nome; };
    const cs = [].concat(d.cartoes || []), est = cs.find(c => btns(223).some(b => b.dataset.i === c)) || '', tam = cs.find(c => btns(225).some(b => b.dataset.i === c)) || (btns(225).find(b => parseFloat(String(b.dataset.i).replace(',', '.')) === +d.tamanho) || {}).dataset?.i || '';
    let okP = false;
    for (let volta = 0; volta < 2 && !okP; volta++) { okP = (await toca(208, d.linha)) && (await toca(223, est)) && (await toca(225, tam)); }
    const pares = ['acabamento', 'metal', 'laca', 'madeira'].filter(k => cfg.sel[k] && d[k]).map(k => [k === 'acabamento' ? selAcab(d.linha) : cfg.sel[k], d[k]]);
    let ok = 0;
    for (let tentativa = 0; tentativa < 3 && ok < pares.length; tentativa++) { ok = pares.filter(([n, v]) => grava(n, v)).length; if (ok < pares.length) await zz(600); }
    await zz(700);
    const firmes = pares.filter(([n, v]) => sel(n)?.value === v || grava(n, v)).length;
    const tudo = okP && compEsc(208) === d.linha && compEsc(223) === est && compEsc(225) === tam && firmes === pares.length;
    const resumo = [tam ? tam.split(' x ')[0] : '', d.linha, est, d.acabamento, d.metal ? 'aço ' + d.metal : '', d.laca ? 'banho ' + d.laca : ''].filter(Boolean).join(', ');
    avisa(tudo ? 'Configuração aplicada: ' + resumo : 'Não consegui marcar todas as opções. Confira a seleção abaixo.');
    const alvo = document.querySelector('.sfc-esc-et[data-et="d208"]') || document.querySelector('.sfc-esc'); if (alvo && alvo.scrollIntoView) alvo.scrollIntoView({ behavior: 'smooth', block: 'center' });
    evento('sfc3d_usar', { produto: location.pathname, madeira: '', tela: '', acabamento: d.acabamento, linha: d.linha, aplicado: tudo });
  }
  // Msul (T-297): painel de escolhas por etapas (cfg.esc). Toca nos cartões na ordem da página ('id:nome' vindo do 3D; a linha de preço é o cartão da etapa cfg.derivacao) e grava as cores
  async function aplicaEsc(d) {
    const btns = k => [...document.querySelectorAll('.sfc-esc-c[data-d="' + k + '"]')], cs = [].concat(d.cartoes || []);
    const alvo = cfg.esc.map(k => { const c = cs.find(x => String(x).indexOf(k + ':') === 0); return [k, c ? c.slice(String(k).length + 1) : k === cfg.derivacao ? d.linha || '' : '']; }).filter(([, n]) => n);
    const toca = async (k, nome) => { if (escMarcado(k) === nome) return true; const b = btns(k).find(x => x.dataset.i === nome); if (!b || b.disabled || b.classList.contains('is-off') || b.getAttribute('aria-disabled') === 'true') return false; b.click(); for (let i = 0; i < 25 && escMarcado(k) !== nome; i++) await zz(200); await zz(400); return escMarcado(k) === nome; };
    let okP = false;
    for (let volta = 0; volta < 2 && !okP; volta++) { okP = true; for (const [k, n] of alvo) okP = (await toca(k, n)) && okP; }
    const pares = okP ? [[cfg.sel.acabamento, d.acabamento], [d.selMadeira || cfg.sel.madeira, d.madeira], ...(cfg.volta ? [[cfg.sel.tela, d.tela], [cfg.sel.metal, d.metal]] : []) /* T-306: corda e alumínio da GS Tramas */, ...Object.entries(d.fixa || {})].filter(([n, v]) => n && v) : [];   // cartão que a página não aceitou: não grava cor de uma opção que não ficou marcada
    const poe = async (n, v) => sel(n)?.value === v || grava(n, v);   // o painel acompanha a personalização sozinho; tocar na amostra abriria a janela de cores
    let ok = 0;
    for (let tentativa = 0; tentativa < 3 && ok < pares.length; tentativa++) { ok = 0; for (const [n, v] of pares) if (await poe(n, v)) ok++; if (ok < pares.length) await zz(600); }
    await zz(700);
    let firmes = 0; for (const [n, v] of pares) if (sel(n)?.value === v || await poe(n, v)) firmes++;
    const tudo = okP && alvo.every(([k, n]) => escMarcado(k) === n) && firmes === pares.length;
    const resumo = [...alvo.map(([k, n]) => k === 2 ? n.split(' x ')[0] : n), ...pares.map(([, v]) => v)].join(', ');
    avisa(tudo ? 'Configuração aplicada: ' + resumo : 'Não consegui marcar todas as opções. Confira a seleção abaixo.');
    const el = document.querySelector('.sfc-esc'); if (el && el.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    evento('sfc3d_usar', { produto: location.pathname, madeira: d.madeira || '', tela: '', acabamento: d.acabamento || '', linha: d.linha || '', aplicado: tudo });
  }
  async function aplica(d) {
    if (cfg.esc) return aplicaEsc(d);
    if (cfg.comp) return aplicaComp(d);
    // trocar a linha desmarca o tamanho (visto nas camas Vindima e nos sofás Buriti): primeiro a linha, depois tamanho
    // e cartões; confere e repete uma vez
    const tamAntes = [...document.querySelectorAll('.sfc-tamc.is-on')].map(nomeCartao);   // escolhas em cartão que o 3D não muda (tamanho, vidro…)
    let okLinha = false, okTam = false;
    // Ateliê Brunido: o tipo de tampo é um cartão sem nome (data-k) e a cor fica na personalização desse tampo
    let tampo = '';
    if (cfg.tampo) { tampo = ((d.cartoes || []).find(c => /^tampo:/.test(c)) || '').slice(6); d = Object.assign({}, d, { cartoes: (d.cartoes || []).filter(c => !/^tampo:/.test(c)), selMadeira: '' }); }
    for (let volta = 0; volta < 2; volta++) {
      okLinha = await trocaLinha(d.linha);
      // mesas Litoral (tamanho em cm + cartão de acabamento): o cartão é uma "linha" e desmarca o tamanho, então vai antes
      // Ateliê Brunido é o contrário: o cartão de estrutura só marca depois do tamanho escolhido
      okTam = cfg.tamanho && cfg.cartoes && !cfg.bru ? (await trocaCartoes(d.cartoes)) && (await trocaTamanho(d.tamanho)) : (await trocaTamanho(d.tamanho)) && (await trocaCartoes(d.cartoes));
      if (okLinha && okTam && (!d.linha || linhaAtual() === d.linha)) break;
    }
    // a troca de linha desmarcou algum cartão que o cliente já tinha escolhido? marca de novo (se o grupo dele ficou sem nenhum)
    for (const nome of tamAntes) { const c = [...document.querySelectorAll('.sfc-tamc')].find(x => nomeCartao(x) === nome); if (c && !c.classList.contains('is-on') && !c.parentElement.querySelector('.sfc-tamc.is-on')) await trocaCartoes([nome]); }
    if (tampo) {
      const ct = [...document.querySelectorAll('.sfc-tamc[data-k]')].find(b => b.dataset.k.split('@')[0] === tampo); if (ct && !ct.classList.contains('is-on')) { ct.click(); await zz(800); }
      const st = [...document.querySelectorAll('select.select-personaliza')].filter(x => /tampo/i.test(x.name)).map(x => [x, [...x.options].find(o => o.value === d.madeira || o.value.indexOf(d.madeira + ' (') === 0)]).find(p => p[1]);
      if (st) { d.selMadeira = st[0].name; d.madeira = st[1].value; }
      // anúncio sem cartão de tamanho: o cartão de tampo é a primeira escolha, e a estrutura só marca depois dele
      if (cfg.bru && !okTam) okTam = await trocaCartoes(d.cartoes);
    }
    // só as personalizações que este anúncio tem (o estofado não tem tela)
    const pares = ['acabamento', 'tela', 'madeira', 'metal', 'laca'].filter(k => cfg.sel[k] && d[k]).map(k => [k === 'acabamento' ? (cfg.acabOu ? (/^Couro/.test(d.acabamento) ? cfg.sel.couro : cfg.sel.acabamento) : selAcab(d.linha)) : k === 'tela' ? (cfg.ou && cfg.ou[d.telaGrupo]) || selTela(d.linha) : k === 'madeira' && d.selMadeira ? d.selMadeira : cfg.sel[k], d[k]]).concat(Object.entries(d.fixa || {}));   // d.fixa: personalizações que acompanham a escolha
    let ok = 0;
    for (let tentativa = 0; tentativa < 3 && ok < pares.length; tentativa++) {
      ok = pares.filter(([n, v]) => grava(n, v)).length;
      if (ok < pares.length) await zz(600);
    }
    await zz(700);   // confere de novo: o tema refaz o bloco depois de trocar a linha
    const firmes = pares.filter(([n, v]) => sel(n)?.value === v || grava(n, v)).length;
    const limpa = n => { grava(n, ''); const q = [...document.querySelectorAll('.sfc-group')].find(x => x.dataset.name === n); if (q) { q.querySelectorAll('.sfc-sw').forEach(x => x.classList.remove('is-on')); const lb = q.querySelector('.sfc-group-label b'); if (lb) lb.textContent = 'selecione'; } };
    if (cfg.acabOu && d.acabamento) { const n = /^Couro/.test(d.acabamento) ? cfg.sel.acabamento : cfg.sel.couro; if (sel(n)?.value) limpa(n); }   // só um revestimento no pedido
    if (cfg.ou && cfg.ou[d.telaGrupo]) for (const [g, n] of Object.entries(cfg.ou)) if (g !== d.telaGrupo && sel(n)?.value) {   // limpa a outra lista: o pedido sai com uma trama só
      grava(n, ''); const q = [...document.querySelectorAll('.sfc-group')].find(x => x.dataset.name === n); if (q) { q.querySelectorAll('.sfc-sw').forEach(x => x.classList.remove('is-on')); const lb = q.querySelector('.sfc-group-label b'); if (lb) lb.textContent = 'selecione'; }
    }
    const tudo = okTam && okLinha && firmes === pares.length;
    const resumo = [cfg.tamanho && d.tamanho ? d.tamanho + ' cm' : '', cfg.cartoes && d.cartoes ? d.cartoes.join(', ') : '', cfg.sel.madeira ? d.madeira : '', cfg.sel.tela && d.tela ? (/SOL/.test(cfg.sel.tela) ? (/corda/.test(selTela(d.linha)) ? 'corda ' : /fibra/.test(selTela(d.linha)) ? 'fibra ' : 'tela ') : /MTS/.test(cfg.sel.tela) ? '' : /VND/.test(cfg.sel.tela) ? 'tela ' : /SUP/.test(cfg.sel.tela) ? 'recouro ' : /MDCA/.test(cfg.sel.tela) ? 'vidro ' : 'palha ') + d.tela : '', d.acabamento, cfg.sel.metal && d.metal ? 'metal ' + d.metal : '', cfg.sel.laca && d.laca ? 'pintura ' + d.laca : ''].filter(Boolean).join(', ');
    avisa(tudo ? 'Configuração aplicada: ' + resumo : 'Não consegui marcar todas as opções. Confira a seleção abaixo.');
    const alvo = document.querySelector('.sfc-linhas') || sel(cfg.sel.acabamento || cfg.sel.madeira);
    if (alvo && alvo.scrollIntoView) alvo.scrollIntoView({ behavior: 'smooth', block: 'center' });
    evento('sfc3d_usar', { produto: location.pathname, madeira: d.madeira, tela: d.tela, acabamento: d.acabamento, linha: d.linha, aplicado: tudo });
  }
})();
