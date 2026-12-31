// Configuração de cada produto do configurador genérico (produto.html?p=<chave>).
// partes: papel de cada peça do GLB. Chave = nome do material no GLB, ou "#n" para a malha de índice n (tem prioridade).
// Papéis: madeira | tecido | palha | metal | preto | original | oculto
// Linha Serra: materiais dos blocos que são madeira (o restante cai em '*' = tecido)
const SER_MAD = { '*': 'tecido', 'Plywood_01_1K': 'madeira', 'Wood_Veneer': 'madeira', 'Wood_Veneer_15_1K': 'madeira', 'Verniz Jequitibá Natural': 'madeira', '[Wood Cherry Original]': 'madeira' };
// Buriti: o que não for pé cai em '*' = tecido
const BUR_BASE = { '*': 'tecido', 'Aluminium Black Anodized Fingerprints': 'preto', 'Aluminium_Black_Anodized': 'preto', 'Acrylic Opaque Black': 'preto', 'metal_standard': 'preto', 'Cherry Semigloss': 'madeira' };
// Ateliê Ipê: madeira = 'Acabamento champagne' / 'Nogueira' e miudezas; 'Material-N' é um plano de fundo do bloco (oculto); o resto é tecido
// Vindima: nomes das opções de madeira de cada tipo de anúncio ("acabamento do jequitibá" × "acabamento da madeira")
const VND_JEQ = ['In natura', 'Nogueira', 'Castanho', 'Envelhecido', 'Ebanizado'], VND_MAD = ['Natural', 'Nogueira', 'Castanho', 'Ebanizado'];
const VND_CAMA = ['Solteiro', 'Casal', 'Queen', 'King'];
const VND_TELAS = [['Tela sintética', ['Sintética sextavada creme', 'Sintética quadriculada creme']], ['Tela natural', ['Natural Vanilla', 'Natural Cappuccino']]];
const VND_REGRAS = [[/travesseiro|coberta|len.ol/i, 'oculto'], [/colch/i, 'branco']];
// Vindima fase 2 (móveis sem estofado): papel pelo nome do material do bloco. "metal" = cor escolhida no anúncio; "aco" = metal fixo
const VND_R2 = metal => [[/glass|vidro|resin/i, 'vidro'], [/mirror/i, 'espelho'], [/palhinha/i, 'palha'], [/^couro$/i, 'couro'], [/steel|metal|ferro|alum|goldenrod|0137_black|gdblack|dimgray|charcoal|^\[?color m0/i, metal]];
const VND_JCV = ['jequitiba', 'cinamomo', 'carvalho'], VND_S9 = { selJequitiba: 'Escolha o acabamento (VND):', lacaNoJequitiba: true };
const VND_F2 = (nome, arq, o = {}) => ({ nome, sobre: 'Vindima', marca: 'vnd', glb: 'vnd/modelos/' + arq + '.glb', ...o, regras: [...(o.mais || []), ...VND_R2(o.metal ? 'metal' : 'aco')], partes: { '*': 'madeira', ...(o.partes || {}) } });
// Combinare: papel pelo nome do material do bloco. metal = pintura epóxi escolhida no anúncio (sem a opção: preto fixo);
// couro = recouro escolhido no anúncio (sem a opção: acompanha o tecido)
const CMB_R = (metal, couro) => [[/madeira|wood|tauari|maci.a/i, 'madeira'], [/metal|ferro|alum|crom|chrome|gold|dourad|sapata|preto fosco|plastic|_p.s$/i, metal], [/couro|leather/i, couro]];
const CMB_P = (nome, arq, o = {}) => ({ nome, sobre: 'Combinare', marca: 'cmb', glb: 'cmb/modelos/' + arq + '.glb', ...o, regras: [...(o.mais || []), ...CMB_R(o.metal ? 'metal' : 'preto', o.recouro ? 'palha' : 'tecido')], partes: { '*': 'tecido', ...(o.partes || {}) } });
const CMB_SOFA = [150, 180, 210, 230, 260, 280, 300];
const IPE_BASE = { '*': 'tecido', 'Acabamento champagne': 'madeira', 'Acabamento champagne 1': 'madeira', 'Nogueira': 'madeira', '*1': 'madeira', '*2': 'madeira', 'Material-4': 'oculto', 'Material-6': 'oculto', 'Material-8': 'oculto' };
// Buriti, sofás: [expressão do nome do material, papel]; o que não casar é tecido
const BUR_REGRAS = [[/iron|glass|acrylic|black|roda|metal.?standard|mat_padrao|^p.{1,3}s$|anod/i, 'preto'], [/wenge|cherry|walnut|leather pull up/i, 'madeira'], [/alumin|chrome/i, 'metal']];
// ── Marcobin (marca real). Regras pelos nomes de material dos blocos da fábrica (vários vêm só com o código interno do desenho).
// O casco de trás das giratórias ("tecido das costas" no site) usa o mesmo tecido do assento no 3D.
const MCB_R = metal => [[/^$/, 'oculto'], [/madeira|tauari|^acad4fa2c9e$|^acad7301/i, 'madeira'], [/tecido|linho|linha|couro|^acadfb1cf241$/i, 'tecido'], [/^acad(2a8b0ced|fa90ccd9)$/, metal], [/^acad(11917b7a|866a941c)$/, 'palha'], [/cromad|^acad60adb84$/i, 'aco'], [/metal|material #|0\.00/i, 'preto']];
const MCB_P = (nome, arq, o = {}) => ({ nome, sobre: 'Marcobin', marca: 'mcb', glb: 'mcb/modelos/' + arq + '.glb', ...o, regras: [...(o.mais || []), ...MCB_R(o.metal ? 'metal' : 'aco')], partes: { '*': 'madeira', ...(o.partes || {}) } });
// Solenne (área externa): TECIDO = almofadas, PALHA = corda náutica (escolha de cor da corda), ACO = alumínio pintado (escolha da cor), PRETO = ponteiras/estrutura fixa
const SOL_P = (nome, arq, o = {}) => ({ nome, sobre: 'Solenne', marca: 'sol', glb: 'sol/modelos/' + arq + '.glb', tituloMetal: 'Alumínio', artigoMetal: 'o alumínio', semLinha: true /* sem linha de preço por tecido: mandar "Tecidos" como linha fazia a loja avisar que não marcou tudo */, ...o, partes: { TECIDO: 'tecido', PALHA: 'palha', ACO: 'metal', PRETO: 'preto', VIDRO: 'vidro', ...(o.partes || {}) } });
const LIT_P = (nome, arq, o = {}) => ({ nome, sobre: 'Litoral', marca: 'lit', glb: 'lit/modelos/' + arq + '.glb', ...o, partes: { TECIDO: 'tecido', MADEIRA: 'madeira', PALHA: 'palha', PRETO: 'preto', ACO: 'aco', COURO: 'couro', VIDRO: 'vidro', '*': 'madeira', ...(o.partes || {}) } });
// Ancezki (marca real): blocos do perfil oficial na 3D Warehouse, convertidos por peça solta. Linha de preço = tecido (derivação 208).
// grupoMad: 'mad' = "Escolha a madeira (ANC):" · 'lam' = "Escolha a lâmina (ANC):". ACO = peça que segue a cor do metal.
const ANC_PORTE = { tituloMetal: 'Pé', artigoMetal: 'o pé', partes: { INOX: 'metal' }, modelos: [{ linha: 'Pé inox', nome: 'Inox', cor: '#C2C4C6' }, { linha: 'Pé pintado', usa: 'laca' }] };
const ANC_GIO = { tituloTecido: 'Revestimento da bandeja ', tituloMetal: 'Pé', artigoMetal: 'o pé', corCupula: '#CFC6B4', linhas: [['Essencial', ['AL-13', 'AL-14', 'AL-15', 'AL-16', 'AL-17']], ['Standard', ['CM-18', 'CM-138', 'CM-178', 'CM-179', 'CM-211', 'CM-212', 'CM-213', 'CM-214']]], modelos: [{ linha: 'Pé inox', nome: 'Inox', cor: '#C2C4C6' }, { linha: 'Pé metalizado', usa: 'metal' }, { linha: 'Pé pintado', usa: 'laca' }] };
const ANC_P = (nome, arq, o = {}) => ({ nome, sobre: 'Ancezki', marca: 'anc', glb: 'anc/modelos/' + arq + '.glb', ...o, partes: { TECIDO: 'tecido', MADEIRA: 'madeira', PRETO: 'preto', ACO: 'metal', COURO: 'couro', VIDRO: 'vidro', CUPULA: 'cupula', INOX: 'aco', ESPELHO: 'espelho', '*': 'tecido', ...(o.partes || {}) } });
const LIT_L = (nome, arq, o = {}) => LIT_P(nome, arq, { laminas: ['lam', 'nog', 'met'], ...o });   // móveis em lâmina: a madeira do 3D é a lâmina (cartão + personalização do site)
const LIT_T = ms => ({ tamanhoNomes: ms.map(([l, p]) => l + ' cm x 76 cm x ' + p + ' cm (L x A x P)'), tamanhoRotulos: ms.map(([l, p]) => l + ' × ' + p + ' cm') });   // nome exato do cartão de tamanho do site + rótulo curto
const MCB_T = re => ({ mais: [[re, 'tecido']] });   // bloco sem nome de material: o que casar com a expressão é o estofado
// Ateliê Brunido (marca oculta: nada aqui cita a fábrica). TECIDO = estofado (linhas na derivação 208) · ACO = estrutura (cartão "Estrutura" +
// cor do aço pintado ou banho do inox) · MADEIRA = tampo (cartão de material + personalização do tampo; laminas = materiais que o anúncio vende)
const BRU_EST = { modeloCartao: true, modelos: [{ linha: 'Aço carbono pintado', usa: 'metal', pre: 'Aço pintado ' }, { linha: 'Inox polido', nome: 'Inox polido', cor: '#C9CCCE' }, { linha: 'Inox banhado', usa: 'laca', pre: 'Inox banhado ' }] };
const BRU_P = (nome, arq, o = {}) => ({ nome, sobre: 'Ateliê Brunido', marca: 'bru', glb: 'bru/modelos/' + arq + '.glb', tituloMetal: 'Estrutura', artigoMetal: 'a estrutura', tituloMadeira: 'Tampo', artigoMadeira: 'o tampo', ...(o.semEst ? {} : BRU_EST), ...o, partes: { TECIDO: 'tecido', MADEIRA: 'madeira', ACO: 'metal', PRETO: 'preto', VIDRO: 'vidro', COURO: 'couro', CUPULA: 'cupula', ESPELHO: 'espelho', INOX: 'aco', '*': 'metal', ...(o.partes || {}) } });
// Zomm (mesas): o bloco traz só as bases; o tampo é gerado na página (tampoGerado) no tamanho e no canto escolhidos, com a borda fina e o chanfro por baixo.
// Medidas do tampo tiradas do bloco de 240 x 120; altura ajustada para os 76 cm do anúncio (escala em y). fundos = profundidade de cada tamanho.
// zx = o que o anúncio oferece além de tampo, madeira e tamanho: formatos do tampo, formato e tampo de partida (os da página), bordas e canto. Sem zx: só o canto.
// estica: base única (Beiral) acompanha o comprimento inteira (rigido mínimo); duas bases (Varanda, Quintal) só se afastam, sem deformar (rigido 0.6).
const ZOM_T7 = { tamanhos: [220, 240, 260, 274, 300, 320, 350], fundos: [110, 120, 120, 120, 120, 120, 120], tamanhoRotulos: ['220 × 110 cm', '240 × 120 cm', '260 × 120 cm', '274 × 120 cm', '300 × 120 cm', '320 × 120 cm', '350 × 120 cm'] };
const ZOM_T9 = { tamanhos: [200, 220, 240, 260, 274, 300, 320, 350, 400], fundos: [100, 110, 110, 110, 120, 120, 120, 120, 120], tamanhoRotulos: ['200 × 100 cm', '220 × 110 cm', '240 × 110 cm', '260 × 110 cm', '274 × 120 cm', '300 × 120 cm', '320 × 120 cm', '350 × 120 cm', '400 × 120 cm'] };
const ZOM_FINA = { labio: 0.008, bisel: [0.0075, 0.013], recuo: 0.254, placa: [0.008, 0.004] };
const ZOM_P = (nome, arq, o = {}) => ({ nome, sobre: 'Zomm', marca: 'zom', glb: 'zom/modelos/' + arq + '.glb', laminas: ['cj', 'nc', 'eb'], facetado: true, ...o, partes: { MADEIRA: 'madeira', '*': 'madeira', ...(o.partes || {}) } });
// ZOMM-39 início (T-224): bases do bloco da fábrica ou desenhadas pela foto; tampo gerado na página. Opções = as do anúncio em 16/12/2026.
// Medida que o anúncio não informa (espessura, afastamento e largura das bases nos outros tamanhos) é suposta: vem do bloco ou da foto.
const ZOM_M = s => { const p = s.split(' ').map(x => x.split('x').map(Number)); return { tamanhos: p.map(x => x[0]), fundos: p.map(x => x[1]), tamanhoRotulos: p.map(x => x[0] + ' × ' + x[1] + ' cm') }; };
const ZOM_R = (...d) => ({ tamanhos: d, fundos: d, tamanhoRotulos: d.map(x => 'Ø ' + x + ' cm'), redonda: 0.7 });
const ZOM_AP = [[0.25, 0.018], [0.25, 0.010], [0.26, 0]], ZOM_RETO = e => [[0, e], [0, 0.012], [0.012, 0]];   // placa de apoio sob o tampo; borda grossa sem placa
// A: borda alta com chanfro curto · B: chanfro longo até 9 cm · D: tampo só com chanfro, sem placa · F25: 25 mm com borda fina de 30 graus
const ZOM_A = (esp, m = 0.037) => ({ esp, placa: [0.008, 0.004], perfil: [[0, esp], [0, m], [0.021, 0.018], ...ZOM_AP], fino: [[0, esp], [0, esp - 0.008], [0.0075, esp - 0.021], [0.09, 0.018], ...ZOM_AP], grosso: [[0, esp], [0, 0.030], [0.012, 0.018], ...ZOM_AP] });
const ZOM_B = (esp, m = 0.044) => ({ ...ZOM_A(esp), perfil: [[0, esp], [0, m], [0.09, 0.018], ...ZOM_AP] });
const ZOM_D = { esp: 0.038, placa: [0.008, 0.004], perfil: [[0, 0.038], [0, 0.024], [0.088, 0]], grosso: ZOM_RETO(0.038) };
const ZOM_F25 = { esp: 0.025, placa: [0.008, 0.004], perfil: [[0, 0.025], [0, 0.018], [0.033, 0]], grosso: ZOM_RETO(0.025) };
const ZOM_AT = { esp: 0.070, placa: [0.008, 0.004], perfil: [[0, 0.070], [0, 0.058], [0.099, 0.032], [0.27, 0.032], [0.27, 0.014], [0.285, 0]], grosso: [[0, 0.070], [0, 0.044], [0.012, 0.032], [0.27, 0.032], [0.27, 0.014], [0.285, 0]] };
const ZOM_LAJE = { esp: 0.019, raio: 0.018, placa: [0.008, 0.004], perfil: [[0.001, 0.019], [0, 0.017], [0, 0.003], [0.002, 0]] };
const ZOM_INF = { esp: 0.087, ...ZOM_FINA };
const ZOM_OVAL = { oval: true }, ZOM_FOLHA = { re: 3.9, rc: 0.25, sl: 0.055 };
const ZOM_L4 = ['cj', 'nc', 'eb', 'la'], ZOM_JEQ = { cj: ['Jequitibá Natural', 'Jequitibá Castanho', 'Jequitibá Café'] }, ZOM_NOG = { nc: ['Nogueira'] };
const ZOM_PAR = (base, o = {}) => ({ base, braco: 0.02, rigido: 0.9, ...o });   // dois pés: só se afastam
const ZOM_N = (nome, zx, o) => ['zom-mesa-de-jantar-' + (nome[2] || '') + nome[1], ZOM_P('Mesa de Jantar ' + nome[0], 'mesa-de-jantar-' + nome[1], { facetado: false, vinco: 0.6, zx, ...o })];
const ZOM_9M = '200x100 220x110 240x110 260x110 274x120 300x120 320x120 350x120 400x120', ZOM_9F = '200x110 220x110 240x124 260x124 274x124 300x124 320x124 350x124 400x124', ZOM_COPA = ZOM_M('120x90 136x90 160x90 180x90');
const ZOM_ORG = {
  moenda: [[-0.5,0.222],[-0.5,0.172],[-0.494,0.044],[-0.486,-0.085],[-0.475,-0.212],[-0.461,-0.339],[-0.453,-0.378],[-0.442,-0.413],[-0.427,-0.444],[-0.409,-0.469],[-0.389,-0.487],[-0.368,-0.497],[-0.346,-0.5],[0.373,-0.493],[0.391,-0.487],[0.408,-0.474],[0.424,-0.456],[0.438,-0.433],[0.45,-0.405],[0.458,-0.374],[0.464,-0.341],[0.478,-0.221],[0.489,-0.1],[0.496,0.022],[0.5,0.144],[0.498,0.182],[0.493,0.22],[0.484,0.254],[0.472,0.285],[0.458,0.311],[0.441,0.332],[0.422,0.347],[0.402,0.355],[-0.343,0.5],[-0.369,0.495],[-0.394,0.483],[-0.418,0.462],[-0.44,0.435],[-0.459,0.401],[-0.475,0.362],[-0.487,0.318],[-0.496,0.271]],
  pilao: [[-0.5,0.212],[-0.485,-0.291],[-0.48,-0.328],[-0.468,-0.363],[-0.452,-0.396],[-0.432,-0.425],[-0.407,-0.45],[-0.379,-0.47],[-0.348,-0.485],[-0.316,-0.494],[-0.282,-0.498],[0.22,-0.5],[0.248,-0.496],[0.275,-0.487],[0.301,-0.474],[0.324,-0.457],[0.345,-0.436],[0.362,-0.412],[0.376,-0.385],[0.387,-0.356],[0.495,0.062],[0.5,0.097],[0.499,0.133],[0.494,0.168],[0.483,0.201],[0.468,0.232],[0.448,0.26],[0.424,0.285],[0.398,0.304],[0.369,0.319],[-0.155,0.491],[-0.192,0.498],[-0.229,0.5],[-0.266,0.496],[-0.303,0.486],[-0.338,0.472],[-0.37,0.452],[-0.4,0.428],[-0.427,0.399],[-0.451,0.366],[-0.47,0.331],[-0.485,0.293],[-0.495,0.253]],
  cerrado: [[-0.5,0.165],[-0.5,0.151],[-0.497,0.078],[-0.493,0.004],[-0.484,-0.103],[-0.472,-0.209],[-0.463,-0.259],[-0.45,-0.307],[-0.434,-0.351],[-0.415,-0.39],[-0.393,-0.424],[-0.369,-0.452],[-0.344,-0.474],[-0.316,-0.489],[-0.288,-0.497],[-0.212,-0.5],[-0.136,-0.496],[-0.06,-0.485],[0.015,-0.468],[0.09,-0.443],[0.164,-0.411],[0.238,-0.372],[0.31,-0.326],[0.381,-0.274],[0.45,-0.215],[0.457,-0.207],[0.47,-0.19],[0.48,-0.17],[0.489,-0.147],[0.495,-0.121],[0.499,-0.093],[0.5,-0.065],[0.499,-0.036],[0.495,-0.009],[0.492,0.006],[0.491,0.008],[0.467,0.088],[0.442,0.167],[0.393,0.301],[0.378,0.337],[0.36,0.367],[0.34,0.392],[0.318,0.411],[0.295,0.423],[0.192,0.453],[0.088,0.475],[-0.016,0.49],[-0.12,0.499],[-0.224,0.5],[-0.328,0.494],[-0.355,0.489],[-0.381,0.476],[-0.406,0.456],[-0.429,0.429],[-0.449,0.395],[-0.467,0.356],[-0.481,0.313],[-0.491,0.265],[-0.498,0.216]],
  cachoeira: [[-0.5,0.019],[-0.495,-0.018],[-0.486,-0.053],[-0.472,-0.087],[-0.454,-0.117],[-0.432,-0.144],[-0.367,-0.211],[-0.298,-0.273],[-0.227,-0.33],[-0.154,-0.383],[-0.078,-0.431],[0.001,-0.475],[0.019,-0.483],[0.039,-0.49],[0.074,-0.498],[0.11,-0.5],[0.145,-0.497],[0.181,-0.49],[0.215,-0.477],[0.247,-0.46],[0.278,-0.438],[0.302,-0.416],[0.323,-0.391],[0.359,-0.338],[0.391,-0.281],[0.419,-0.222],[0.444,-0.16],[0.464,-0.097],[0.48,-0.031],[0.491,0.036],[0.498,0.103],[0.5,0.171],[0.498,0.239],[0.493,0.277],[0.483,0.314],[0.47,0.35],[0.452,0.382],[0.431,0.411],[0.406,0.437],[0.379,0.458],[0.349,0.475],[0.318,0.487],[0.28,0.495],[0.241,0.5],[0.168,0.498],[0.096,0.491],[0.024,0.477],[-0.047,0.457],[-0.116,0.431],[-0.184,0.399],[-0.249,0.362],[-0.313,0.319],[-0.373,0.271],[-0.43,0.218],[-0.452,0.192],[-0.471,0.161],[-0.485,0.128],[-0.495,0.093],[-0.5,0.056]],
  coxilha: [[-0.5, 0.12], [-0.475, 0.27], [-0.42, 0.375], [-0.33, 0.42], [-0.2, 0.415], [-0.05, 0.4], [0.1, 0.415], [0.24, 0.465], [0.34, 0.498], [0.42, 0.46], [0.47, 0.34], [0.497, 0.15], [0.495, -0.08], [0.465, -0.28], [0.4, -0.42], [0.3, -0.485], [0.12, -0.5], [-0.1, -0.5], [-0.28, -0.485], [-0.385, -0.42], [-0.45, -0.28], [-0.488, -0.08]]
};
// contorno desenhado com poucos pontos: passa uma curva suave por eles
const ZOM_SUAVE = Q => Q.flatMap((b, i) => { const n = Q.length, a = Q[(i + n - 1) % n], c = Q[(i + 1) % n], d = Q[(i + 2) % n]; return [0, 1, 2, 3].map(k => { const t = k / 4; return [0, 1].map(m => 0.5 * (2 * b[m] + (c[m] - a[m]) * t + (2 * a[m] - 5 * b[m] + 4 * c[m] - d[m]) * t * t + (3 * b[m] - a[m] - 3 * c[m] + d[m]) * t ** 3)); }); });
// Jirau: pontas levemente cavadas e cantos redondos, pela foto (cavado de 3 cm e raio de 5 cm supostos)
const ZOM_CONC = [[1, 1], [-1, 1], [-1, -1], [1, -1]].flatMap(([sx, sz], q) => { const c = Array.from({ length: 9 }, (_, i) => { const t = i * Math.PI / 16; return [sx * (0.479 + 0.021 * Math.cos(t)), sz * (0.458 + 0.042 * Math.sin(t))]; }), l = Array.from({ length: 5 }, (_, i) => { const z = 0.4 - i * 0.1; return [sx * (0.4995 - 0.0125 * (1 - (z / 0.46) ** 2)), sz * z]; }); return q % 2 ? [...c.reverse(), ...l.slice(0, 4)] : [...l.reverse(), ...c]; });
// ---------- Ateliê Ipê, mesas de jantar (T-253, 21/12/2026) ----------
// tipos de tampo (derivação "Tampo" do anúncio): m = madeira maciça em réguas, c = combinado (moldura maciça em meia-esquadria e centro em lâmina), o = madeira orgânico.
// Seção e contorno medidos no bloco (madeira 240 x 120, combinado 220 x 120, orgânico 250 x 105). Altura da grade do anúncio: 76 cm; combinado 79 cm.
// Suposto, porque o anúncio não informa: a base acompanha o comprimento do tampo em proporção; réguas de 6 a 10 cm (pela foto).
// contorno suavizado de volta à caixa de 1 x 1 (a curva passa um pouco dos pontos)
const IPE_CAIXA = Q => { const xs = Q.map(q => q[0]), zs = Q.map(q => q[1]), ax = Math.min(...xs), bx = Math.max(...xs), az = Math.min(...zs), bz = Math.max(...zs); return Q.map(q => [(q[0] - (ax + bx) / 2) / (bx - ax), (q[1] - (az + bz) / 2) / (bz - az)]); };
const IPE_MESA_T = {
  nomes: { m: 'Tampo de madeira', c: 'Tampo combinado', o: 'Tampo de madeira orgânico' }, altura: { m: 0.76, c: 0.79, o: 0.76 }, forma: { re: 4.65, rc: 0.067, sl: 0.039 }, moldura: 0.15, cor: 'Noce',
  // fator de cor por madeira, base e face de cima do tampo, calibrado para o 3D sair na cor média da amostra do anúncio (a luz do estúdio clareia a base e escurece e satura a face de cima); a base é acertada na vista Geral, pelas faces iluminadas, para o tom do tampo
  cores: { 'Black Wood': { base: [1.09, 1.10, 0.99], topo: [5.3, 5.2, 5.0] }, 'Nogueira': { base: [0.78, 1.03, 1.03], topo: [3.6, 4.9, 5.0] }, 'Mel': { base: [0.56, 0.68, 0.86], topo: [2.27, 2.90, 3.97] }, 'Noce': { base: [0.56, 0.64, 0.80], topo: [2.36, 2.84, 3.85] }, 'Champagne': { base: [0.55, 0.58, 0.63], topo: [2.24, 2.44, 2.86] }, 'Ébano': { base: [1.11, 1.12, 0.93], topo: [5.4, 5.3, 4.7] } },
  tampo: { m: { esp: 0.035, perfil: [[0.022, 0.035], [0, 0.030], [0, 0.020], [0.027, 0]] }, c: { esp: 0.065, perfil: [[0.08, 0.065], [0.009, 0.056], [0, 0.043], [0.004, 0.033], [0.145, 0]] }, o: { esp: 0.035, perfil: [[0.06, 0.035], [0, 0.023], [0, 0.012], [0.06, 0]] } },
  org: IPE_CAIXA(ZOM_SUAVE([[0.481,0.014],[0.468,0.088],[0.452,0.158],[0.412,0.286],[0.398,0.317],[0.364,0.361],[0.251,0.413],[0.156,0.444],[0.061,0.469],[-0.035,0.487],[-0.13,0.497],[-0.226,0.5],[-0.257,0.49],[-0.289,0.465],[-0.321,0.433],[-0.35,0.392],[-0.378,0.344],[-0.427,0.23],[-0.447,0.164],[-0.464,0.094],[-0.478,0.02],[-0.496,-0.137],[-0.5,-0.218],[-0.499,-0.316],[-0.484,-0.375],[-0.372,-0.434],[-0.28,-0.463],[-0.187,-0.483],[-0.093,-0.496],[0,-0.5],[0.093,-0.496],[0.186,-0.484],[0.279,-0.463],[0.372,-0.434],[0.484,-0.375],[0.499,-0.317],[0.5,-0.22],[0.497,-0.141]]))
};
const IPE_M8 = 'm180x100 m200x100 m220x105 m240x110 m270x110 c220x120 c260x120 c300x120';
// tams = tipo + comprimento x profundidade de cada tamanho do anúncio; base = comprimento do tampo sob o qual a base foi desenhada no bloco; o.fundoBase = idem na profundidade (mesa de quatro pés)
const IPE_MESA = (arq, nome, tams, base, o = {}) => { const t = tams.split(' ').map(s => [s[0], ...s.slice(1).split('x').map(Number)]); return ['ipe-mesa-de-jantar-' + arq, { nome: 'Mesa de Jantar ' + nome, sobre: 'Ateliê Ipê', marca: 'ipe', glb: 'ipe/modelos/mesa-de-jantar-' + arq + '.glb', partes: { TECIDO: 'tecido', MADEIRA: 'madeira', PRETO: 'preto', '*': 'madeira' }, tituloMadeira: 'Cor da madeira', artigoMadeira: 'a cor da madeira',
  tamanhos: t.map(x => x[1]), fundos: t.map(x => x[2]), tamanhoNomes: t.map(x => x[1] + ' cm x ' + (o.altNome || Math.round(IPE_MESA_T.altura[x[0]] * 100)) + ' cm x ' + x[2] + ' cm (L x A x P)'), tamanhoRotulos: t.map(x => x[1] + ' × ' + x[2] + ' cm'),
  estica: { base, braco: 0.02, rigido: o.rigido || 0.3 }, mesa: { ...IPE_MESA_T, tipos: t.map(x => x[0]), ganho: [2.0, 1.95, 1.85], tom: 0.1, abre: Math.max(0, t.findIndex(x => x[0] === 'm' && x[1] === 240)), fundoBase: o.fundoBase || 0, gira: !!o.gira, ...(o.cor ? { cor: o.cor } : {}) } }]; };
const ZOM_39 = Object.fromEntries([
  ZOM_N(['Terreiro', 'terreiro'], { abre: 'madeira', mad: 'Jequitibá Natural' }, { ...ZOM_M('160x90 180x90 200x90 220x100 240x110 260x110 274x110 300x110'), laminas: ['cj', 'eb', 'la'], tamanhoBloco: 240, partes: { PERNA: 'madeira' }, estica: { base: 2.4, braco: 0.4, rigido: 0.5 }, esticaZ: { base: 1.2, braco: 0.4, rigido: 0.3 }, tampoGerado: { ...ZOM_LAJE, veio: 2 } }),
  ZOM_N(['Casarão', 'casarao'], { abre: 'madeira', mad: 'Jequitibá Natural', bordas: true, canto: true, so: ZOM_NOG, sem: ['vidro|nc', 'marm|nc', 'ts|nc'] }, { ...ZOM_M('220x110 240x120 260x120 274x120 300x120 320x120 350x120 400x120 450x120'), laminas: ZOM_L4, tamanhoBloco: 240, tamanhoAbre: 300, veioEmPe: true, glbTam: [0, 0, 0, 1, 1, 1, 1, 1, 1].map(i => 'zom/modelos/mesa-de-jantar-casarao' + (i ? '-3' : '') + '.glb'), tampoGerado: ZOM_A(0.056) }),
  ZOM_N(['Varal', 'varal'], { abre: 'madeira', mad: 'Jequitibá Natural', canto: true }, { ...ZOM_M('180x90 200x100 220x110 240x120 260x120 274x120 300x120'), laminas: ['cj', 'eb'], tamanhoBloco: 240, estica: { base: 2.4, braco: 0.4, rigido: 0.5 }, esticaZ: { base: 1.2, braco: 0.4, rigido: 0.5 }, tampoGerado: { esp: 0.055, placa: [0.008, 0.004], perfil: [[0, 0.055], [0, 0.040], [0.040, 0]] } }),
  ZOM_N(['Planalto', 'planalto'], { abre: 'madeira', mad: 'Nogueira', canto: true }, { ...ZOM_M('200x110 220x110 240x120 260x120 274x120 300x120 320x120 350x120 400x120'), laminas: ZOM_L4, veioBase: 2, tamanhoBloco: 240, estica: ZOM_PAR(2.4), tampoGerado: { ...ZOM_INF, veio: 2 } }),
  ZOM_N(['Taipa', 'taipa'], { abre: 'madeira', mad: 'Jequitibá Natural', so: ZOM_JEQ, semTamanho: {} }, { ...ZOM_M('220x110 240x110 260x110 280x120 300x120 320x120 350x120'), laminas: ['cj'], tamanhoBloco: 300, partes: { TOPO: 'madeiraTopo' }, estica: { base: 3, braco: 0.3, rigido: 0.5 }, esticaZ: { base: 1.2, braco: 0.1, rigido: 0.3 }, tampoGerado: { esp: 0.068, y0: 0.692, entre: 0.18, placa: [0.002, 0.004], perfil: [[0, 0.068], [0, 0.055], [0.068, 0]] } }),
  ZOM_N(['Garoa', 'garoa', 'oval-'], { abre: 'madeira', mad: 'Jequitibá Natural', bordas: true, forma: ZOM_OVAL }, { ...ZOM_M('160x100 180x110 200x110 220x120 240x120 260x120'), tamanhoBloco: 200, fundoBloco: 110, escalaBase: 0.7, tampoGerado: ZOM_B(0.055) }),
  ZOM_N(['Orvalho', 'orvalho', 'redonda-'], { abre: 'vidro', cor: 'Off-white', mad: 'Jequitibá Natural', bordas: true, forma: ZOM_OVAL }, { ...ZOM_R(120, 140, 160, 180), tamanhoBloco: 160, tampoGerado: ZOM_B(0.055) }),
  ZOM_N(['Lagoa', 'lagoa', 'oval-'], { abre: 'ts', cor: 'Nero', mad: 'Ebanizado', bordas: true, forma: ZOM_OVAL }, { ...ZOM_M('160x100 180x110 200x110 220x120 240x125 270x125'), laminas: ZOM_L4, veioEmPe: true, tamanhoBloco: 220, fundoBloco: 120, escalaBase: 0.7, tampoGerado: ZOM_A(0.054, 0.040) }),
  ZOM_N(['Poente', 'poente', 'redonda-'], { abre: 'vidro', cor: 'Off-white', mad: 'Jequitibá Natural', bordas: true, forma: ZOM_OVAL }, { ...ZOM_R(140, 160, 180, 200), tamanhoBloco: 180, veioEmPe: true, partes: { SULCO: 'madeiraSulco' }, sulco: 0.26, tampoGerado: ZOM_A(0.054, 0.038) }),
  ZOM_N(['Gamela', 'gamela', 'redonda-'], { abre: 'madeira', mad: 'Jequitibá Natural', bordas: true, forma: ZOM_OVAL, so: ZOM_JEQ, sem: ['ts'] }, { ...ZOM_R(90, 120, 140, 160), laminas: ['cj'], tamanhoBloco: 160, tampoGerado: ZOM_A(0.057) }),
  ZOM_N(['Riacho', 'riacho', 'redonda-'], { abre: 'madeira', mad: 'Jequitibá Natural', bordas: true, forma: ZOM_OVAL }, { ...ZOM_R(120, 140, 160), laminas: ['cj', 'eb'], tamanhoBloco: 160, tampoGerado: ZOM_A(0.057) }),
  ZOM_N(['Chapada', 'chapada'], { abre: 'ts', cor: 'Carrara', mad: 'Jequitibá Natural', formatos: ['Retangular', 'Modelado', 'Ovalizado'], formato: 'Ovalizado', formas: { Ovalizado: ZOM_FOLHA }, canto: true }, { ...ZOM_M(ZOM_9F), laminas: ZOM_L4, veioEmPe: true, tamanhoBloco: 274, estica: ZOM_PAR(2.7), tampoGerado: ZOM_D }),
  ZOM_N(['Vargem', 'vargem'], { abre: 'madeira', mad: 'Nogueira', bordas: true, forma: ZOM_FOLHA }, { ...ZOM_M(ZOM_9F.replace(/ 350.*/, '')), laminas: ZOM_L4, veioEmPe: true, tamanhoBloco: 274, estica: ZOM_PAR(2.7), tampoGerado: ZOM_D }),
  ZOM_N(['Sereno', 'sereno'], { abre: 'ts', cor: 'Millenia', mad: 'Nogueira', bordas: true, forma: ZOM_FOLHA }, { ...ZOM_M(ZOM_9F), laminas: ZOM_L4, veioEmPe: true, tamanhoBloco: 274, estica: ZOM_PAR(2.7), tampoGerado: ZOM_D }),
  ZOM_N(['Mirante', 'mirante'], { formatos: ['Retangular', 'Modelado', 'Ovalizado'], formato: 'Modelado', abre: 'madeira', mad: 'Jequitibá Natural', bordas: true, canto: true }, { ...ZOM_M(ZOM_9M), laminas: ZOM_L4, veioEmPe: true, tamanhoBloco: 240, estica: ZOM_PAR(2.47), tampoGerado: ZOM_AT }),
  ZOM_N(['Caramanchão', 'caramanchao'], { formatos: ['Retangular', 'Modelado', 'Ovalizado'], formato: 'Modelado', abre: 'madeira', mad: 'Nogueira', bordas: true, canto: true }, { ...ZOM_M(ZOM_9M), laminas: ZOM_L4, veioEmPe: true, tamanhoBloco: 240, estica: ZOM_PAR(2.47), tampoGerado: ZOM_AT }),
  ZOM_N(['Moenda', 'moenda'], { abre: 'madeira', mad: 'Nogueira', forma: { livre: ZOM_ORG.moenda } }, { ...ZOM_M('220x120 240x120 260x120 274x120'), laminas: ZOM_L4, veioEmPe: true, tamanhoBloco: 240, escalaBase: 0.6, tampoGerado: { ...ZOM_A(0.054, 0.028), desvio: [0.001, 0.022] } }),
  ZOM_N(['Cerrado', 'cerrado'], { abre: 'madeira', mad: 'Nogueira', bordas: true, forma: { livre: ZOM_ORG.cerrado }, semTamanho: {} }, { ...ZOM_M('180x100 200x100 220x110 240x128 260x128 274x128 300x128 320x128 350x128'), laminas: ZOM_L4, veioEmPe: true, tamanhoBloco: 240, estica: ZOM_PAR(2.4), tampoGerado: { ...ZOM_B(0.056, 0.042), desvio: [0.057, 0] } }),
  ZOM_N(['Cachoeira', 'cachoeira'], { abre: 'ts', cor: 'Millenia', mad: 'Nogueira', bordas: true, forma: { livre: ZOM_ORG.cachoeira } }, { ...ZOM_M('150x127 160x136 170x145'), laminas: ZOM_L4, veioEmPe: true, tamanhoBloco: 150, fundoBloco: 127, escalaBase: 1, tampoGerado: { ...ZOM_B(0.056), desvio: [-0.056, -0.005] } }),
  ZOM_N(['Chácara', 'chacara'], { abre: 'vidro', cor: 'Off-white', mad: 'Laca off-white', so: ZOM_NOG }, { ...ZOM_M('220x110 240x120 260x120 274x120 300x120 320x120'), laminas: ZOM_L4, tamanhoBloco: 240, estica: { base: 2.4, braco: 0.7, rigido: 0.1 }, tampoGerado: ZOM_INF }),
  ZOM_N(['Copa', 'copa'], { abre: 'madeira', mad: 'Jequitibá Natural', bordas: true, sem: ['ts'], forma: { re: 2.1, rc: 0.05, sl: 0.019 } }, { ...ZOM_COPA, laminas: ['cj', 'eb'], veioEmPe: true, tamanhoBloco: 180, estica: ZOM_PAR(1.8), tampoGerado: { esp: 0.029, placa: [0.008, 0.004], perfil: [[0, 0.029], [0, 0.018], [0.030, 0.010], [0.082, 0.010], [0.082, 0]], grosso: ZOM_RETO(0.029) } }),
  ZOM_N(['Batente', 'batente'], { abre: 'vidro', cor: 'Off-white', mad: 'Jequitibá Castanho', sem: ['ts'] }, { ...ZOM_COPA, laminas: ['cj', 'eb'], tamanhoBloco: 160, estica: { base: 1.65, braco: 0.35, rigido: 0.4 }, esticaZ: { base: 0.95, braco: 0.33, rigido: 0.4 }, tampoGerado: { esp: 0.055, placa: [0.008, 0.004], perfil: [[0, 0.055], [0, 0.045], [0.025, 0.019], [0.07, 0.019], [0.07, 0]] } }),
  ZOM_N(['Pilão', 'pilao'], { abre: 'vidro', cor: 'Off-white', mad: 'Nogueira', forma: { livre: ZOM_ORG.pilao } }, { tamanhos: [120, 140, 160], fundos: [120, 120, 120], tamanhoRotulos: ['120 × 120 cm', '120 × 140 cm', '120 × 160 cm'], laminas: ZOM_L4, veioEmPe: true, tamanhoBloco: 140, escalaBase: 0.6, tampoGerado: { ...ZOM_A(0.054, 0.028), desvio: [0.019, 0.012] } }),
  ZOM_N(['Rancho', 'rancho'], { abre: 'madeira', mad: 'Jequitibá Natural' }, { ...ZOM_M('160x90 180x90 200x90 220x110 140x140 240x120 150x150 260x120 274x120 300x120'), laminas: ['cj', 'eb'], tamanhoBloco: 220, partes: { PERNA: 'madeira' }, estica: { base: 2.2, braco: 0.4, rigido: 0.5 }, esticaZ: { base: 1.1, braco: 0.35, rigido: 0.3 }, tampoGerado: { ...ZOM_LAJE, raio: 0, perfil: [[0, 0.019], [0, 0.001], [0.001, 0]] } }),
  ZOM_N(['Paiol', 'paiol'], { formatos: ['Barril', 'Ovalizado'], formato: 'Barril', abre: 'vidro', cor: 'Off-white', mad: 'Laca off-white', dentro: 'Nogueira', bordas: true }, { ...ZOM_M('200x110 220x110 140x140 240x120 155x155 260x120 274x120 300x120 320x120'), laminas: ZOM_L4, tamanhoBloco: 240, escalaBase: 0.5, partes: { DENTRO: 'madeiraDentro' }, tampoGerado: ZOM_B(0.054, 0.043) }),
  ZOM_N(['Pomar', 'pomar', 'redonda-'], { abre: 'madeira', mad: 'Jequitibá Natural', bordas: true, forma: ZOM_OVAL, sem: ['vidro|nc', 'marm|nc', 'ts|nc'] }, { ...ZOM_R(120, 140, 160), tamanhoBloco: 180, tamanhoAbre: 160, tampoGerado: { ...ZOM_B(0.054), perfil: [[0, 0.054], [0, 0.045], [0.10, 0.019], [0.29, 0.019], [0.30, 0]] } }),
  ZOM_N(['Sobrado', 'sobrado'], { abre: 'madeira', mad: 'Nogueira', bordas: true, canto: true, so: ZOM_NOG }, { ...ZOM_M('160x90 180x90 200x100 220x110 140x140 240x120 150x150 260x120 180x180 274x120 300x120 320x120 350x120 200x200 400x120'), laminas: ZOM_L4, veioEmPe: true, tamanhoBloco: 240, estica: ZOM_PAR(2.4), tampoGerado: ZOM_A(0.056) }),
  ZOM_N(['Porteira', 'porteira'], { abre: 'vidro', cor: 'Off-white', mad: 'Jequitibá Natural', bordas: true }, { ...ZOM_M('160x90 180x90 200x100 220x110 240x120 260x120 274x120'), laminas: ['cj', 'eb'], tamanhoBloco: 240, estica: { base: 2.4, braco: 0.4, rigido: 0.5 }, esticaZ: { base: 1.2, braco: 0.4, rigido: 0.5 }, tampoGerado: { ...ZOM_F25, raio: 0.05 } }),
  ZOM_N(['Cancela', 'cancela'], { abre: 'madeira', mad: 'Jequitibá Natural', forma: { re: 1e4, rc: 0.08, sl: 0.035 } }, { ...ZOM_M('160x90 180x90 200x100 220x110 240x120 260x120 274x120'), laminas: ['cj', 'eb'], tamanhoBloco: 240, estica: { base: 2.4, braco: 0.4, rigido: 0.5 }, esticaZ: { base: 1.2, braco: 0.4, rigido: 0.5 }, tampoGerado: { ...ZOM_F25, y0: 0.735 } }),
  ZOM_N(['Jirau', 'jirau'], { abre: 'ts', cor: 'Millenia', mad: 'Jequitibá Castanho', so: ZOM_JEQ, semTamanho: {}, forma: { livre: ZOM_CONC } }, { ...ZOM_M('220x110 240x110 260x110 280x120 300x120 320x120 350x120'), laminas: ['cj'], tamanhoBloco: 240, estica: { base: 2.4, braco: 0.4, rigido: 0.5 }, esticaZ: { base: 1.2, braco: 0.4, rigido: 0.5 }, tampoGerado: { ...ZOM_F25, raio: 0.06 } }),
  ZOM_N(['Cisterna', 'cisterna', 'redonda-'], { abre: 'madeira', mad: 'Cinamomo Natural', bordas: true, forma: ZOM_OVAL }, { ...ZOM_R(140, 160, 180), laminas: ZOM_L4, veioEmPe: true, tamanhoBloco: 160, tampoGerado: ZOM_A(0.054, 0.040) }),
  ZOM_N(['Ribeirão', 'ribeirao', 'redonda-'], { abre: 'ts', cor: 'Nero', mad: 'Nogueira', bordas: true, forma: ZOM_OVAL }, { ...ZOM_R(120, 140, 160, 180), laminas: ZOM_L4, veioEmPe: true, tamanhoBloco: 140, tampoGerado: ZOM_D }),
  ZOM_N(['Vereda', 'vereda'], { abre: 'marm', cor: 'Carrara Gold', mad: 'Jequitibá Natural', bordas: true, forma: ZOM_FOLHA }, { ...ZOM_M('180x100 200x100 220x110 240x120 260x120 274x120 320x120 350x120 400x120'), veioBase: 1, tamanhoBloco: 274, estica: ZOM_PAR(2.4), tampoGerado: { ...ZOM_F25, veio: 0 } }),
  ZOM_N(['Coxilha', 'coxilha'], { abre: 'madeira', mad: 'Jequitibá Natural', forma: { livre: ZOM_SUAVE(ZOM_ORG.coxilha) }, semTamanho: {} }, { ...ZOM_M('200x100 220x110 240x128 260x128 274x128 300x128 320x128 350x128'), laminas: ZOM_L4, veioEmPe: true, partes: { PRETO: 'preto' }, tamanhoBloco: 240, estica: ZOM_PAR(2.4), tampoGerado: ZOM_D }),
  ZOM_N(['Chalé', 'chale'], { formatos: ['Modelado', 'Barril', 'Ovalizado', 'Retangular'], formato: 'Modelado', abre: 'madeira', mad: 'Nogueira', bordas: true }, { ...ZOM_M(ZOM_9M), laminas: ZOM_L4, veioEmPe: true, tamanhoBloco: 240, partes: { SULCO: 'madeiraSulco' }, estica: ZOM_PAR(2.4), tampoGerado: ZOM_AT }),
  ZOM_N(['Tulha', 'tulha'], { abre: 'madeira', mad: 'Nogueira', menor: ['ts', 'vidro'], corMenor: 'Concreto', sem: ['vidro', 'marm', 'ts'] }, { ...ZOM_M('220x100 240x100 260x100 274x100'), veioEmPe: true, tamanhoBloco: 240, estica: { base: 2.4, braco: 0.5, rigido: 0.6 }, tampoGerado: { esp: 0.045, placa: [0.006, 0.004], duplo: { disco: 0.97, corte: 0.12 } } }),
  ZOM_N(['Engenho', 'engenho'], { abre: 'madeira', mad: 'Jequitibá Natural', menor: ['ts', 'vidro'], corMenor: 'Concreto', sem: ['vidro', 'marm', 'ts'] }, { ...ZOM_M('220x100 240x100 260x100 274x100'), veioEmPe: true, tamanhoBloco: 240, estica: { base: 2.4, braco: 0.5, rigido: 0.6 }, tampoGerado: { esp: 0.045, placa: [0.006, 0.004], duplo: { disco: 0.97, corte: 0.12 }, desvio: [0.050, 0] } }),
  ZOM_N(['Açude', 'acude', 'redonda-'], { abre: 'madeira', mad: 'Jequitibá Natural', forma: ZOM_OVAL }, { ...ZOM_R(140, 160, 180), laminas: ZOM_L4, veioEmPe: true, tamanhoBloco: 160, tampoGerado: ZOM_D }),
  ZOM_N(['Assoalho', 'assoalho'], { abre: 'madeira', mad: 'Nogueira', bordas: true, canto: true, marc: true }, { ...ZOM_M('140x90 160x90 180x90 200x90 220x90 240x100 260x100 274x100'), tamanhoBloco: 200, estica: { base: 2.4, braco: 0.38, rigido: 0.4 }, esticaZ: { base: 1, braco: 0.3, rigido: 0.31 }, tampoGerado: { ...ZOM_F25, raio: 0.015, veio: 2 } })
]);
// ZOMM-39 fim
// Ilha Bela: os 8 tecidos de capa (texto exato das opções de "Escolha o tecido de capa (VEL):"); texturas em vel/tecidos/c501 a c508
const VEL_CAPA = [['Tecido de capa', ['Sarja 501', 'Sarja 502', 'Linho 503', 'Sarja 504', 'Sarja 505', 'Linho 506', 'Lona 507', 'Lona 508']]];
// Seiva (T-264, 22/12/2026): papéis gravados no GLB. `madeiras` = a lista do seletor de madeira do anúncio:
// SV3 = "Escolha a madeira (SV3):"; SV5 = "Escolha a madeira (SV):" (lâminas e lacas, com "Lam."/"Laca" no nome). Preço único: sem linha de tecido.
const SV3 = ['Champagne', 'Castanho', 'Preto'], SV5 = ['Lam. Champagne', 'Lam. Castanho', 'Lam. Preto', 'Laca Branco', 'Laca Offwhite'];
const SV_P = (nome, arq, o = {}) => ({ nome, sobre: 'Seiva', marca: 'sv', glb: 'sv/modelos/' + arq + '.glb', semLinha: true, madeiras: SV3, ...o, partes: { TECIDO: 'tecido', MADEIRA: 'madeira', PALHA: 'palha', CUPULA: 'cupula', PRETO: 'preto', ACO: 'aco', VIDRO: 'vidro', ...(o.partes || {}) } });
const SV_C = (nome, arq) => SV_P(nome, arq, { madeiras: ['Champagne + Metal Dourado', 'Preto + Metal Preto'], metalDaMadeira: { 'Champagne + Metal Dourado': 'Dourado', 'Preto + Metal Preto': 'Preto' }, tituloMadeira: 'Acabamento', artigoMadeira: 'o acabamento', madeiraFixa: 'Champagne', partes: { ACO: 'metal', COURO: 'couro', RODA: 'madeiraDentro' } });
// MTS-INI-C Mestre Artesão (T-265, 22/12/2026): papéis gravados no GLB. Preço único: sem linha de tecido. grupoTela diz a lista de trama do anúncio
// (sem grupo = "Escolha a Corda Náutica (MTS):"; MTS_FIB = "Escolha a Fibra Sintética (MTS):"; MTS_CDO = "Escolha o Cordão Torcido (MTS):"). Madeira (cumaru) fixa.
// MDL (T-288, 27/12/2026): luminárias e mesas em madeira. Sem 'sobre': o nome da fábrica não aparece. vidroModelo = cor do vidro por opção (o anúncio vende cristal e fumê na derivação 208); tecidoFixo = cúpula de um tecido só, sem escolha; pendente = vista de baixo e sem sombra no chão
const MDL_P = (nome, o = {}) => ({ nome, sobre: '', marca: 'mdl', semLinha: true, vinco: 0.6, corAco: '#C39A72', corCupula: '#CFC4AC', corLaca: '#F2F0EA', ...o, partes: { MADEIRA: 'madeira', TECIDO: 'tecido', CUPULA: 'cupula', ACO: 'aco', VIDRO: 'vidro', PRETO: 'preto', BRANCO: 'branco', LEITOSO: 'laca', LUVA: 'madeiraDentro', METAL: 'metal', TIRA: 'tira', ...(o.partes || {}) } });
// lote T-288: MDL_L = peça com escolhas próprias (madeiras, códigos de tecido, metais); MDL_T = um modelo por tamanho; MDL_VID = vidro cristal ou fumê na linha do anúncio
const MDL_TC = { 80: 'Linho Preto 80', 83: 'Linho Cru 83', 84: 'Linho Orion 84', 88: 'Bouclê Natural 88', 89: 'Bouclê Areia 89', 92: 'Linho Robust 92', 93: 'Linho Square 93', 94: 'Bouclê Natural 94', 97: 'Linho Cru 97', 87: 'Tela Sintética 87' };
const MDL_L = (nome, arq, madeiras, tec, o = {}) => MDL_P(nome, { ...(arq ? { glb: 'mdl/modelos/' + arq + '.glb' } : {}), cilindro: true, madeiras, linhas: [['Tecidos da cúpula', (tec || [83]).map(c => MDL_TC[c])]], ...o });
const MDL_T = (arq, tamanhos, nome) => ({ tamanhos, tamanhoBloco: tamanhos[0], tamanhoNomes: tamanhos.map(nome), glbTam: tamanhos.map(t => 'mdl/modelos/' + arq + t + '.glb') });
const MDL_3 = ['Castanho', 'Imbuia', 'Nogueira'], MDL_4 = [...MDL_3, 'Preto'];
// MDL_V = tipo de cúpula como escolha: [cartão do anúncio, rótulo, arquivo, seletor do tecido, códigos, código de partida]
const MDL_V = (arq, l, tit) => ({ ...(l[0][5] ? { tecAbre: MDL_TC[l[0][5]] } : {}), tituloTam: tit || 'Cúpula', artigoTam: tit ? 'o tamanho' : 'a cúpula', tamanhos: l.map((_, i) => i + 1), tamanhoBloco: 1, tamanhoNomes: l.map(v => v[0]), tamanhoRotulos: l.map(v => v[1]), glbTam: l.map(v => 'mdl/modelos/' + arq + v[2] + '.glb'),
  linhas: [['Tecidos da cúpula', [...new Set(l.flatMap(v => (v[4] || []).map(c => MDL_TC[c])))].concat(l.some(v => v[4]) ? [] : ['Linho Cru 83'])]], versoes: l.map(v => ({ sel: v[3] || '', tecidos: (v[4] || []).map(c => MDL_TC[c]), t: v[5] ? MDL_TC[v[5]] : v[4] && MDL_TC[v[4][0]] })) });
const MDL_BM = ['Base preta e metal preto', 'Base castanho e metal dourado', 'Base castanho e metal champagne', 'Base nogueira e metal dourado', 'Base nogueira e metal champagne'];
const MDL_BASE = { madAbreNome: MDL_BM[1], tituloMadeira: 'Base e metal', artigoMadeira: 'a base e o metal', madeiraFixa: { [MDL_BM[0]]: 'Castanho' }, metalDaMadeira: { [MDL_BM[0]]: 'Preto', [MDL_BM[1]]: 'Dourado', [MDL_BM[2]]: 'Champagne', [MDL_BM[3]]: 'Dourado', [MDL_BM[4]]: 'Champagne' } };   // a luva de madeira continua natural na versão de base preta (foto)
const MDL_CA = { tituloTela: 'Vidro ', artigoTela: 'o vidro', vidroTela: { 'Cristal': [0.72, 0.69, 0.68, 0.8], 'Âmbar': [0.48, 0.24, 0.12, 0.9] }, vidroRelevo: ['vidro-piastra.jpg', 0.9, 5] };
const MDL_VM = { tituloMetal: 'Vidro', artigoMetal: 'o vidro', modelos: [{ linha: 'Vidro cristal martelado', nome: 'Vidro cristal martelado', cor: '#F1F1F3' }, { linha: 'Vidro fumê martelado', nome: 'Vidro fumê martelado', cor: '#C2B4B5' }], vidroModelo: { 'Vidro cristal martelado': [0.86, 0.85, 0.84, 0.3], 'Vidro fumê martelado': [0.5, 0.38, 0.36, 0.75] }, vidroTrama: ['vidro-martelado.png', 0.6] };
const MDL_VID = { tituloMetal: 'Vidro', artigoMetal: 'o vidro', modelos: [{ linha: 'Vidro cristal', nome: 'Vidro cristal', cor: '#F1F1F3' }, { linha: 'Vidro fumê', nome: 'Vidro fumê', cor: '#CFBFBF' }], vidroModelo: { 'Vidro cristal': [0.93, 0.95, 0.93, 0.20], 'Vidro fumê': [0.41, 0.31, 0.325, 0.47] } };
const MTS_P = (nome, arq, o = {}) => ({ nome, sobre: 'Mestre Artesão', marca: 'mts', glb: 'mts/modelos/' + arq + '.glb', tituloMetal: 'Alumínio', artigoMetal: 'o alumínio', semLinha: true, pintado: true, ...o, partes: { TECIDO: 'tecido', PALHA: 'palha', ACO: 'metal', MADEIRA: 'madeira', PRETO: 'preto', VIDRO: 'vidro', ...(o.partes || {}) } });
const MTS_FIB = { grupoTela: 'fibra', tituloTela: 'Fibra sintética ', artigoTela: 'a fibra' }, MTS_CDO = { grupoTela: 'cordao', tituloTela: 'Cordão torcido ', artigoTela: 'o cordão' }, MTS_SLM = { grupoTela: 'slim', tituloTela: 'Corda náutica slim ', artigoTela: 'a corda' },
  MTS_FCD = { grupoTela: ['fibra', 'cordao'], nomesTela: { fibra: 'Fibra sintética', cordao: 'Cordão torcido' }, tituloTela: 'Fibra ou cordão ', artigoTela: 'a trama' };   // o anúncio traz as duas listas; o cliente escolhe uma
// MTS-FIM-C
// AJ-INI-C marca AJ (T-266, 22/12/2026): papéis gravados no GLB. Linha de preço = tecido (derivação 208). `madeiras` = os tons que o anúncio oferece.
const AJ5 = ['Natural', 'Mel', 'Castanho', 'Preto', 'Concreto'], AJ6 = [...AJ5, 'Off White'];
const AJ_P = (nome, arq, o = {}) => ({ nome, sobre: '', marca: 'aj', glb: 'aj/modelos/' + arq + '.glb', madeiras: AJ6, ...o, partes: { TECIDO: 'tecido', MADEIRA: 'madeira', ACO: 'metal', PRETO: 'preto', CUPULA: 'cupula', VIDRO: 'vidro', ...(o.partes || {}) } });
// AJ-FIM-C
// SHD-INI-C Sheldon (T-270, 22/12/2026): papéis gravados no GLB. Assentos: linha de preço = tecido (derivação 208), madeira e metal são personalizações.
// Mesas: sem linha de preço no 3D; a "madeira" é o acabamento do anúncio (cartão Lâmina natural / Nogueira ou metalizado / Laca com vidro + a cor daquele cartão).
const SHD4 = ['Natura', 'Malva', 'INAC', 'Ébano'];
const SHD_P = (nome, arq, o = {}) => ({ nome, sobre: 'Sheldon', marca: 'shd', glb: 'shd/modelos/' + arq + '.glb', madeiras: SHD4, ...o, partes: { TECIDO: 'tecido', MADEIRA: 'madeira', ACO: 'metal', PRETO: 'preto', CUPULA: 'cupula', VIDRO: 'vidro', ...(o.partes || {}) } });
const SHD_M = (nome, arq, o = {}) => SHD_P(nome, arq, { madeiras: undefined, laminas: ['lam', 'nog', 'lac'], semLinha: true, tituloMadeira: 'Acabamento', artigoMadeira: 'o acabamento', ...o });
// SHD-FIM-C
// Msul (T-297): assentos com linha de preço = tecido (derivação 208); madeira maciça nos 5 tons do mostruário
const MSL_P = (nome, arq, o = {}) => ({ nome, sobre: 'Msul', marca: 'msl', glb: 'msl/modelos/' + arq + '.glb', grupoMad: 'mac', ...o, partes: { TECIDO: 'tecido', MADEIRA: 'madeira', LUVA: 'madeiraDentro', ACO: 'metal', PRETO: 'preto', VIDRO: 'vidro', ...(o.partes || {}) } });
// mesas no painel de etapas do anúncio: Tamanho (id 2), Tampo (id 208: madeira, vidro pintado ou metalizado) e Pés (id 223: madeira, laca fosca ou metalizado). Os cartões vão como 'id:nome'
const MSL_X = { corPreto: '#D9CFBB', corCupula: '#DCCFB4', corAco: '#1E1E1E', partes: { ACO: 'aco', CUPULA: 'cupula', COURO: 'couro' } };
const MSL_M = (nome, arq, tamanhos, nomeTam, rotulo, o = {}) => MSL_P(nome, '', { glb: undefined, grupoMad: undefined, laminas: ['lam', 'vidro', 'metz'], semLinha: true, tituloMadeira: 'Tampo', artigoMadeira: 'o tampo', tituloMetal: 'Pés', modeloCartao: true, semPar: [['vidro', '223:Metalizado'], ['metz', '223:Laca fosca']], pesMad: { eu: 0.257, ev: 0.444, relevo: 0.7 },
  modelos: [{ linha: '223:Madeira', sel: 'Escolha a madeira da base (MSL):', lista: 'madeira' }, { linha: '223:Laca fosca', sel: 'Escolha a laca da base (MSL):', lista: 'laca' }, { linha: '223:Metalizado', sel: 'Escolha o metalizado da base (MSL):', lista: 'metz', tipo: 'metz' }],
  tamanhos, tamanhoBloco: tamanhos[0], tamanhoNomes: tamanhos.map(t => '2:' + nomeTam(t)), tamanhoRotulos: tamanhos.map(rotulo), glbTam: tamanhos.map(t => 'msl/modelos/' + arq + t + '.glb'), ...o });
// lote de mesas e complementos (29/12/2026). arqs = um GLB por tamanho do anúncio; cartoes = nomes exatos dos cartões da etapa "Tamanho" (null = anúncio de medida única, sem a etapa)
const MSL_FIXO = { ACO: 'aco', CUPULA: 'cupula', COURO: 'couro' };   // metal, porcelanato e couro em cor fixa: a página escolhe, o 3D não troca
const MSL_T = (nome, arqs, cartoes, rotulos, o = {}) => MSL_P(nome, '', { glb: cartoes ? undefined : 'msl/modelos/' + arqs[0] + '.glb', grupoMad: undefined, semLinha: true,
  ...(cartoes ? { tamanhos: cartoes.map((c, i) => parseFloat(c) + i / 1000), tamanhoNomes: cartoes.map(c => '2:' + c), tamanhoRotulos: rotulos, glbTam: arqs.map(a => 'msl/modelos/' + a + '.glb') } : {}), ...o, partes: { ...MSL_FIXO, ...(o.partes || {}) } });
const MSL_PES = selMad => [{ linha: '223:Madeira', sel: selMad, lista: 'madeira' }, { linha: '223:Laca fosca', sel: 'Escolha a laca da base (MSL):', lista: 'laca' }, { linha: '223:Metalizado', sel: 'Escolha o metalizado da base (MSL):', lista: 'metz', tipo: 'metz' }];
// mesa de jantar: Tamanho (2), Tampo (208) e Base ou Pés (223). O tampo metalizado não é vendido com base em laca fosca (cartão apagado na página)
const MSL_J = (nome, arqs, cartoes, rotulos, modelos, o = {}) => { const t = MSL_T(nome, arqs, cartoes, rotulos, { tituloMadeira: 'Tampo', artigoMadeira: 'o tampo', modeloCartao: true, semPar: modelos.some(m => m.linha === '223:Laca fosca') ? [['metz', '223:Laca fosca']] : undefined, pesMad: { eu: 0.257, ev: 0.444, relevo: 0.7 }, modelos, ...o }); if (t.tamanhos) t.tamanhoBloco = t.tamanhos[0]; return t; };
// complemento: Tamanho (2) e Acabamento (208: madeira natural, laca fosca ou metalizado), um acabamento para a peça toda
const MSL_C = (nome, arqs, cartoes, rotulos, o = {}) => { const t = MSL_T(nome, arqs, cartoes, rotulos, { tituloMadeira: 'Acabamento', artigoMadeira: 'o acabamento', ...o }); if (t.tamanhos) t.tamanhoBloco = t.tamanhos[0]; return t; };
// GS Tramas (T-306): MADEIRA = tampo (cartão 208), PALHA = corda náutica (cor), ACO = alumínio pintado (cor)
const GST_M = (nome, arq, tamanhos, cartoes, rotulos, o = {}) => ({ nome, sobre: 'GS Tramas', marca: 'gst', glb: 'gst/modelos/' + arq + '.glb', tamanhos, tamanhoNomes: cartoes.map(c => '2:' + c), tamanhoRotulos: rotulos, tamanhoBloco: tamanhos[0], laminas: ['cum', 'sgb', 'bba', 'trv'], semLinha: true, pintado: true,
  tituloMadeira: 'Tampo', artigoMadeira: 'o tampo', tituloMetal: 'Cor do alumínio', artigoMetal: 'a cor do alumínio', ...o, partes: { MADEIRA: 'madeira', PALHA: 'palha', ACO: 'metal', ...(o.partes || {}) } });
// assentos: PALHA = corda náutica ou fita, ACO = alumínio, TECIDO = almofadas (linha no cartão 208). INOX e PRETO: peças de cor fixa (champanheira, sapatas)
const GST_R = ['cur', 'sgb', 'bba', 'trv'], GST_S = (nome, arq, tamanhos, cartoes, rotulos, o = {}) => GST_M(nome, arq, tamanhos, cartoes, rotulos, { laminas: ['cum'], semLinha: undefined, luzTecido: true, ...o, partes: { MADEIRA: undefined, TECIDO: 'tecido', ...(o.partes || {}) } });
export const PRODUTOS = {
  'gst-mesa-de-jantar-sereno': GST_M('Mesa de Jantar Sereno', 'mesa-de-jantar-sereno', [140], ['140 cm de diâmetro x 75 cm de altura'], ['Ø 140 × 75 cm'], { escala: [1, 1.0176, 1], madAbre: 'trv', telaAbre: /^Areia$/ }),   // bloco Mesa de jantar Brisa Serenata: Ø 140 x 73,7 cm (altura levada a 75)
  'gst-mesa-de-jantar-copan': GST_M('Mesa de Jantar Copan', 'mesa-de-jantar-copan', [120], ['120 cm de diâmetro x 72 cm de altura'], ['Ø 120 × 72 cm'], { laminas: ['cum'], telaAbre: /^Preto$/ }),   // só a medida que tem bloco
  'gst-mesa-de-centro-helena': GST_M('Mesa de Centro Helena', 'mesa-de-centro-helena', [120], ['120'], ['Ø 120 × 35 cm'], { laminas: GST_R, partes: { INOX: 'aco', PRETO: 'preto' }, corAco: '#C4C6C8' }),
  'gst-mesa-de-centro-guaruja': GST_M('Mesa de Centro Guarujá', 'mesa-de-centro-guaruja', [118], ['118'], ['118 × 90 × 35 cm'], { laminas: GST_R, telaAbre: /^Areia$/ }),
  'gst-mesa-lateral-iris': GST_M('Mesa Lateral Íris', 'mesa-lateral-iris', [46], ['46'], ['Ø 46 × 55 cm'], { laminas: ['cur'] }),
  'gst-mesa-lateral-orbe': GST_M('Mesa Lateral Orbe', 'mesa-lateral-orbe', [60], ['60'], ['Ø 60 × 60 cm'], { laminas: GST_R, grupoTela: 'fita', tituloTela: 'Cor da fita slim ', artigoTela: 'a cor da fita', telaAbre: /^Azul marinho$/ }),
  'gst-mesa-lateral-zenith': GST_M('Mesa Lateral Zenith', 'mesa-lateral-zenith', [56], ['56'], ['Ø 56 × 54 cm'], { laminas: ['cur'], telaAbre: /^Cinza$/, partes: { INOX: 'aco', PRETO: 'preto' }, corAco: '#C4C6C8' }),
  'gst-aparador-sereno': GST_M('Aparador Sereno', 'aparador-sereno', [185], ['185'], ['185 × 50 × 80 cm'], { madAbre: 'trv', telaAbre: /^Ocre$/ }),
  'gst-banco-sereno': GST_M('Banco Sereno', 'banco-sereno', [164], ['164'], ['164 × 50 × 46 cm'], { laminas: ['cur'], tituloMadeira: 'Assento', artigoMadeira: 'o assento', telaAbre: /^Areia$/ }),
  'gst-cadeira-sossego': GST_S('Cadeira Sossego', 'cadeira-sossego', [48], ['48'], ['48 × 60 × 85 cm'], { telaAbre: /^Areia$/, partes: { PRETO: 'preto' } }),
  'gst-banqueta-sereno': GST_S('Banqueta Sereno', 'banqueta-sereno', [50], ['Média, 50 cm x 85 cm x 53 cm (L x A x P)'], ['Média, 85 cm de altura'], { telaAbre: /^Areia$/, tecAbre: 'Tecido B-70', partes: { PRETO: 'preto' } }),   // só a altura que tem bloco
  'gst-poltrona-lorena': GST_S('Poltrona Lorena', 'poltrona-lorena', [86], ['86'], ['86 × 70 × 93 cm'], { telaAbre: /^Areia$/, tecAbre: 'Tecido B-107', partes: { PRETO: 'preto' } }),
  'gst-pufe-buriti': GST_S('Pufe Buriti', 'pufe-buriti', [100], ['100'], ['100 × 50 × 40 cm'], { telaAbre: /^Verde musgo$/, tecAbre: 'Tecido B-83 Fendi' }),
  'gst-sofa-lumen': GST_S('Sofá Lúmen', 'sofa-lumen-252', [252], ['3 lugares, 252 cm x 76 cm x 80 cm (L x A x P)'], ['3 lugares, 252 cm'], { telaAbre: /^Preto$/, tecAbre: 'Tecido B-107' }),   // só a medida que tem bloco
  // etapa 3 (31/12/2026): blocos levados à medida do anúncio, até 10% por eixo (fator no próprio modelo; registro em outputs/t306-gs-3d/publicacao-3d.csv)
  'gst-mesa-de-centro-elipse': GST_M('Mesa de Centro Elipse', 'mesa-de-centro-elipse', [140], ['140'], ['140 × 62 × 34 cm'], { laminas: GST_R, veioBase: 2, telaAbre: /^Rami$/ }),
  'gst-mesa-de-centro-orbe': GST_M('Mesa de Centro Orbe', 'mesa-de-centro-orbe', [110], ['110'], ['Ø 110 × 34 cm'], { laminas: GST_R, grupoTela: 'fita', tituloTela: 'Cor da fita slim ', artigoTela: 'a cor da fita', telaAbre: /^Azul marinho$/, partes: { INOX: 'aco' }, corAco: '#C4C6C8' }),
  'gst-carrinho-de-cha-sereno': GST_M('Carrinho de Chá Sereno', 'carrinho-de-cha-sereno', [63], ['63'], ['63 × 42 × 96 cm'], { laminas: ['cur'], tituloMadeira: 'Prateleiras', artigoMadeira: 'as prateleiras', telaAbre: /^Areia$/, partes: { PRETO: 'preto' } }),
  'gst-aparador-amaris': GST_M('Aparador Amaris', 'aparador-amaris-200', [200], ['200 cm x 75 cm x 50 cm (L x A x P)'], ['200 × 50 × 75 cm'], { laminas: ['cur'], veioBase: 2, partes: { PALHA: undefined, PRETO: 'preto' } }),   // só o de 200 cm com tampo em cumaru
  'gst-balanco-ritmo': GST_S('Balanço Ritmo', 'balanco-ritmo', [85], ['85'], ['85 × 80 × 85 cm'], { grupoTela: 'fita', tituloTela: 'Cor da fita slim ', artigoTela: 'a cor da fita', telaAbre: /^Rami$/, tecAbre: 'Tecido B-83 Fendi' }),
  'gst-banqueta-guanabara': GST_S('Banqueta Guanabara', 'banqueta-guanabara', [54], ['54'], ['54 × 55 × 98 cm'], { telaAbre: /^Rami$/, tecAbre: 'Tecido B-75 Verde' }),
  'gst-cadeira-benguela': GST_S('Cadeira Benguela', 'cadeira-benguela', [52], ['52'], ['52 × 62 × 88 cm'], { telaAbre: /^Ocre$/ }),
  'gst-cadeira-camelia': GST_S('Cadeira Camélia', 'cadeira-camelia', [63], ['63'], ['63 × 65 × 84 cm'], { telaAbre: /^Areia$/, tecAbre: 'Tecido B-83 Fendi' }),
  'gst-cadeira-guanabara': GST_S('Cadeira Guanabara', 'cadeira-guanabara', [58], ['58'], ['58 × 65 × 85 cm'], { telaAbre: /^Rami$/, tecAbre: 'Tecido B-75 Verde', partes: { PRETO: 'preto' } }),
  'gst-cadeira-pacifico': GST_S('Cadeira Pacífico', 'cadeira-pacifico', [67], ['67'], ['67 × 64 × 93 cm'], { telaAbre: /^Azul marinho$/, tecAbre: 'Tecido B-99 Marinho' }),
  'gst-chaise-buriti': GST_S('Chaise Buriti', 'chaise-buriti', [120], ['120'], ['120 × 114 × 80 cm'], { telaAbre: /^Verde musgo$/, tecAbre: 'Tecido B-83 Fendi' }),
  'gst-chaise-celeste': GST_S('Chaise Celeste', 'chaise-celeste', [150], ['150'], ['150 × 200 × 90 cm'], { telaAbre: /^Cinza$/, tecAbre: 'Tecido B-100 Branco', partes: { PRETO: 'preto' } }),
  'gst-poltrona-devaneio': GST_S('Poltrona Devaneio', 'poltrona-devaneio', [78], ['78'], ['78 × 73 × 78 cm'], { telaAbre: /^Preto$/, tecAbre: 'Tecido B-100 Branco' }),
  'gst-poltrona-duetto': GST_S('Poltrona Duetto', 'poltrona-duetto', [68], ['68'], ['68 × 60 × 78 cm'], { telaAbre: /^Rami$/, tecAbre: 'Tecido B-107', partes: { PRETO: 'preto' } }),
  'gst-poltrona-eloa': GST_S('Poltrona Eloá', 'poltrona-eloa', [62], ['62'], ['62 × 62 × 78 cm'], { grupoTela: 'trico', tituloTela: 'Cor do tricô náutico ', artigoTela: 'a cor do tricô', telaAbre: /^Ocre$/, tecAbre: 'Tecido B-94 Mostarda' }),
  'gst-poltrona-guaruja': GST_S('Poltrona Guarujá', 'poltrona-guaruja', [100], ['100'], ['100 × 85 × 93 cm'], { telaAbre: /^Rami$/, tecAbre: 'Tecido B-107', semCartaoMad: true, partes: { MADEIRA: 'madeira', PRETO: 'preto' } }),   // só a base com aro em cumaru
  'gst-poltrona-sereno': GST_S('Poltrona Sereno', 'poltrona-sereno', [85], ['85'], ['85 × 90 × 76 cm'], { telaAbre: /^Areia$/, tecAbre: 'Tecido B-100 Branco', partes: { PRETO: 'preto' } }),
  'gst-sofa-guaruja': GST_S('Sofá Guarujá', 'sofa-guaruja', [250], ['250'], ['250 × 85 × 93 cm'], { laminas: ['cur'], telaAbre: /^Rami$/, tecAbre: 'Tecido B-107', semCartaoMad: true, partes: { MADEIRA: 'madeira', PRETO: 'preto' } }),   // só o tampo e detalhe em cumaru

  /*BRU-INI*/
  'bru-cadeira-alianca': BRU_P('Cadeira Aliança', 'cadeira-alianca', { semTecido: /^Couro natural/ }),
  'bru-cadeira-bombe': BRU_P('Cadeira Bombê', 'cadeira-bombe', { semTecido: /^Couro natural/ }),
  'bru-cadeira-briolette': BRU_P('Cadeira Briolette', 'cadeira-briolette'),
  'bru-cadeira-calcedonia': BRU_P('Cadeira Calcedônia', 'cadeira-calcedonia', { semTecido: /^Couro natural/ }),
  'bru-cadeira-carre': BRU_P('Cadeira Carré', 'cadeira-carre'),
  'bru-cadeira-esmeralda': BRU_P('Cadeira Esmeralda', 'cadeira-esmeralda'),
  'bru-cadeira-heliodoro': BRU_P('Cadeira Heliodoro', 'cadeira-heliodoro'),
  'bru-cadeira-marquise': BRU_P('Cadeira Marquise', 'cadeira-marquise'),
  'bru-cadeira-navete': BRU_P('Cadeira Navete', 'cadeira-navete'),
  'bru-cadeira-roseta': BRU_P('Cadeira Roseta', 'cadeira-roseta'),
  'bru-cadeira-solitario': BRU_P('Cadeira Solitário', 'cadeira-solitario'),
  'bru-cadeira-turmalina': BRU_P('Cadeira Turmalina', 'cadeira-turmalina'),
  'bru-cadeira-zircao': BRU_P('Cadeira Zircão', 'cadeira-zircao'),
  'bru-banqueta-cornalina': BRU_P('Banqueta Cornalina', 'banqueta-cornalina'),
  'bru-banqueta-roseta': BRU_P('Banqueta Roseta', 'banqueta-roseta'),
  'bru-poltrona-cabochao-giratoria': BRU_P('Poltrona Cabochão Giratória', 'poltrona-cabochao-giratoria'),
  'bru-poltrona-entrelace': BRU_P('Poltrona Entrelace', 'poltrona-entrelace'),
  // T-284: blocos prontos
  // T-284: Espinela. CUPULA = volume facetado e PRETO = base de pedra, de cor fixa (o anúncio só deixa escolher tampo e metal)
  'bru-mesa-de-jantar-espinela-redonda': BRU_P('Mesa de Jantar Espinela Redonda', 'mesa-de-jantar-espinela-redonda', { tamanhos: [160, 180], tamanhoBloco: 160, redonda: true, corCupula: '#EDE8DC', corPreto: '#E4DCCB', laminas: ['laca', 'vidro', 'carvalho', 'nogueira1', 'extraclear', 'pauferro'] }),
  'bru-mesa-de-jantar-topazio-redonda': BRU_P('Mesa de Jantar Topázio Redonda', 'mesa-de-jantar-topazio-redonda', { tamanhos: [150, 160], tamanhoBloco: 160, redonda: true, laminas: ['laca', 'formica', 'vidro', 'carvalho', 'nogueira1', 'extraclear', 'pauferro'] }),
  'bru-mesa-lateral-alfinete': BRU_P('Mesa Lateral Alfinete', 'mesa-lateral-alfinete', { laminas: ['laca', 'formica', 'vidro', 'espprata', 'carvalho', 'nogueira1', 'espbronze', 'marmorizado', 'extraclear', 'recouro', 'pauferro'] }),
  'bru-banco-baguete': BRU_P('Banco Baguete', 'banco-baguete', { madAbre: 'carvalho', tituloMadeira: 'Prateleira', artigoMadeira: 'a prateleira', semCartaoMad: true, selMad: 'Escolha o acabamento da madeira (BRU):', laminas: ['carvalho', 'pauferro', 'nogueira1', 'laca'], tamanhos: [140, 160, 180, 200], tamanhoNomes: [140, 160, 180, 200].map(t => t + ' cm x 45 cm x 40 cm (L x A x P)'), tamanhoRotulos: ['140 cm', '160 cm', '180 cm', '200 cm'], tamanhoBloco: 160, estica: { base: 1.60, braco: 0.2, rigido: 0.3 } }),
  'bru-aparador-pave': BRU_P('Aparador Pavê', 'aparador-pave', { tamanhos: [140, 160, 180, 200], fundos: [40, 50, 50, 50], fundoBloco: 50, tamanhoNomes: ['140 cm x 80 cm x 40 cm (L x A x P)', '160 cm x 80 cm x 50 cm (L x A x P)', '180 cm x 80 cm x 50 cm (L x A x P)', '200 cm x 80 cm x 50 cm (L x A x P)'], tamanhoRotulos: ['140 × 40 cm', '160 × 50 cm', '180 × 50 cm', '200 × 50 cm'], tamanhoBloco: 180, estica: { base: 1.80, braco: 0.02, rigido: 0.3 }, laminas: ['laca', 'formica', 'vidro', 'espprata', 'carvalho', 'nogueira1', 'espbronze', 'extraclear', 'recouro', 'pauferro'] }),
  'bru-poltrona-filigrana': BRU_P('Poltrona Filigrana', 'poltrona-filigrana'),
  'bru-poltrona-faceta': BRU_P('Poltrona Faceta', 'poltrona-faceta', { semTecido: /^Couro natural/ }),
  'bru-poltrona-pensil': BRU_P('Poltrona Pênsil', 'poltrona-pensil', { semTecido: /^Couro natural/ }),
  'bru-poltrona-serpentina': BRU_P('Poltrona Serpentina', 'poltrona-serpentina'),
  'bru-puff-serpentina': BRU_P('Puff Serpentina', 'puff-serpentina'),
  'bru-chaise-entrelace': BRU_P('Chaise Entrelace', 'chaise-entrelace'),
  'bru-banco-argola-120-cm': BRU_P('Banco Argola 120 cm', 'banco-argola', { tamanhos: [120], tamanhoBloco: 161, estica: { base: 1.61, braco: 0.25, rigido: 0.3 } }),
  'bru-banco-argola-140-cm': BRU_P('Banco Argola 140 cm', 'banco-argola', { tamanhos: [140], tamanhoBloco: 161, estica: { base: 1.61, braco: 0.25, rigido: 0.3 } }),
  'bru-banco-argola-160-cm': BRU_P('Banco Argola 160 cm', 'banco-argola', { tamanhos: [160], tamanhoBloco: 161, estica: { base: 1.61, braco: 0.25, rigido: 0.3 } }),
  'bru-banco-manchete-65-5-cm': BRU_P('Banco Manchete 65,5 cm', 'banco-manchete', { tamanhos: [65.5], tamanhoBloco: 120, estica: { base: 1.20, braco: 0.2, rigido: 0.3 } }),
  'bru-banco-manchete-90-cm': BRU_P('Banco Manchete 90 cm', 'banco-manchete', { tamanhos: [90], tamanhoBloco: 120, estica: { base: 1.20, braco: 0.2, rigido: 0.3 } }),
  'bru-banco-manchete-120-cm': BRU_P('Banco Manchete 120 cm', 'banco-manchete', { tamanhos: [120], tamanhoBloco: 120, estica: { base: 1.20, braco: 0.2, rigido: 0.3 } }),
  'bru-banco-manchete-140-cm': BRU_P('Banco Manchete 140 cm', 'banco-manchete', { tamanhos: [140], tamanhoBloco: 120, estica: { base: 1.20, braco: 0.2, rigido: 0.3 } }),
  'bru-banco-manchete-160-cm': BRU_P('Banco Manchete 160 cm', 'banco-manchete', { semTecido: /^Couro natural/, tamanhos: [160], tamanhoBloco: 120, estica: { base: 1.20, braco: 0.2, rigido: 0.3 } }),
  // T-263: anúncios únicos (tamanho pelo nome exato do cartão 225; o mesmo bloco esticado de antes)
  'bru-banco-manchete': BRU_P('Banco Manchete', 'banco-manchete', { tamanhos: [65.5, 90, 120, 140, 160], tamanhoNomes: ['65,5 cm x 45 cm x 45 cm (L x A x P)', '90 cm x 45 cm x 45 cm (L x A x P)', '120 cm x 45 cm x 47,5 cm (L x A x P)', '140 cm x 45 cm x 47,5 cm (L x A x P)', '160 cm x 45 cm x 47,5 cm (L x A x P)'], tamanhoRotulos: ['65,5 cm', '90 cm', '120 cm', '140 cm', '160 cm'], tamanhoBloco: 120, estica: { base: 1.20, braco: 0.2, rigido: 0.3 } }),
  'bru-banco-argola': BRU_P('Banco Argola', 'banco-argola', { tamanhos: [120, 140, 160], tamanhoNomes: ['120 cm x 45 cm x 60 cm (L x A x P)', '140 cm x 45 cm x 60 cm (L x A x P)', '160 cm x 45 cm x 60 cm (L x A x P)'], tamanhoRotulos: ['120 cm', '140 cm', '160 cm'], tamanhoBloco: 161, estica: { base: 1.61, braco: 0.25, rigido: 0.3 } }),   // 65 e 90 cm sem 3D: forma do banco curto não conferida (mapa 09/12)
  'bru-banco-tiara': BRU_P('Banco Tiara', 'banco-tiara', { semLinha: true, tamanhos: [65, 92, 120, 140, 160], tamanhoBloco: 92, estica: { base: 0.92, braco: 0.15, rigido: 0.3 } }),
  'bru-banco-trilogia': BRU_P('Banco Trilogia', 'banco-trilogia'),
  'bru-aparador-argola': BRU_P('Aparador Argola', 'aparador-argola', { tamanhos: [140, 160, 180], tamanhoBloco: 180, estica: { base: 1.80, braco: 0.25, rigido: 0.3 }, laminas: ['laca', 'formica', 'vidro', 'espprata', 'carvalho', 'nogueira1', 'espbronze', 'marmorizado', 'extraclear', 'recouro', 'pauferro'] }),
  'bru-aparador-chancela-120-cm': BRU_P('Aparador Chancela 120 cm', 'aparador-chancela', { semEst: true, tamanhos: [120], tamanhoBloco: 180, estica: { base: 1.80, braco: 0.02, rigido: 0.3 }, laminas: ['laca', 'carvalho', 'nogueira1', 'vidro', 'formica'] }),
  'bru-aparador-chancela-140-cm': BRU_P('Aparador Chancela 140 cm', 'aparador-chancela', { semEst: true, tamanhos: [140], tamanhoBloco: 180, estica: { base: 1.80, braco: 0.02, rigido: 0.3 }, laminas: ['laca', 'carvalho', 'nogueira1', 'vidro', 'formica'] }),
  'bru-aparador-chancela-160-cm': BRU_P('Aparador Chancela 160 cm', 'aparador-chancela', { semEst: true, tamanhos: [160], tamanhoBloco: 180, estica: { base: 1.80, braco: 0.02, rigido: 0.3 }, laminas: ['laca', 'carvalho', 'nogueira1', 'vidro', 'formica'] }),
  'bru-aparador-chancela-180-cm': BRU_P('Aparador Chancela 180 cm', 'aparador-chancela', { semEst: true, tamanhos: [180], tamanhoBloco: 180, estica: { base: 1.80, braco: 0.02, rigido: 0.3 }, laminas: ['laca', 'carvalho', 'nogueira1', 'vidro', 'formica'] }),
  'bru-aparador-chancela': BRU_P('Aparador Chancela', 'aparador-chancela', { semEst: true, tamanhos: [120, 140, 160, 180], tamanhoBloco: 180, estica: { base: 1.80, braco: 0.02, rigido: 0.3 }, laminas: ['laca', 'carvalho', 'nogueira1', 'vidro', 'formica'] }), // T-263 anuncio unico
  'bru-aparador-fecho': BRU_P('Aparador Fecho', 'aparador-fecho', { tamanhos: [140, 160, 180], tamanhoBloco: 180, estica: { base: 1.80, braco: 0.02, rigido: 0.3 }, fundos: [40, 50, 50], fundoBloco: 50, laminas: ['laca', 'vidro', 'espprata', 'carvalho', 'nogueira1', 'espbronze', 'extraclear', 'recouro', 'pauferro'] }),
  'bru-aparador-malaquita': BRU_P('Aparador Malaquita', 'aparador-malaquita', { tamanhos: [120, 140, 160, 180], tamanhoBloco: 140, estica: { base: 1.40, braco: 0.02, rigido: 0.3 }, fundos: [40, 40, 50, 50], fundoBloco: 40, laminas: ['laca', 'formica', 'carvalho', 'nogueira1', 'pauferro', 'recouro'] }),
  'bru-aparador-pingente': BRU_P('Aparador Pingente', 'aparador-pingente', { tamanhos: [160, 180, 200, 220], tamanhoBloco: 160, estica: { base: 1.60, braco: 0.02, rigido: 0.3 }, fundos: [50, 50, 55, 60], fundoBloco: 50, laminas: ['laca', 'vidro', 'espprata', 'carvalho', 'nogueira1', 'espbronze', 'extraclear', 'recouro', 'pauferro'] }),
  'bru-aparador-pirita-120-cm': BRU_P('Aparador Pirita 120 cm', 'aparador-pirita', { semEst: true, tamanhos: [120], tamanhoBloco: 180, estica: { base: 1.80, braco: 0.02, rigido: 0.3 }, laminas: ['laca', 'carvalho', 'nogueira1', 'vidro', 'formica'] }),
  'bru-aparador-pirita-140-cm': BRU_P('Aparador Pirita 140 cm', 'aparador-pirita', { semEst: true, tamanhos: [140], tamanhoBloco: 180, estica: { base: 1.80, braco: 0.02, rigido: 0.3 }, laminas: ['laca', 'carvalho', 'nogueira1', 'vidro', 'formica'] }),
  'bru-aparador-pirita-160-cm': BRU_P('Aparador Pirita 160 cm', 'aparador-pirita', { semEst: true, tamanhos: [160], tamanhoBloco: 180, estica: { base: 1.80, braco: 0.02, rigido: 0.3 }, laminas: ['laca', 'carvalho', 'nogueira1', 'vidro', 'formica'] }),
  'bru-aparador-pirita-180-cm': BRU_P('Aparador Pirita 180 cm', 'aparador-pirita', { semEst: true, tamanhos: [180], tamanhoBloco: 180, estica: { base: 1.80, braco: 0.02, rigido: 0.3 }, laminas: ['laca', 'carvalho', 'nogueira1', 'vidro', 'formica'] }),
  'bru-aparador-pirita': BRU_P('Aparador Pirita', 'aparador-pirita', { semEst: true, tamanhos: [120, 140, 160, 180], tamanhoBloco: 180, estica: { base: 1.80, braco: 0.02, rigido: 0.3 }, laminas: ['laca', 'carvalho', 'nogueira1', 'vidro', 'formica'] }), // T-263 anuncio unico
  'bru-aparador-quilate': BRU_P('Aparador Quilate', 'aparador-quilate', { tamanhos: [120, 140, 160, 180, 200], tamanhoBloco: 180, estica: { base: 1.80, braco: 0.02, rigido: 0.3 }, fundos: [40, 40, 50, 50, 50], fundoBloco: 50, laminas: ['laca', 'formica', 'vidro', 'espprata', 'carvalho', 'nogueira1', 'espbronze', 'marmorizado', 'extraclear', 'recouro', 'pauferro'] }),
  'bru-aparador-relicario': BRU_P('Aparador Relicário', 'aparador-relicario', { tamanhos: [120, 140, 160, 180], tamanhoBloco: 180, estica: { base: 1.80, braco: 0.02, rigido: 0.3 }, fundos: [40, 40, 50, 50], fundoBloco: 50, laminas: ['laca', 'vidro', 'espprata', 'carvalho', 'nogueira1', 'espbronze', 'extraclear', 'recouro', 'pauferro'] }),
  'bru-aparador-vermeil': BRU_P('Aparador Vermeil', 'aparador-vermeil', { tamanhos: [120, 140, 160, 180], tamanhoBloco: 160, estica: { base: 1.60, braco: 0.02, rigido: 0.3 }, fundos: [40, 45, 50, 50], fundoBloco: 50, laminas: ['laca', 'formica', 'vidro', 'espprata', 'carvalho', 'nogueira1', 'espbronze', 'marmorizado', 'extraclear', 'recouro', 'pauferro'] }),
  'bru-buffet-paladio': BRU_P('Buffet Paládio', 'buffet-paladio', { tamanhos: [140, 160, 180, 200], tamanhoBloco: 200, estica: { base: 2.00, braco: 0.02, rigido: 0.3 }, laminas: ['laca', 'formica', 'vidro', 'espprata', 'carvalho', 'nogueira1', 'espbronze', 'marmorizado', 'extraclear', 'recouro', 'pauferro'] }),
  'bru-carrinho-bar-buril': BRU_P('Carrinho-Bar Buril', 'carrinho-bar-buril', { laminas: ['laca', 'carvalho', 'nogueira1', 'recouro', 'pauferro'] }),
  'bru-carrinho-bar-monograma': BRU_P('Carrinho-Bar Monograma', 'carrinho-bar-monograma', { laminas: ['laca', 'carvalho'] }),
  'bru-mesa-de-centro-entrelace': BRU_P('Mesa de Centro Entrelace', 'mesa-de-centro-entrelace', { tamanhos: [100], tamanhoBloco: 140, redonda: true, laminas: ['incolor', 'fume', 'refleta'] }),
  'bru-mesa-de-jantar-camafeu': BRU_P('Mesa de Jantar Camafeu', 'mesa-de-jantar-camafeu', { tamanhos: [240, 260], tamanhoBloco: 252, estica: { base: 2.52, braco: 0.02, rigido: 0.3 }, laminas: ['laca', 'formica', 'vidro', 'carvalho', 'nogueira1', 'extraclear', 'pauferro'] }),
  'bru-mesa-de-jantar-chancela-140-x-80-cm': BRU_P('Mesa de Jantar Chancela 140 x 80 cm', 'mesa-de-jantar-chancela', { semEst: true, tamanhos: [140], tamanhoBloco: 220, estica: { base: 2.20, braco: 0.02, rigido: 0.3 }, fundos: [80], fundoBloco: 110, laminas: ['laca', 'carvalho', 'nogueira1', 'vidro', 'formica'] }),
  'bru-mesa-de-jantar-chancela-160-x-80-cm': BRU_P('Mesa de Jantar Chancela 160 x 80 cm', 'mesa-de-jantar-chancela', { semEst: true, tamanhos: [160], tamanhoBloco: 220, estica: { base: 2.20, braco: 0.02, rigido: 0.3 }, fundos: [80], fundoBloco: 110, laminas: ['laca', 'carvalho', 'nogueira1', 'vidro', 'formica'] }),
  'bru-mesa-de-jantar-chancela-180-x-90-cm': BRU_P('Mesa de Jantar Chancela 180 x 90 cm', 'mesa-de-jantar-chancela', { semEst: true, tamanhos: [180], tamanhoBloco: 220, estica: { base: 2.20, braco: 0.02, rigido: 0.3 }, fundos: [90], fundoBloco: 110, laminas: ['laca', 'carvalho', 'nogueira1', 'vidro', 'formica'] }),
  'bru-mesa-de-jantar-chancela-200-x-100-cm': BRU_P('Mesa de Jantar Chancela 200 x 100 cm', 'mesa-de-jantar-chancela', { semEst: true, tamanhos: [200], tamanhoBloco: 220, estica: { base: 2.20, braco: 0.02, rigido: 0.3 }, fundos: [100], fundoBloco: 110, laminas: ['laca', 'carvalho', 'nogueira1', 'vidro', 'formica'] }),
  'bru-mesa-de-jantar-chancela-220-x-110-cm': BRU_P('Mesa de Jantar Chancela 220 x 110 cm', 'mesa-de-jantar-chancela', { semEst: true, tamanhos: [220], tamanhoBloco: 220, estica: { base: 2.20, braco: 0.02, rigido: 0.3 }, fundos: [110], fundoBloco: 110, laminas: ['laca', 'carvalho', 'nogueira1', 'vidro', 'formica'] }),
  'bru-mesa-de-jantar-chancela-240-x-120-cm': BRU_P('Mesa de Jantar Chancela 240 x 120 cm', 'mesa-de-jantar-chancela', { semEst: true, tamanhos: [240], tamanhoBloco: 220, estica: { base: 2.20, braco: 0.02, rigido: 0.3 }, fundos: [120], fundoBloco: 110, laminas: ['laca', 'carvalho', 'nogueira1', 'vidro', 'formica'] }),
  'bru-mesa-de-jantar-chancela': BRU_P('Mesa de Jantar Chancela', 'mesa-de-jantar-chancela', { semEst: true, tamanhos: [140, 160, 180, 200, 220, 240], tamanhoBloco: 220, estica: { base: 2.20, braco: 0.02, rigido: 0.3 }, fundos: [80, 80, 90, 100, 110, 120], fundoBloco: 110, laminas: ['laca', 'carvalho', 'nogueira1', 'vidro', 'formica'] }), // T-263 anuncio unico
  'bru-mesa-de-jantar-cravacao': BRU_P('Mesa de Jantar Cravação', 'mesa-de-jantar-cravacao', { tamanhos: [180, 200, 220, 240, 260, 280, 295], tamanhoBloco: 260, estica: { base: 2.60, braco: 0.02, rigido: 0.3 }, fundos: [90, 100, 110, 120, 120, 120, 120], fundoBloco: 120, laminas: ['laca', 'formica', 'vidro', 'carvalho', 'nogueira1', 'extraclear', 'pauferro'] }),
  'bru-mesa-de-jantar-fluorita-redonda-120-cm': BRU_P('Mesa de Jantar Fluorita Redonda 120 cm', 'mesa-de-jantar-fluorita-redonda', { semEst: true, tamanhos: [120], tamanhoBloco: 131, redonda: true, laminas: ['laca', 'carvalho', 'nogueira1', 'vidro', 'formica'] }),
  'bru-mesa-de-jantar-fluorita-redonda-140-cm': BRU_P('Mesa de Jantar Fluorita Redonda 140 cm', 'mesa-de-jantar-fluorita-redonda', { semEst: true, tamanhos: [140], tamanhoBloco: 131, redonda: true, laminas: ['laca', 'carvalho', 'nogueira1', 'vidro'] }),
  'bru-mesa-de-jantar-fluorita-redonda-160-cm': BRU_P('Mesa de Jantar Fluorita Redonda 160 cm', 'mesa-de-jantar-fluorita-redonda', { semEst: true, tamanhos: [160], tamanhoBloco: 131, redonda: true, laminas: ['laca', 'carvalho', 'nogueira1', 'vidro'] }),
  'bru-mesa-de-jantar-fluorita-redonda': BRU_P('Mesa de Jantar Fluorita Redonda', 'mesa-de-jantar-fluorita-redonda', { semEst: true, tamanhos: [120, 140, 160], tamanhoBloco: 131, redonda: true, laminas: ['laca', 'carvalho', 'nogueira1', 'vidro', 'formica'] }), // T-263 anuncio unico
  'bru-mesa-de-jantar-grumet': BRU_P('Mesa de Jantar Grumet', 'mesa-de-jantar-grumet', { tamanhos: [160, 180, 200, 220, 240, 260, 280, 295], tamanhoBloco: 240, estica: { base: 2.40, braco: 0.02, rigido: 0.3 }, fundos: [90, 90, 100, 110, 120, 120, 120, 120], fundoBloco: 120, laminas: ['laca', 'formica', 'vidro', 'carvalho', 'nogueira1', 'extraclear', 'pauferro'] }),
  'bru-mesa-de-jantar-madreperola': BRU_P('Mesa de Jantar Madrepérola', 'mesa-de-jantar-madreperola', { tamanhos: [160, 180, 200, 220, 240, 260, 280, 295], tamanhoBloco: 240, estica: { base: 2.40, braco: 0.02, rigido: 0.3 }, fundos: [90, 90, 100, 110, 120, 120, 120, 120], fundoBloco: 120, laminas: ['laca', 'formica', 'vidro', 'carvalho', 'nogueira1', 'extraclear', 'pauferro'] }),
  'bru-mesa-de-jantar-pave': BRU_P('Mesa de Jantar Pavê', 'mesa-de-jantar-pave', { tamanhos: [200, 220, 240, 260, 280, 295], tamanhoBloco: 260, estica: { base: 2.60, braco: 0.02, rigido: 0.3 }, fundos: [100, 110, 110, 120, 120, 120], fundoBloco: 120, laminas: ['laca', 'formica', 'vidro', 'carvalho', 'nogueira1', 'extraclear', 'pauferro'] }),
  'bru-mesa-de-jantar-pingente': BRU_P('Mesa de Jantar Pingente', 'mesa-de-jantar-pingente', { tamanhos: [200, 220, 240, 265], tamanhoBloco: 220, estica: { base: 2.20, braco: 0.02, rigido: 0.3 }, fundos: [100, 110, 120, 120], fundoBloco: 110, laminas: ['laca', 'formica', 'vidro', 'carvalho', 'nogueira1', 'extraclear', 'pauferro'] }),
  'bru-mesa-de-jantar-quilate': BRU_P('Mesa de Jantar Quilate', 'mesa-de-jantar-quilate', { tamanhos: [160, 180, 200, 220, 240, 260, 280, 295], tamanhoBloco: 240, estica: { base: 2.40, braco: 0.02, rigido: 0.3 }, fundos: [90, 90, 100, 120, 120, 120, 120, 120], fundoBloco: 120, laminas: ['laca', 'formica', 'vidro', 'carvalho', 'nogueira1', 'extraclear', 'pauferro'] }),
  'bru-mesa-de-jantar-tanzanita': BRU_P('Mesa de Jantar Tanzanita', 'mesa-de-jantar-tanzanita', { tamanhos: [160, 180, 200, 220], tamanhoBloco: 180, estica: { base: 1.80, braco: 0.02, rigido: 0.3 }, fundos: [90, 90, 100, 110], fundoBloco: 90, laminas: ['laca', 'formica', 'vidro', 'carvalho', 'nogueira1', 'extraclear', 'pauferro'] }),
  'bru-mesa-de-jantar-topazio': BRU_P('Mesa de Jantar Topázio', 'mesa-de-jantar-topazio', { tamanhos: [180, 200, 220, 240, 260, 280, 295], tamanhoBloco: 220, estica: { base: 2.20, braco: 0.02, rigido: 0.3 }, fundos: [90, 100, 110, 120, 120, 120, 120], fundoBloco: 110, laminas: ['laca', 'formica', 'vidro', 'carvalho', 'nogueira1', 'extraclear', 'pauferro'] }),
  'bru-mesa-de-jantar-trapezio': BRU_P('Mesa de Jantar Trapézio', 'mesa-de-jantar-trapezio', { tamanhos: [200, 220, 240, 260, 280, 295], tamanhoBloco: 248, estica: { base: 2.48, braco: 0.02, rigido: 0.3 }, fundos: [100, 110, 120, 120, 120, 120], fundoBloco: 120, laminas: ['laca', 'formica', 'vidro', 'carvalho', 'nogueira1', 'extraclear', 'pauferro'] }),
  'bru-mesa-de-jantar-turmalina-redonda': BRU_P('Mesa de Jantar Turmalina Redonda', 'mesa-de-jantar-turmalina-redonda', { tamanhos: [120, 140, 150], tamanhoBloco: 149, redonda: true, laminas: ['laca', 'formica', 'vidro', 'carvalho', 'nogueira1', 'extraclear', 'pauferro'] }),
  'bru-mesa-de-jantar-vermeil': BRU_P('Mesa de Jantar Vermeil', 'mesa-de-jantar-vermeil', { tamanhos: [180, 200, 220, 240, 260, 280, 295], tamanhoBloco: 260, estica: { base: 2.60, braco: 0.02, rigido: 0.3 }, fundos: [90, 100, 110, 120, 120, 120, 120], fundoBloco: 120, laminas: ['laca', 'formica', 'vidro', 'carvalho', 'nogueira1', 'extraclear', 'pauferro'] }),
  'bru-mesa-lateral-kunzita': BRU_P('Mesa Lateral Kunzita', 'mesa-lateral-kunzita', { semEst: true, laminas: ['laca', 'carvalho', 'nogueira1', 'vidro', 'formica'] }),
  'bru-mesa-lateral-rodio': BRU_P('Mesa Lateral Ródio', 'mesa-lateral-rodio', { laminas: ['recouro'] }),
  
/*BRU-FIM*/
  // Velluto (T-257): tecido pela personalização "Escolha o tecido (VEL):", linhas na derivação 208, tamanho em cartões. Catálogo em vel/catalogo.js.
  // Sofá Ônix: bloco de 281 × 75 × 95 cm gravado na medida do anúncio (276 × 77 × 90). TECIDO = corpo; PALHA, COURO e CUPULA = as três almofadas bola
  // (mesmo revestimento do sofá); PRETO, ACO e INOX = sapatas. 206 e 226 cm acompanham 2 almofadas (a da direita não aparece); 256 e 276 cm, 3.
  // T-284: mesas em madeira única. soVer = nada a escolher, o botão de aplicar some
  ...Object.fromEntries((() => {
    const M = (arq, nome, o = {}) => ['vel-' + arq, { nome, sobre: '', marca: 'vel', glb: 'vel/modelos/' + arq + '.glb', luzTampo: true, laminas: ['lamina'], veioEmPe: true, partes: { MADEIRA: 'madeira', PRETO: 'preto', VIDRO: 'vidro' }, ...o }];
    const L = (arq, nome, d, a) => M(arq, nome, { glb: undefined, tamanhos: [1, 2, 3], tamanhoBloco: 1, tamanhoNomes: ['Menor · ' + d + ' cm x ' + a[0] + ' cm x ' + d + ' cm (L x A x P)', 'Maior · ' + d + ' cm x ' + a[1] + ' cm x ' + d + ' cm (L x A x P)', 'Conjunto · maior e menor'], tamanhoRotulos: ['Menor', 'Maior', 'Conjunto'], glbTam: ['menor', 'maior', 'conjunto'].map(s => 'vel/modelos/' + arq + '-' + s + '.glb') });
    return [
      M('mesa-de-centro-delta', 'Mesa de Centro Delta', { soVer: true }), M('mesa-de-centro-nervura', 'Mesa de Centro Nervura', { soVer: true }), M('mesa-de-escritorio-nervura', 'Mesa de Escritório Nervura', { soVer: true }),
      M('mesa-de-jantar-ampulheta', 'Mesa de Jantar Ampulheta', { soVer: true }), M('mesa-de-jantar-apice', 'Mesa de Jantar Ápice', { soVer: true }), M('mesa-de-jantar-delta', 'Mesa de Jantar Delta', { soVer: true }),
      M('mesa-de-jantar-nacar', 'Mesa de Jantar Nácar', { tamanhos: [130, 140], tamanhoBloco: 140, redonda: true, tamanhoNomes: [130, 140].map(t => t + ' cm x 77 cm x ' + t + ' cm (L x A x P)'), tamanhoRotulos: ['130 cm', '140 cm'] }),
      L('mesa-lateral-apice', 'Mesa Lateral Ápice', 40, [48, 58]), L('mesa-lateral-nacar', 'Mesa Lateral Nácar', 40, [50, 60])
    ];
  })()),
  'vel-onix-sofa': { nome: 'Sofá Ônix', sobre: '', marca: 'vel', glb: 'vel/modelos/sofa-onix.glb?v=2', partes: { TECIDO: 'tecido', MADEIRA: 'costura', PALHA: 'tecido', ACO: 'costura', CUPULA: 'tecido', INOX: 'costura', PRETO: 'preto' }, tamanhos: [206, 226, 256, 276], tamanhoBloco: 276, estica: { base: 2.76, braco: 0.68, rigido: 0.3 }, ocultaEm: { 206: ['#5', '#6'], 226: ['#5', '#6'], 256: ['#2', '#4'], 276: ['#2', '#4'] } },
  // Sofá Ônix Angular: bloco de 260 × 81 × 93 cm gravado em 260 × 77 × 90. TECIDO = base e encosto; PALHA = almofada meia-lua; COURO e CUPULA = as duas
  // almofadas bola; PRETO, ACO e INOX = sapatas. Só a faixa do meio estica (zona); a ponta sem encosto e a curva do braço não deformam.
  'vel-onix-angular-sofa': { nome: 'Sofá Ônix Angular', sobre: '', marca: 'vel', glb: 'vel/modelos/sofa-onix-angular.glb?v=2', partes: { TECIDO: 'tecido', PALHA: 'tecido', CUPULA: 'tecido', INOX: 'costura', PRETO: 'preto', ACO: 'preto', VIDRO: 'preto' }, tamanhos: [240, 260, 300, 330, 360], tamanhoBloco: 260, estica: { base: 2.60, zona: [-0.2, 0.5], rigido: 0.55, porMalha: true } },
  // Ilha Bela, lote 1 (T-257, 22/12/2026): poltronas e chaise de medida única, blocos da fábrica gravados na medida do anúncio. Só tecido (PRETO = base, pés e sapatas).
  'vel-abraco-poltrona': { nome: 'Poltrona Abraço', sobre: '', marca: 'vel', glb: 'vel/modelos/poltrona-abraco.glb', partes: { TECIDO: 'tecido', PRETO: 'preto' }, semTecido: /^Couro natural/ },   // o anúncio não tem a linha de couro legítimo
  'vel-bloco-poltrona': { nome: 'Poltrona Bloco', sobre: '', marca: 'vel', glb: 'vel/modelos/poltrona-bloco.glb', partes: { TECIDO: 'tecido', PRETO: 'preto' } },
  'vel-orbe-poltrona': { nome: 'Poltrona Orbe', sobre: '', marca: 'vel', glb: 'vel/modelos/poltrona-orbe.glb', partes: { TECIDO: 'tecido', PRETO: 'preto' } },
  'vel-rotunda-poltrona': { nome: 'Poltrona Rotunda', sobre: '', marca: 'vel', glb: 'vel/modelos/poltrona-rotunda.glb', partes: { TECIDO: 'tecido', PRETO: 'preto' } },   // as duas almofadas soltas saem no tecido do corpo
  'vel-faia-poltrona': { nome: 'Poltrona Faia', sobre: '', marca: 'vel', glb: 'vel/modelos/poltrona-faia.glb', partes: { TECIDO: 'tecido', PRETO: 'preto', CUPULA: 'cupula' }, corCupula: '#B98D5E' },   // CUPULA = base em lâmina, cor fixa (o anúncio não tem lista de lâmina)
  'vel-casulo-poltrona': { nome: 'Poltrona Casulo', sobre: '', marca: 'vel', glb: 'vel/modelos/poltrona-casulo.glb', partes: { TECIDO: 'tecido', PRETO: 'preto' } },
  'vel-onix-poltrona': { nome: 'Poltrona Ônix', sobre: '', marca: 'vel', glb: 'vel/modelos/poltrona-onix.glb', partes: { TECIDO: 'tecido', PRETO: 'preto' } },   // o Modelo (fixa ou giratória) não muda o desenho: fica na página
  'vel-onix-chaise': { nome: 'Chaise Ônix', sobre: '', marca: 'vel', glb: 'vel/modelos/chaise-onix.glb', partes: { TECIDO: 'tecido', PRETO: 'preto' } },
  // Ilha Bela, lote 2 (T-257, 22/12/2026): mais poltronas de medida única. Onde o anúncio tem Modelo (base fixa ou giratória, com pufe), ele fica na página e o desenho é o do bloco.
  'vel-plano-poltrona': { nome: 'Poltrona Plano', sobre: '', marca: 'vel', glb: 'vel/modelos/poltrona-plano.glb', partes: { TECIDO: 'tecido', PRETO: 'preto' } },
  'vel-novelo-poltrona': { nome: 'Poltrona Novelo', sobre: '', marca: 'vel', glb: 'vel/modelos/poltrona-novelo.glb', partes: { TECIDO: 'tecido', PRETO: 'preto' }, semTecido: /^Couro natural/ },   // o anúncio não tem a linha de couro legítimo
  'vel-ondina-poltrona': { nome: 'Poltrona Ondina', sobre: '', marca: 'vel', glb: 'vel/modelos/poltrona-ondina.glb', partes: { TECIDO: 'tecido', PRETO: 'preto' } },
  'vel-metropole-poltrona': { nome: 'Poltrona Metrópole', sobre: '', marca: 'vel', glb: 'vel/modelos/poltrona-metropole.glb', partes: { TECIDO: 'tecido', PRETO: 'preto' } },   // módulo do sofá estreitado para 80 cm e espelhado, como na foto
  'vel-nacar-poltrona': { nome: 'Poltrona Nácar', sobre: '', marca: 'vel', glb: 'vel/modelos/poltrona-nacar.glb', partes: { TECIDO: 'tecido', PRETO: 'preto', CUPULA: 'cupula' }, corCupula: '#B98D5E' },   // CUPULA = concha do encosto em lâmina, cor fixa
  'vel-argila-poltrona': { nome: 'Poltrona Argila', sobre: '', marca: 'vel', glb: 'vel/modelos/poltrona-argila.glb', partes: { TECIDO: 'tecido', PRETO: 'preto' } },   // sem o pufe do Modelo "com pufe"
  'vel-petala-poltrona': { nome: 'Poltrona Pétala', sobre: '', marca: 'vel', glb: 'vel/modelos/poltrona-petala.glb', partes: { TECIDO: 'tecido', PRETO: 'preto' } },
  'vel-luar-poltrona': { nome: 'Poltrona Luar', sobre: '', marca: 'vel', glb: 'vel/modelos/poltrona-luar.glb', partes: { TECIDO: 'tecido', PRETO: 'preto' } },
  // Ilha Bela, lote 3 (T-257, 22/12/2026): poltronas. Modelo (base, pés, com pufe) fica na página.
  'vel-espiral-poltrona': { nome: 'Poltrona Espiral', sobre: '', marca: 'vel', glb: 'vel/modelos/poltrona-espiral.glb', partes: { TECIDO: 'tecido', PRETO: 'preto' } },
  'vel-recanto-poltrona': { nome: 'Poltrona Recanto', sobre: '', marca: 'vel', glb: 'vel/modelos/poltrona-recanto.glb', partes: { TECIDO: 'tecido', PRETO: 'preto', CUPULA: 'cupula' }, corCupula: '#8A6A4A' },   // CUPULA = pés de madeira, cor fixa
  'vel-abside-poltrona': { nome: 'Poltrona Abside', sobre: '', marca: 'vel', glb: 'vel/modelos/poltrona-abside.glb', partes: { TECIDO: 'tecido', PRETO: 'preto' } },
  'vel-girassol-poltrona': { nome: 'Poltrona Girassol', sobre: '', marca: 'vel', glb: 'vel/modelos/poltrona-girassol.glb', partes: { TECIDO: 'tecido', PRETO: 'preto', CUPULA: 'cupula' }, corCupula: '#4A3426' },   // CUPULA = pés de madeira, cor fixa
  // Ilha Bela, lote 4 (T-257, 22/12/2026): pufes e Recosto (modelo refeito pelas fotos do anúncio). Pufes com tamanho: um GLB por medida (glbTam) ou diâmetro (redonda).
  'vel-recosto-poltrona': { nome: 'Poltrona Recosto', sobre: '', marca: 'vel', glb: 'vel/modelos/poltrona-recosto.glb', partes: { TECIDO: 'tecido', MADEIRA: 'costura', CUPULA: 'cupula' }, corCupula: '#8A5A33' },   // modelo gerado pelas fotos (o bloco da fábrica simplifica o encosto); CUPULA = pés de madeira, cor fixa
  'vel-arena-pufe': { nome: 'Pufe Arena', sobre: '', marca: 'vel', glb: 'vel/modelos/pufe-arena.glb', partes: { TECIDO: 'tecido', PRETO: 'preto' } },
  'vel-meandro-pufe': { nome: 'Pufe Meandro', sobre: '', marca: 'vel', glb: 'vel/modelos/pufe-meandro.glb', partes: { TECIDO: 'tecido' }, tamanhos: [80, 90, 100, 110, 120], tamanhoRotulos: [80, 90, 100, 110, 120].map(d => 'Ø ' + d + ' cm'), tamanhoBloco: 120, redonda: true },
  'vel-girassol-pufe': { nome: 'Pufe Girassol', sobre: '', marca: 'vel', glb: 'vel/modelos/pufe-girassol.glb', partes: { TECIDO: 'tecido', CUPULA: 'cupula' }, corCupula: '#4A3426' },   // CUPULA = pés de madeira, cor fixa
  'vel-casulo-pufe': { nome: 'Pufe Casulo', sobre: '', marca: 'vel', partes: { TECIDO: 'tecido', PRETO: 'preto' }, tamanhos: [74, 105, 135, 155], tamanhoBloco: 74, glbTam: [74, 105, 135, 155].map(w => 'vel/modelos/pufe-casulo-' + w + '.glb') },   // 74 = redondo; os demais = oval
  'vel-recanto-pufe': { nome: 'Pufe Recanto', sobre: '', marca: 'vel', partes: { TECIDO: 'tecido' }, tamanhos: [80, 90, 100, 110, 120], tamanhoBloco: 120, glbTam: [80, 90, 100, 110, 120].map(w => 'vel/modelos/pufe-recanto-' + w + '.glb') },
  // Ilha Bela, lote 5 (T-257, 22/12/2026): Quartzo (bloco dos pés em acrílico) e sofás inteiros, um GLB por largura do anúncio.
  'vel-albion-sofa': { nome: 'Sofá Albion', sobre: '', marca: 'vel', partes: { TECIDO: 'tecido', PRETO: 'preto' }, tamanhos: [180, 200, 220, 240], tamanhoBloco: 240, glbTam: [180, 200, 220, 240].map(w => 'vel/modelos/sofa-albion-' + w + '.glb') },
  'vel-plano-sofa': { nome: 'Sofá Plano', sobre: '', marca: 'vel', partes: { TECIDO: 'tecido' }, tamanhos: [140, 160, 180], tamanhoBloco: 180, glbTam: [140, 160, 180].map(w => 'vel/modelos/sofa-plano-' + w + '.glb') },
  'vel-casulo-sofa': { nome: 'Sofá Casulo', sobre: '', marca: 'vel', partes: { TECIDO: 'tecido', PRETO: 'preto' }, tamanhos: [225, 255], tamanhoBloco: 255, glbTam: [225, 255].map(w => 'vel/modelos/sofa-casulo-' + w + '.glb') },
  'vel-meia-lua-sofa': { nome: 'Sofá Meia-Lua', sobre: '', marca: 'vel', glb: 'vel/modelos/sofa-meia-lua.glb', partes: { TECIDO: 'tecido', CUPULA: 'cupula' }, corCupula: '#A8845C' },
  'vel-ondina-sofa': { nome: 'Sofá Ondina', sobre: '', marca: 'vel', partes: { TECIDO: 'tecido' }, tamanhos: [200, 220, 250], tamanhoBloco: 250, glbTam: [200, 220, 250].map(w => 'vel/modelos/sofa-ondina-' + w + '.glb') },
  'vel-quartzo-poltrona': { nome: 'Poltrona Quartzo', sobre: '', marca: 'vel', glb: 'vel/modelos/poltrona-quartzo.glb', partes: { TECIDO: 'tecido', VIDRO: 'vidro' } },   // bloco do Modelo "Pés em acrílico" (o da capa); o Modelo fica na página
  // Ilha Bela, lote 6 (T-257, 22/12/2026): sofás inteiros restantes e peças de capa. Capa = lista própria de 8 tecidos ("Escolha o tecido de capa (VEL):"), sem linha de preço.
  'vel-abrigo-sofa': { nome: 'Sofá Abrigo', sobre: '', marca: 'vel', partes: { TECIDO: 'tecido', CUPULA: 'cupula' }, corCupula: '#5E4433', tamanhos: [250, 270, 290], tamanhoBloco: 290, glbTam: [250, 270, 290].map(w => 'vel/modelos/sofa-abrigo-' + w + '.glb') },   // CUPULA = estrutura de madeira, cor fixa
  'vel-espiral-sofa': { nome: 'Sofá Espiral com Chaise', sobre: '', marca: 'vel', glb: 'vel/modelos/sofa-espiral-com-chaise.glb', partes: { TECIDO: 'tecido', PRETO: 'preto', CUPULA: 'cupula' }, corCupula: '#6B4A36' },
  'vel-nimbo-sofa': { nome: 'Sofá Nimbo', sobre: '', marca: 'vel', linhas: VEL_CAPA, semLinha: true, partes: { TECIDO: 'tecido', CUPULA: 'cupula' }, corCupula: '#6B4A36', tamanhos: [200, 225, 250], tamanhoBloco: 250, glbTam: [200, 225, 250].map(w => 'vel/modelos/sofa-nimbo-' + w + '.glb') },
  'vel-nimbo-poltrona': { nome: 'Poltrona Nimbo', sobre: '', marca: 'vel', linhas: VEL_CAPA, semLinha: true, glb: 'vel/modelos/poltrona-nimbo.glb', partes: { TECIDO: 'tecido', CUPULA: 'cupula' }, corCupula: '#6B4A36' },   // derivada do bloco do sofá (não há bloco da poltrona)
  'vel-menorca-sofa': { nome: 'Sofá Menorca', sobre: '', marca: 'vel', linhas: VEL_CAPA, semLinha: true, partes: { TECIDO: 'tecido', PRETO: 'preto' }, tamanhos: [195, 225, 250], tamanhoBloco: 250, glbTam: [195, 225, 250].map(w => 'vel/modelos/sofa-menorca-' + w + '.glb') },
  'vel-menorca-pufe': { nome: 'Pufe Menorca', sobre: '', marca: 'vel', linhas: VEL_CAPA, semLinha: true, glb: 'vel/modelos/pufe-menorca.glb', partes: { TECIDO: 'tecido', PRETO: 'preto' } },
  'vel-taormina-pufe': { nome: 'Pufe Taormina', sobre: '', marca: 'vel', linhas: VEL_CAPA, semLinha: true, glb: 'vel/modelos/pufe-taormina.glb', partes: { TECIDO: 'tecido', PRETO: 'preto' } },
  // Ilha Bela, lote 7 (T-257, 22/12/2026)
  'vel-franzido-sofa': { nome: 'Sofá Meia-Lua Franzido', sobre: '', marca: 'vel', glb: 'vel/modelos/sofa-meia-lua-franzido.glb', partes: { TECIDO: 'tecido', CUPULA: 'cupula' }, corCupula: '#6B4A36' },
  'vel-ravello-sofa': { nome: 'Sofá Ravello', sobre: '', marca: 'vel', linhas: VEL_CAPA, semLinha: true, partes: { TECIDO: 'tecido', PRETO: 'preto' }, tamanhos: [195, 225, 250], tamanhoBloco: 250, glbTam: [195, 225, 250].map(w => 'vel/modelos/sofa-ravello-' + w + '.glb') },
  'vel-portofino-sofa': { nome: 'Sofá Portofino', sobre: '', marca: 'vel', linhas: VEL_CAPA, semLinha: true, partes: { TECIDO: 'tecido', PRETO: 'preto' }, tamanhos: [220, 250, 270], tamanhoBloco: 250, glbTam: [220, 250, 270].map(w => 'vel/modelos/sofa-portofino-' + w + '.glb') },
  // Ilha Bela, lote 8 (T-257, 22/12/2026): modulares de composição fixa (2 braços + N módulos); um GLB por largura, só os módulos esticam
  'vel-metropole-sofa': { nome: 'Sofá Metrópole', sobre: '', marca: 'vel', partes: { TECIDO: 'tecido' }, tamanhos: [300, 330, 360, 390, 420], tamanhoBloco: 420, glbTam: [300, 330, 360, 390, 420].map(w => 'vel/modelos/sofa-metropole-' + w + '.glb') },
  'vel-capri-sofa': { nome: 'Sofá Capri', sobre: '', marca: 'vel', linhas: VEL_CAPA, semLinha: true, partes: { TECIDO: 'tecido' }, tamanhos: [190, 210, 230, 250, 270], tamanhoBloco: 270, glbTam: [190, 210, 230, 250, 270].map(w => 'vel/modelos/sofa-capri-' + w + '.glb') },
  'vel-alcova-sofa': { nome: 'Sofá Alcova', sobre: '', marca: 'vel', partes: { TECIDO: 'tecido', PRETO: 'preto' }, tamanhos: [200, 220, 240, 260, 280], tamanhoBloco: 280, glbTam: [200, 220, 240, 260, 280].map(w => 'vel/modelos/sofa-alcova-' + w + '.glb') },
  'vel-cumulo-retratil-sofa': { nome: 'Sofá Cúmulo Retrátil', sobre: '', marca: 'vel', partes: { TECIDO: 'tecido', PRETO: 'preto' }, tamanhos: [200, 220, 240, 260, 280], tamanhoBloco: 280, glbTam: [200, 220, 240, 260, 280].map(w => 'vel/modelos/sofa-cumulo-retratil-' + w + '.glb') },   // o 3D mostra o sofá fechado, como a foto de capa
  // Ilha Bela, lote 9 (T-257, 22/12/2026): sofás com mapa de bloco conferido pela foto
  'vel-veneto-sofa': { nome: 'Sofá Vêneto', sobre: '', marca: 'vel', partes: { TECIDO: 'tecido', CUPULA: 'cupula' }, corCupula: '#B8813F', tamanhos: [170, 210, 230, 250, 270], tamanhoBloco: 270, glbTam: [170, 210, 230, 250, 270].map(w => 'vel/modelos/sofa-veneto-' + w + '.glb') },   // CUPULA = base e pés de madeira, cor fixa
  'vel-anfitriao-sofa-cama': { nome: 'Sofá-cama Anfitrião', sobre: '', marca: 'vel', partes: { TECIDO: 'tecido' }, tamanhos: [96, 116, 156, 176], tamanhoBloco: 176, glbTam: [96, 116, 156, 176].map(w => 'vel/modelos/sofa-cama-anfitriao-' + w + '.glb') },
  'vel-plato-sofa': { nome: 'Sofá Platô', sobre: '', marca: 'vel', glb: 'vel/modelos/sofa-plato.glb', partes: { TECIDO: 'tecido', CUPULA: 'cupula', PRETO: 'preto' }, corCupula: '#9C6B3F' },
  'vel-plato-duplo-sofa': { nome: 'Sofá Platô Duplo', sobre: '', marca: 'vel', glb: 'vel/modelos/sofa-plato-duplo.glb', partes: { TECIDO: 'tecido', CUPULA: 'cupula', PRETO: 'preto' }, corCupula: '#B98A55' },
  'vel-retilineo-sofa-cama': { nome: 'Sofá-cama Retilíneo', sobre: '', marca: 'vel', glb: 'vel/modelos/sofa-cama-retilineo.glb', partes: { TECIDO: 'tecido', PRETO: 'preto' } },
  'vel-pousada-sofa-cama': { nome: 'Sofá-cama Pousada', sobre: '', marca: 'vel', partes: { TECIDO: 'tecido' }, tamanhos: [94, 154, 172, 214], tamanhoBloco: 214, glbTam: [94, 154, 172, 214].map(w => 'vel/modelos/sofa-cama-pousada-' + w + '.glb') },
  'vel-visconde-sofa': { nome: 'Sofá Visconde', sobre: '', marca: 'vel', partes: { TECIDO: 'tecido', CUPULA: 'cupula' }, corCupula: '#B8813F', tamanhos: [168, 248], tamanhoBloco: 248, glbTam: [168, 248].map(w => 'vel/modelos/sofa-visconde-' + w + '.glb') },
  // Ilha Bela, lote 10 (T-257, 22/12/2026): Quartzo Retrátil, Galeria (2 módulos + 2 braços, metade direita espelhada) e 3 cadeiras
  'vel-quartzo-retratil-sofa': { nome: 'Sofá Quartzo Retrátil', sobre: '', marca: 'vel', partes: { TECIDO: 'tecido' }, tamanhos: [210, 230, 250, 270, 290], tamanhoBloco: 290, glbTam: [210, 230, 250, 270, 290].map(w => 'vel/modelos/sofa-quartzo-retratil-' + w + '.glb') },
  'vel-galeria-sofa': { nome: 'Sofá Galeria', sobre: '', marca: 'vel', partes: { TECIDO: 'tecido' }, tamanhos: [210, 230, 250, 270, 330], tamanhoBloco: 330, glbTam: [210, 230, 250, 270, 330].map(w => 'vel/modelos/sofa-galeria-' + w + '.glb') },
  'vel-nacar-cadeira': { nome: 'Cadeira Nácar', sobre: '', marca: 'vel', glb: 'vel/modelos/cadeira-nacar.glb', partes: { TECIDO: 'tecido', CUPULA: 'cupula' }, corCupula: '#8A5A34' },
  'vel-facetta-cadeira': { nome: 'Cadeira Facetta', sobre: '', marca: 'vel', glb: 'vel/modelos/cadeira-facetta.glb', partes: { TECIDO: 'tecido', CUPULA: 'cupula' }, corCupula: '#C9A06E' },
  'vel-campanula-cadeira': { nome: 'Cadeira Campânula', sobre: '', marca: 'vel', glb: 'vel/modelos/cadeira-campanula.glb', partes: { TECIDO: 'tecido', CUPULA: 'cupula' }, corCupula: '#C9A06E' },
  // Seiva, lote 1 (T-264, 22/12/2026): blocos do perfil da fábrica na 3D Warehouse. Cúpula das luminárias e tampo de vidro em cor fixa (CUPULA)
  'sv-cadeira-cavalet': SV_P('Cadeira Cavalet', 'cadeira-cavalet'),
  'sv-cadeira-veronica': SV_P('Cadeira Verônica', 'cadeira-veronica'),
  'sv-luminaria-argonne': SV_P('Luminária de Chão Argonne', 'luminaria-argonne'),
  'sv-luminaria-dubai': SV_P('Luminária de Chão Dubai', 'luminaria-dubai'),
  'sv-aparador-san-marino-laminado': SV_P('Aparador San Marino Laminado', 'aparador-san-marino-laminado', { madeiras: SV5 }),
  'sv-mesa-columbia-laminada': SV_P('Mesa de Jantar Colúmbia Laminada', 'mesa-columbia-laminada-210', { madeiras: SV5, tamanhos: [140, 160, 180, 210], tamanhoBloco: 210, glbTam: [140, 160, 180, 210].map(w => 'sv/modelos/mesa-columbia-laminada-' + w + '.glb') }),
  'sv-mesa-columbia-vidro': SV_P('Mesa de Jantar Colúmbia Vidro', 'mesa-columbia-vidro', { madeiras: SV5, corCupula: '#ECE9E1' }),
  // Seiva, 2ª rodada (T-264, 22/12/2026): blocos .skp da biblioteca da fábrica, convertidos pela Warehouse da loja. Ferragem dourada sem escolha no anúncio = cor fixa (corPreto)
  'sv-aparador-priori': SV_P('Aparador Priori', 'aparador-priori', { partes: { ESPELHO: 'espelho' } }),
  'sv-buffet-priori': SV_P('Buffet Priori', 'buffet-priori', { madeiras: SV3.slice(0, 2), partes: { ACO: 'preto' }, corPreto: '#B3966A' }),
  'sv-comoda-charmat': SV_P('Cômoda Charmat', 'comoda-charmat', { madeiras: SV3.slice(0, 2), partes: { ACO: 'preto' }, corPreto: '#B3966A' }),
  'sv-escrivaninha-console-office': SV_P('Escrivaninha Console Office', 'escrivaninha-console-office', { madeiras: SV3.slice(0, 2), partes: { ACO: 'preto' } }),
  'sv-mesa-de-cabeceira-charmat': SV_P('Mesa de Cabeceira Charmat', 'mesa-de-cabeceira-charmat', { madeiras: SV3.slice(0, 2), partes: { ACO: 'preto' }, corPreto: '#B3966A' }),
  'sv-cabideiro-charmat': SV_P('Cabideiro Charmat com LED', 'cabideiro-charmat', { partes: { ACO: 'metal' }, corCupula: '#FFF3D6' }),
  'sv-banqueta-astom': SV_P('Banqueta Astom', 'banqueta-astom'),
  'sv-cadeira-priori': SV_P('Cadeira Priori', 'cadeira-priori'),
  'sv-cadeira-catarina': SV_P('Cadeira Catarina', 'cadeira-catarina'),
  'sv-cadeira-sotille': SV_P('Cadeira Sotille', 'cadeira-sotille', { partes: { ACO: 'metal' } }),
  'sv-cadeira-astom': SV_P('Cadeira Astom', 'cadeira-astom'),
  'sv-cadeira-olivia': SV_P('Cadeira Olivia', 'cadeira-olivia'),
  'sv-cadeira-olivia-estofada': SV_P('Cadeira Olivia Estofada', 'cadeira-olivia-estofada'),
  'sv-poltrona-merlot': SV_P('Poltrona Merlot', 'poltrona-merlot'),
  'sv-poltrona-lusso': SV_P('Poltrona Lusso', 'poltrona-lusso'),
  'sv-puff-charmat': SV_P('Puff Charmat', 'puff-charmat-72', { partes: { COURO: 'couro' }, tamanhos: [72, 132], tamanhoBloco: 72, glbTam: [72, 132].map(w => 'sv/modelos/puff-charmat-' + w + '.glb') }),
  'sv-puff-redondo-charmat': SV_P('Puff Redondo Charmat', 'puff-redondo-charmat', { partes: { COURO: 'couro' } }),
  'sv-mesa-auxiliar-haltere-alta': SV_P('Mesa Auxiliar Haltere Alta', 'mesa-auxiliar-haltere-alta'),
  'sv-mesa-auxiliar-haltere-baixa': SV_P('Mesa Auxiliar Haltere Baixa', 'mesa-auxiliar-haltere-baixa'),
  'sv-mesa-auxiliar-mahal-alta': SV_P('Mesa Auxiliar Mahal Alta', 'mesa-auxiliar-mahal-alta'),
  'sv-mesa-auxiliar-mahal-media': SV_P('Mesa Auxiliar Mahal Média', 'mesa-auxiliar-mahal-media'),
  'sv-mesa-auxiliar-teka-alta': SV_P('Mesa Auxiliar Teka Alta', 'mesa-auxiliar-teka-alta'),
  'sv-mesa-auxiliar-teka-media': SV_P('Mesa Auxiliar Teka Média', 'mesa-auxiliar-teka-media'),
  'sv-mesa-de-cabeceira-kairos-direita': SV_P('Mesa de Cabeceira Kairos Direita', 'mesa-de-cabeceira-kairos-direita'),
  'sv-mesa-de-cabeceira-kairos-esquerda': SV_P('Mesa de Cabeceira Kairos Esquerda', 'mesa-de-cabeceira-kairos-esquerda'),
  'sv-luminaria-mahal': SV_P('Luminária de Chão Mahal', 'luminaria-mahal'),
  'sv-mesa-auxiliar-duna-alta': SV_P('Mesa Auxiliar Duna Alta', 'mesa-auxiliar-duna-alta', { madeiras: SV5, partes: { ACO: 'metal' } }),
  'sv-mesa-auxiliar-duna-media': SV_P('Mesa Auxiliar Duna Média', 'mesa-auxiliar-duna-media', { madeiras: SV5, partes: { ACO: 'metal' } }),
  'sv-cristaleira-vitro': SV_P('Cristaleira Vitrô', 'cristaleira-vitro', { madeiras: SV3.slice(0, 2), partes: { ACO: 'preto' }, corPreto: '#B3966A' }),
  'sv-buffet-vitro': SV_P('Buffet Vitrô', 'buffet-vitro', { madeiras: SV3.slice(0, 2), partes: { ACO: 'preto' }, corPreto: '#B3966A' }),
  'sv-mesa-de-cabeceira-agatha': SV_P('Mesa de Cabeceira Agatha com Luminária', 'mesa-de-cabeceira-agatha', { partes: { ACO: 'metal' } }),
  'sv-luminaria-agatha': SV_P('Luminária de Chão Agatha com Mesa Auxiliar', 'luminaria-agatha', { partes: { ACO: 'metal' } }),
  'sv-mesa-priori': SV_P('Mesa de Jantar Priori', 'mesa-priori-210', { tamanhos: [210, 240], tamanhoBloco: 210, glbTam: [210, 240].map(w => 'sv/modelos/mesa-priori-' + w + '.glb') }),
  'sv-mesa-redonda-dubai': SV_P('Mesa de Jantar Redonda Dubai Laminada', 'mesa-redonda-dubai-140', { tamanhos: [100, 120, 140], tamanhoBloco: 140, glbTam: [100, 120, 140].map(w => 'sv/modelos/mesa-redonda-dubai-' + w + '.glb') }),
  'sv-mesa-redonda-mahal': SV_P('Mesa de Jantar Redonda Mahal', 'mesa-redonda-mahal-140', { tamanhos: [100, 120, 140], tamanhoBloco: 140, glbTam: [100, 120, 140].map(w => 'sv/modelos/mesa-redonda-mahal-' + w + '.glb') }),
  'sv-mesa-oval-dubai': SV_P('Mesa de Jantar Oval Dubai Laminada', 'mesa-oval-dubai-240', { tamanhos: [140, 210, 240], tamanhoBloco: 240, glbTam: [140, 210, 240].map(w => 'sv/modelos/mesa-oval-dubai-' + w + '.glb') }),
  'sv-mesa-retangular-dubai': SV_P('Mesa de Jantar Retangular Dubai Laminada', 'mesa-retangular-dubai-240', { tamanhos: [140, 210, 240], tamanhoBloco: 240, glbTam: [140, 210, 240].map(w => 'sv/modelos/mesa-retangular-dubai-' + w + '.glb') }),
  'sv-aparador-new-columbis': SV_P('Aparador New Columbis', 'aparador-new-columbis-160', { madeiras: SV5, tamanhos: [140, 160, 180], tamanhoBloco: 160, glbTam: [140, 160, 180].map(w => 'sv/modelos/aparador-new-columbis-' + w + '.glb') }),
  'sv-mesa-panamera': SV_P('Mesa de Jantar Panamera Laminada', 'mesa-panamera-210', { madeiras: SV5, tamanhos: [140, 160, 180, 210, 240], tamanhoBloco: 210, glbTam: [140, 160, 180, 210, 240].map(w => 'sv/modelos/mesa-panamera-' + w + '.glb') }),
  'sv-mesa-redonda-macan': SV_P('Mesa de Jantar Redonda Macan', 'mesa-redonda-macan', { madeiras: SV5 }),
  'sv-mesa-wave': SV_P('Mesa de Jantar Wave Laminada', 'mesa-wave-210', { madeiras: SV5, tamanhos: [180, 210, 240], tamanhoBloco: 210, glbTam: [180, 210, 240].map(w => 'sv/modelos/mesa-wave-' + w + '.glb') }),
  'sv-buffet-radiato': SV_P('Buffet Radiato', 'buffet-radiato-167', { partes: { ACO: 'metal' }, tamanhos: [167, 208], tamanhoBloco: 167, glbTam: [167, 208].map(w => 'sv/modelos/buffet-radiato-' + w + '.glb') }),
  'sv-mesa-auxiliar-loft-alta': SV_P('Mesa Auxiliar Loft Alta', 'mesa-auxiliar-loft-alta'),
  'sv-mesa-auxiliar-loft-media': SV_P('Mesa Auxiliar Loft Média', 'mesa-auxiliar-loft-media'),
  'sv-mesa-auxiliar-hill-alta': SV_P('Mesa Auxiliar Hill Alta', 'mesa-auxiliar-hill-alta'),
  'sv-mesa-auxiliar-hill-media': SV_P('Mesa Auxiliar Hill Média', 'mesa-auxiliar-hill-media'),
  'sv-espelho-priori': SV_P('Espelho de Chão Priori', 'espelho-de-chao-priori', { madeiras: SV3.slice(0, 2), partes: { ESPELHO: 'espelho' } }),
  'sv-pe-mesa-dubai': SV_P('Pé Mesa Dubai — Somente Base', 'pe-mesa-dubai'),
  // T-279 (26/12/2026): acabamento combinado (madeira + metal numa opção)
  'sv-aparador-city': SV_C('Aparador City', 'aparador-city'),
  'sv-aparador-malbec': SV_C('Aparador Malbec', 'aparador-malbec'),
  'sv-mesa-de-centro-malbec': SV_C('Mesa de Centro Malbec', 'mesa-de-centro-malbec'),
  // MTS-INI Mestre Artesão (T-265, 22/12/2026): peças tiradas dos blocos de linha do perfil da fábrica na 3D Warehouse, cada uma conferida com a foto do anúncio
  // lote 1: linha Évora (toda em alumínio) e cadeiras Doha (fibra sintética)
  'mts-mesa-lateral-evora': MTS_P('Mesa Lateral Évora', 'mesa-lateral-evora'),   // 50 × 50 × 50 cm
  'mts-aparador-evora': MTS_P('Aparador Évora', 'aparador-evora'),   // 130 × 50 × 80 cm
  'mts-mesa-de-centro-evora': MTS_P('Mesa de Centro Évora', 'mesa-de-centro-evora'),   // 85 × 60 × 35 cm
  'mts-banco-evora': MTS_P('Banco Évora', 'banco-evora'),   // 120 × 40 × 44 cm
  'mts-poltrona-evora': MTS_P('Poltrona Évora', 'poltrona-evora'),   // 65 × 60 × 87 cm
  'mts-namoradeira-evora': MTS_P('Banco Namoradeira Évora', 'namoradeira-evora'),   // 130 × 60 × 87 cm
  'mts-espreguicadeira-evora-ripada': MTS_P('Espreguiçadeira Évora Ripada', 'espreguicadeira-evora-ripada'),
  'mts-espreguicadeira-evora-estofada': MTS_P('Espreguiçadeira Évora Estofada', 'espreguicadeira-evora-estofada'),
  'mts-cadeira-doha-com-braco': MTS_P('Cadeira Doha Com Braço', 'cadeira-doha-com-braco', MTS_FIB),
  'mts-cadeira-doha-sem-braco': MTS_P('Cadeira Doha Sem Braço', 'cadeira-doha-sem-braco', MTS_FIB),   // 47 × 59 × 80 cm
  // lote 2: linha Agave (mesas em alumínio; módulos em tecido e alumínio) e módulos Zuri
  'mts-mesa-de-centro-agave-g': MTS_P('Mesa de Centro Agave G', 'mesa-de-centro-agave-g'),
  'mts-mesa-de-centro-agave-m': MTS_P('Mesa de Centro Agave M', 'mesa-de-centro-agave-m'),
  'mts-mesa-de-centro-agave-p': MTS_P('Mesa de Centro Agave P', 'mesa-de-centro-agave-p'),
  'mts-modulo-pufe-agave': MTS_P('Módulo Pufe Agave', 'modulo-pufe-agave'),   // 90 × 90 × 42 cm
  'mts-sofa-modular-agave-sem-braco': MTS_P('Sofá Modular Agave Sem Braço', 'sofa-modular-agave-sem-braco'),   // 180 × 90 × 65 cm
  'mts-modulo-poltrona-agave': MTS_P('Módulo Poltrona Agave', 'modulo-poltrona-agave'),   // 90 × 90 × 65 cm
  'mts-modulo-pufe-canto-agave': MTS_P('Módulo Pufe Canto Agave', 'modulo-pufe-canto-agave'),
  'mts-modulo-poltrona-zuri': MTS_P('Módulo Poltrona Zuri', 'modulo-poltrona-zuri'),   // 110 × 110 × 72 cm
  'mts-modulo-sofa-2-lugares-zuri': MTS_P('Módulo Sofá 2 Lugares Zuri', 'modulo-sofa-2-lugares-zuri'),
  // lote 3: linha Bangkok (ponteiras de madeira fixas; namoradeira e poltrona: a fibra do encosto não vem no bloco e fica na página)
  'mts-namoradeira-bangkok': MTS_P('Namoradeira Bangkok', 'namoradeira-bangkok'),   // 144 × 78 × 69 cm
  'mts-poltrona-bangkok': MTS_P('Poltrona Bangkok', 'poltrona-bangkok'),   // 71 × 78 × 69 cm
  'mts-cachepot-bangkok': MTS_P('Cachepot Bangkok', 'cachepot-bangkok', MTS_FIB),   // 45 × 45 × 55 cm
  'mts-mesa-de-centro-bangkok-p': MTS_P('Mesa de Centro Bangkok P', 'mesa-de-centro-bangkok-p', MTS_FIB),
  'mts-mesa-de-centro-bangkok-m': MTS_P('Mesa de Centro Bangkok M', 'mesa-de-centro-bangkok-m', MTS_FIB),
  'mts-mesa-de-centro-bangkok-g': MTS_P('Mesa de Centro Bangkok G', 'mesa-de-centro-bangkok-g', MTS_FIB),
  // lote 4: linha Suri em corda náutica (o painel de corda do bloco vira cordas verticais), Balanço Protéa e Cadeira Emília
  'mts-poltrona-suri-corda': MTS_P('Poltrona Suri Corda Náutica', 'poltrona-suri-corda'),   // 94 × 78 × 84 cm
  'mts-namoradeira-suri-corda': MTS_P('Namoradeira Suri Corda Náutica', 'namoradeira-suri-corda'),   // 154 × 78 × 84 cm
  'mts-cadeira-suri-corda': MTS_P('Cadeira Suri', 'cadeira-suri-corda'),   // 55 × 61 × 80 cm
  'mts-balanco-protea': MTS_P('Balanço Protéa', 'balanco-protea'),   // cesto 112 × 119 cm, sem a base
  'mts-base-balanco-protea': MTS_P('Base Balanço Protéa', 'base-balanco-protea'),   // 209 cm de altura
  'mts-cadeira-emilia': MTS_P('Cadeira Emília', 'cadeira-emilia', MTS_FIB),   // 51 × 54 × 78 cm
  // lote 5: linha Boston (medidas da tabela da fábrica, 2º sem. 2026)
  'mts-modulo-boston-sem-braco': MTS_P('Módulo Boston Sem Braço', 'modulo-boston-sem-braco'),   // 150 × 80 × 70 cm
  'mts-modulo-boston-chaise': MTS_P('Módulo Boston Chaise', 'modulo-boston-chaise'),   // 150 × 80 × 44 cm
  'mts-modulo-boston-pufe': MTS_P('Módulo Boston Pufe', 'modulo-boston-pufe'),   // 150 × 80 × 44 cm (o chaise sem o rolo)
  'mts-modulo-boston-mesa-centro': MTS_P('Módulo Boston Mesa Centro', 'modulo-boston-mesa-centro'),   // 150 × 80 × 30 cm
  'mts-mesa-de-centro-boston-g': MTS_P('Mesa de Centro Boston G', 'mesa-de-centro-boston-g'),   // Ø 70 × 55 cm
  'mts-mesa-de-centro-boston-m': MTS_P('Mesa de Centro Boston M', 'mesa-de-centro-boston-m'),   // Ø 60 × 45 cm
  'mts-mesa-de-centro-boston-p': MTS_P('Mesa de Centro Boston P', 'mesa-de-centro-boston-p'),   // Ø 44 × 37 cm
  'mts-mesa-boston-redonda-6-lugares-aluminio': MTS_P('Mesa Boston Redonda 6 Lugares Alumínio', 'mesa-boston-redonda-6-lugares-aluminio'),   // Ø 130 × 75 cm
  'mts-mesa-boston-retangular-6-lugares-aluminio': MTS_P('Mesa Boston Retangular 6 Lugares Alumínio', 'mesa-boston-retangular-6-lugares-aluminio'),   // 180 × 90 × 75 cm
  // tampo de madeira (cumaru fixo): mesma peça do bloco de alumínio ripado, com o tampo (retangular) ou as ripas (redonda) em madeira
  'mts-mesa-boston-redonda-6-lugares-madeira': MTS_P('Mesa Boston Tampo Ripado 6 Lugares', 'mesa-boston-redonda-6-lugares-madeira'),   // Ø 130 × 75 cm
  'mts-mesa-boston-retangular-6-lugares-madeira': MTS_P('Mesa Boston Retangular 6 Lugares Madeira', 'mesa-boston-retangular-6-lugares-madeira'),   // 180 × 90 × 75 cm
  // lote 6: linha Diva. O bloco não traz pés nem aro de alumínio: o 3D grava tecido e fibra; o alumínio fica na página. Trama aberta aproximada
  'mts-sofa-chaise-diva-100': MTS_P('Sofá Chaise Diva 100', 'sofa-chaise-diva-100', MTS_FIB),   // Ø 100 × 75 cm
  'mts-chaise-diva-120': MTS_P('Chaise Diva 120', 'chaise-diva-120', MTS_FIB),   // Ø 120 × 73 cm
  'mts-sofa-chaise-diva-160': MTS_P('Sofá Chaise Diva 160', 'sofa-chaise-diva-160', MTS_FIB),   // Ø 160 × 81 cm
  // lote 7: Poltrona Piatã (GLB de 1 milhão de triângulos, sem materiais: almofada separada pela caixa, o resto é corda; alumínio fica na página)
  'mts-poltrona-piata': MTS_P('Poltrona Piatã', 'poltrona-piata'),   // 93 × 78 × 101 cm
  // lote 8 (3ª rodada): blocos .skp da biblioteca da fábrica. Linha Maré: pernas e tampo em cumaru fixo; mesas de jantar por escala do bloco (110, 130 e 150)
  'mts-mesa-de-centro-mare-g': MTS_P('Mesa de Centro Maré G', 'mesa-de-centro-mare-g'),   // Ø 86 × 30 cm
  'mts-mesa-de-centro-mare-m': MTS_P('Mesa de Centro Maré M', 'mesa-de-centro-mare-m'),   // Ø 67 × 35 cm
  'mts-mesa-de-centro-mare-p': MTS_P('Mesa de Centro Maré P', 'mesa-de-centro-mare-p'),   // Ø 48 × 40 cm
  'mts-mesa-mare-redonda-110': MTS_P('Mesa Maré Redonda 110', 'mesa-mare-redonda-110'),   // Ø 110 × 75 cm
  'mts-mesa-mare-redonda-130': MTS_P('Mesa Maré Redonda', 'mesa-mare-redonda-130'),   // Ø 130 × 75 cm
  'mts-mesa-mare-redonda-150': MTS_P('Mesa Maré Redonda 150', 'mesa-mare-redonda-150'),   // Ø 150 × 75 cm
  'mts-mesa-mare-retangular': MTS_P('Mesa Maré Retangular', 'mesa-mare-retangular'),   // 211 × 94 × 75 cm
  'mts-carro-bar-mare': MTS_P('Carro Bar Maré', 'carro-bar-mare'),   // 49 × 49 × 74 cm
  // Linha Fava, mesas de apoio: pedra sabão e granito em cor fixa
  'mts-mesa-de-apoio-fava-tampo-aluminio': MTS_P('Mesa de Apoio Fava Tampo Alumínio', 'mesa-de-apoio-fava-tampo-aluminio'),   // Ø 35 × 59 cm
  'mts-mesa-de-apoio-fava-base-granito': MTS_P('Mesa de Apoio Fava Base Granito Escovado', 'mesa-de-apoio-fava-base-granito', { partes: { CUPULA: 'cupula' }, corCupula: '#C9C6BE' }),   // Ø 37 × 83 cm
  'mts-mesa-de-apoio-fava-tampo-pedra-sabao': MTS_P('Mesa de Apoio Fava Tampo Pedra Sabão', 'mesa-de-apoio-fava-tampo-pedra-sabao', { partes: { CUPULA: 'cupula' }, corCupula: '#8F9A9E' }),   // Ø 28 × 60 cm
  // Linha Bossa, mesas de jantar (por escala do bloco)
  'mts-mesa-redonda-bossa-130': MTS_P('Mesa Redonda Bossa 130', 'mesa-redonda-bossa-130'),   // Ø 130 × 75 cm
  'mts-mesa-redonda-bossa-150': MTS_P('Mesa Redonda Bossa 150', 'mesa-redonda-bossa-150'),   // Ø 150 × 75 cm
  'mts-mesa-retangular-bossa-240': MTS_P('Mesa Retangular Bossa 240', 'mesa-retangular-bossa-240'),   // 240 × 120 × 75 cm
  'mts-mesa-retangular-bossa-280': MTS_P('Mesa Retangular Bossa 280', 'mesa-retangular-bossa-280'),   // 280 × 120 × 75 cm
  // Linha Lira: carrinho bar (tampo em cumaru ou em porcelanato de cor fixa) e banqueta
  'mts-carrinho-bar-lira-porcelanato': MTS_P('Carrinho Bar Lira Tampo Porcelanato', 'carrinho-bar-lira-porcelanato', { partes: { CUPULA: 'cupula' }, corCupula: '#55575A' }),   // 41 × 80 × 88 cm; porcelanato escuro em cor fixa
  'mts-banqueta-lira-com-braco': MTS_P('Banqueta Lira Com Braço', 'banqueta-lira-com-braco'),   // 50 × 55 × 110 cm
  // Linha Palermo, mesa retangular (bloco de 180 × 80 levado a 100 de profundidade e a 180, 220 e 260 por escala)
  'mts-mesa-palermo-6-lugares': MTS_P('Mesa Palermo 6 Lugares', 'mesa-palermo-6-lugares'),   // 180 × 100 × 75 cm
  'mts-mesa-palermo-8-lugares': MTS_P('Mesa Palermo 8 Lugares', 'mesa-palermo-8-lugares'),   // 260 × 100 × 75 cm
  'mts-mesa-palermo-180-madeira': MTS_P('Mesa Palermo Tampo Cumaru', 'mesa-palermo-180-madeira'),
  'mts-mesa-palermo-220-madeira': MTS_P('Mesa Palermo Retangular 220 Tampo Madeira', 'mesa-palermo-220-madeira'),
  'mts-mesa-palermo-260-madeira': MTS_P('Mesa Palermo Retangular 260 Tampo Madeira', 'mesa-palermo-260-madeira'),
  // Linha Azaléa, mesas de jantar (bloco da redonda de 110 e da quadrada de 150; as outras medidas por escala), tampo em cumaru fixo ou em alumínio
  'mts-mesa-azalea-redonda-110-madeira': MTS_P('Mesa Azaléa Redonda 4 Lugares Madeira', 'mesa-azalea-redonda-110-madeira'),   // Ø 110 × 75 cm
  'mts-mesa-azalea-redonda-110-aluminio': MTS_P('Mesa Azaléa Redonda 4 Lugares Alumínio', 'mesa-azalea-redonda-110-aluminio'),
  'mts-mesa-azalea-redonda-130-madeira': MTS_P('Mesa Azaléa Redonda 6 Lugares Madeira', 'mesa-azalea-redonda-130-madeira'),   // Ø 130 × 75 cm
  'mts-mesa-azalea-redonda-130-aluminio': MTS_P('Mesa Azaléa Redonda 6 Lugares Alumínio', 'mesa-azalea-redonda-130-aluminio'),
  'mts-mesa-azalea-redonda-150-madeira': MTS_P('Mesa Azaléa Redonda 8 Lugares Madeira', 'mesa-azalea-redonda-150-madeira'),   // Ø 150 × 75 cm
  'mts-mesa-azalea-redonda-150-aluminio': MTS_P('Mesa Azaléa Redonda 8 Lugares Alumínio', 'mesa-azalea-redonda-150-aluminio'),
  'mts-mesa-azalea-quadrada-120-madeira': MTS_P('Mesa Azaléa Quadrada 4 Lugares Madeira', 'mesa-azalea-quadrada-120-madeira'),   // 120 × 120 × 75 cm
  'mts-mesa-azalea-quadrada-120-aluminio': MTS_P('Mesa Azaléa Quadrada 4 Lugares Alumínio', 'mesa-azalea-quadrada-120-aluminio'),
  'mts-mesa-azalea-quadrada-150-madeira': MTS_P('Mesa Azaléa Quadrada 8 Lugares Madeira', 'mesa-azalea-quadrada-150-madeira'),   // 150 × 150 × 75 cm
  'mts-mesa-azalea-quadrada-150-aluminio': MTS_P('Mesa Azaléa Quadrada 8 Lugares Alumínio', 'mesa-azalea-quadrada-150-aluminio'),
  'mts-espreguicadeira-azalea-fibra': MTS_P('Espreguiçadeira Azaléa Fibra Sintética', 'espreguicadeira-azalea', MTS_FIB),   // 195 × 74 × 76 cm (encosto levantado)
  'mts-cadeira-lira': MTS_P('Cadeira Lira', 'cadeira-lira'),   // 49 × 51 × 79 cm
  'mts-luminaria-fava': MTS_P('Luminária Fava', 'luminaria-fava'),   // Ø 40 × 140 cm
  'mts-modulo-puff-bossa': MTS_P('Módulo Puff Bossa', 'modulo-puff-bossa'),   // 90 × 98 × 42 cm
  // lote 9 (3ª rodada): Poltrona Maré Baixa e Mesa Lateral Bossa
  'mts-poltrona-mare-baixa': MTS_P('Poltrona Maré Baixa', 'poltrona-mare-baixa'),   // 64 × 79 × 77 cm
  'mts-mesa-lateral-bossa': MTS_P('Mesa Lateral Bossa', 'mesa-lateral-bossa', MTS_FIB),   // 80 × 65 × 38 cm
  // Pilotis: mesas de centro (um bloco por formato, alta e baixa por escala; tampo em alumínio = mesmo bloco) e módulos puff G e M
  'mts-mesa-de-centro-pilotis-quadrada-madeira-alta': MTS_P('Mesa de Centro Pilotis Quadrada Madeira Alta', 'mesa-de-centro-pilotis-quadrada-madeira-alta'),   // 90 × 90 × 35 cm
  'mts-mesa-de-centro-pilotis-quadrada-madeira-baixa': MTS_P('Mesa de Centro Pilotis Quadrada Madeira Baixa', 'mesa-de-centro-pilotis-quadrada-madeira-baixa'),   // 90 × 90 × 25 cm
  'mts-mesa-de-centro-pilotis-quadrada-aluminio-alta': MTS_P('Mesa de Centro Pilotis Quadrada Alumínio Alta', 'mesa-de-centro-pilotis-quadrada-aluminio-alta'),   // 90 × 90 × 35 cm
  'mts-mesa-de-centro-pilotis-quadrada-aluminio-baixa': MTS_P('Mesa de Centro Pilotis Quadrada Alumínio Baixa', 'mesa-de-centro-pilotis-quadrada-aluminio-baixa'),   // 90 × 90 × 25 cm
  'mts-mesa-de-centro-pilotis-retangular-madeira-alta': MTS_P('Mesa de Centro Pilotis Retangular Madeira Alta', 'mesa-de-centro-pilotis-retangular-madeira-alta'),   // 120 × 60 × 35 cm
  'mts-mesa-de-centro-pilotis-retangular-madeira-baixa': MTS_P('Mesa de Centro Pilotis Retangular Madeira Baixa', 'mesa-de-centro-pilotis-retangular-madeira-baixa'),   // 120 × 60 × 25 cm
  'mts-mesa-de-centro-pilotis-retangular-aluminio-alta': MTS_P('Mesa de Centro Pilotis Retangular Alumínio Alta', 'mesa-de-centro-pilotis-retangular-aluminio-alta'),   // 120 × 60 × 35 cm
  'mts-mesa-de-centro-pilotis-retangular-aluminio-baixa': MTS_P('Mesa de Centro Pilotis Retangular Alumínio Baixa', 'mesa-de-centro-pilotis-retangular-aluminio-baixa'),   // 120 × 60 × 25 cm
  'mts-mesa-de-centro-pilotis-redonda-madeira-alta': MTS_P('Mesa de Centro Pilotis Redonda Madeira Alta', 'mesa-de-centro-pilotis-redonda-madeira-alta'),   // Ø 90 × 35 cm
  'mts-mesa-de-centro-pilotis-redonda-madeira-baixa': MTS_P('Mesa de Centro Pilotis Redonda Madeira Baixa', 'mesa-de-centro-pilotis-redonda-madeira-baixa'),   // Ø 90 × 25 cm
  'mts-mesa-de-centro-pilotis-redonda-aluminio-alta': MTS_P('Mesa de Centro Pilotis Redonda Alumínio Alta', 'mesa-de-centro-pilotis-redonda-aluminio-alta'),   // Ø 90 × 35 cm
  'mts-mesa-de-centro-pilotis-redonda-aluminio-baixa': MTS_P('Mesa de Centro Pilotis Redonda Alumínio Baixa', 'mesa-de-centro-pilotis-redonda-aluminio-baixa'),   // Ø 90 × 25 cm
  'mts-modulo-puff-pilotis-g': MTS_P('Módulo Puff Pilotis G', 'modulo-puff-pilotis-g'),   // 121 × 61 × 45 cm
  'mts-modulo-puff-pilotis-m': MTS_P('Módulo Puff Pilotis M', 'modulo-puff-pilotis-m'),   // 91 × 61 × 45 cm
  // lote 10 (4ª rodada): Mesa Lira tampo de alumínio, mesas laterais Lira de corda e oval, mesas de centro Bossa
  'mts-mesa-lira-4-lugares-aluminio': MTS_P('Mesa Lira 4 Lugares Tampo Alumínio', 'mesa-lira-4-lugares-aluminio'),   // Ø 110 × 75 cm
  'mts-mesa-lira-6-lugares-aluminio': MTS_P('Mesa Lira 6 Lugares Alumínio', 'mesa-lira-6-lugares-aluminio'),   // Ø 130 × 75 cm
  'mts-mesa-lira-8-lugares-aluminio': MTS_P('Mesa Lira 8 Lugares Tampo Alumínio', 'mesa-lira-8-lugares-aluminio'),   // Ø 160 × 75 cm
  'mts-mesa-lateral-lira-p': MTS_P('Mesa Lateral Lira P', 'mesa-lateral-lira-p'),   // Ø 33 × 86 cm
  'mts-mesa-lateral-lira-m': MTS_P('Mesa Lateral Lira M', 'mesa-lateral-lira-m'),   // Ø 39 × 58 cm
  'mts-mesa-lateral-lira-oval': MTS_P('Mesa Lateral Lira Oval', 'mesa-lateral-lira-oval'),   // 49 × 34 × 52 cm
  'mts-mesa-de-centro-bossa-p': MTS_P('Mesa de Centro Bossa P', 'mesa-de-centro-bossa-p', MTS_FIB),   // 90 × 96 × 20 cm
  'mts-mesa-de-centro-bossa-m': MTS_P('Mesa de Centro Bossa M', 'mesa-de-centro-bossa-m', MTS_FIB),   // 90 × 96 × 27 cm
  // lote 11 (5ª rodada): Brava, Dália, Leme, Doha, Manhatan e Jumbo (blocos .skp da biblioteca da fábrica)
  'mts-mesa-brava-retangular-180': MTS_P('Mesa Brava Retangular 180cm', 'mesa-brava-retangular-180'),   // 180 × 110 × 75 cm
  'mts-mesa-brava-retangular-200': MTS_P('Mesa Brava Retangular 200cm', 'mesa-brava-retangular-200'),   // 200 × 110 × 75 cm
  'mts-banqueta-brava': MTS_P('Banqueta Brava', 'banqueta-brava'),   // 46 × 51 × 106 cm
  'mts-mesa-de-apoio-dalia': MTS_P('Mesa de Apoio Dália', 'mesa-de-apoio-dalia'),   // 30 × 40 × 58 cm
  'mts-mesa-dalia-6-lugares': MTS_P('Mesa Dália 6 Lugares', 'mesa-dalia-6-lugares'),   // Ø 130 × 75 cm
  'mts-mesa-dalia-8-lugares': MTS_P('Mesa Dália 8 Lugares', 'mesa-dalia-8-lugares'),   // Ø 150 × 75 cm
  'mts-mesa-leme-4-lugares': MTS_P('Mesa Leme 4 Lugares', 'mesa-leme-4-lugares'),   // Ø 110 × 75 cm
  'mts-mesa-leme-6-lugares': MTS_P('Mesa Leme 6 Lugares', 'mesa-leme-6-lugares'),   // Ø 130 × 75 cm
  'mts-mesa-leme-8-lugares': MTS_P('Mesa Leme 8 Lugares', 'mesa-leme-8-lugares'),   // Ø 150 × 75 cm
  'mts-mesa-leme-10-lugares': MTS_P('Mesa Leme 10 Lugares', 'mesa-leme-10-lugares'),   // Ø 180 × 75 cm
  'mts-mesa-de-jantar-doha': MTS_P('Mesa de Jantar Doha', 'mesa-de-jantar-doha'),   // Ø 110 × 75 cm
  'mts-base-de-mesa-doha-aluminio-80': MTS_P('Base de Mesa Doha Alumínio 80', 'base-de-mesa-doha-aluminio-80'),   // Ø 80 × 75 cm
  'mts-base-de-mesa-doha-aluminio-100': MTS_P('Base de Mesa Doha Alumínio 100', 'base-de-mesa-doha-aluminio-100'),   // Ø 100 × 75 cm
  'mts-base-de-mesa-doha-aluminio-130': MTS_P('Base de Mesa Doha Alumínio 130', 'base-de-mesa-doha-aluminio-130'),   // Ø 130 × 75 cm
  'mts-banqueta-doha': MTS_P('Banqueta Doha', 'banqueta-doha', MTS_FIB),   // 43 × 59 × 107 cm
  'mts-banqueta-doha-cordao': MTS_P('Banqueta Doha Cordão Torcido', 'banqueta-doha', MTS_CDO),
  'mts-modulo-manhatan-canto': MTS_P('Módulo Manhatan Canto', 'modulo-manhatan-canto'),   // 90 × 90 × 78 cm
  'mts-modulo-manhatan-intermediario': MTS_P('Módulo Manhatan Intermediário', 'modulo-manhatan-intermediario'),   // 90 × 90 × 78 cm
  'mts-poltrona-manhatan': MTS_P('Poltrona Manhatan', 'poltrona-manhatan'),   // 90 × 90 × 78 cm
  'mts-cadeira-jumbo': MTS_P('Cadeira Jumbo', 'cadeira-jumbo'),   // 58 × 68 × 81 cm
  'mts-banqueta-jumbo': MTS_P('Banqueta Jumbo', 'banqueta-jumbo'),   // 54 × 62 × 100 cm
  'mts-mesa-dalia-4-lugares': MTS_P('Mesa Dália 4 Lugares', 'mesa-dalia-4-lugares'),   // Ø 110 × 75 cm
  'mts-mesa-brava-6-lugares': MTS_P('Mesa Brava 6 Lugares', 'mesa-brava-6-lugares'),   // Ø 130 × 75 cm
  'mts-modulo-manhatan-mesa-de-centro': MTS_P('Módulo Manhatan Mesa de Centro', 'modulo-manhatan-mesa-de-centro'),   // 90 × 90 × 28 cm
  'mts-modulo-manhatan-sem-braco': MTS_P('Módulo Manhatan Sem Braço', 'modulo-manhatan-sem-braco'),   // 180 × 90 × 78 cm
  'mts-sofa-manhatan-2-lugares': MTS_P('Sofá Manhatan 2 Lugares', 'sofa-manhatan-2-lugares'),   // 220 × 90 × 78 cm
  'mts-espreguicadeira-doha': MTS_P('Espreguiçadeira Doha', 'espreguicadeira-doha', MTS_CDO),   // 80 × 215 × 86 cm
  'mts-espreguicadeira-doha-cordao-liso': MTS_P('Espreguiçadeira Doha Cordão Liso', 'espreguicadeira-doha', MTS_FIB),
  'mts-chaise-jumbo': MTS_P('Chaise Jumbo', 'chaise-jumbo'),   // 90 × 182 × 76 cm
  'mts-poltrona-jumbo': MTS_P('Poltrona Jumbo', 'poltrona-jumbo'),   // 90 × 89 × 76 cm
  'mts-cadeira-leme': MTS_P('Cadeira Leme', 'cadeira-leme', MTS_FIB),   // 60 × 63 × 85 cm
  // lote 12 (5ª rodada): Wana, Ária, Emília, Raízes, Voga, Tab e Soho (blocos .skp da biblioteca da fábrica)
  'mts-cadeira-wana': MTS_P('Cadeira Wana', 'cadeira-wana'),   // 64 × 58 × 73 cm; corda em cor fixa
  'mts-mesa-de-centro-wana-g': MTS_P('Mesa de Centro Wana G', 'mesa-de-centro-wana-g'),   // Ø 80 × 25 cm
  'mts-modulo-puff-aria': MTS_P('Módulo Puff Ária', 'modulo-puff-aria'),   // 90 × 90 × 42 cm
  'mts-poltrona-emilia': MTS_P('Poltrona Emília', 'poltrona-emilia', MTS_FIB),   // 75 × 71 × 75 cm
  'mts-banqueta-raizes-corda': MTS_P('Banqueta Raízes em Corda Náutica', 'banqueta-raizes-corda'),   // 56 × 51 × 90 cm; corda em cor fixa
  'mts-banqueta-raizes-tecido': MTS_P('Banqueta Raízes em Tecido', 'banqueta-raizes-tecido'),
  'mts-banqueta-raizes-tela': MTS_P('Banqueta Raízes em Tela', 'banqueta-raizes-tela', { partes: { CUPULA: 'cupula' }, corCupula: '#6E7378' }),   // tela em cor fixa
  'mts-cadeira-raizes-tecido': MTS_P('Cadeira Raízes em Tecido', 'cadeira-raizes-tecido'),   // 48 × 52 × 80 cm
  'mts-cadeira-voga': MTS_P('Cadeira Voga', 'cadeira-voga', { partes: { CUPULA: 'cupula' }, corCupula: '#5B3B32' }),   // 56 × 65 × 81 cm; fitas do encosto em cor fixa
  'mts-mesa-de-centro-voga': MTS_P('Mesa de Centro Voga', 'mesa-de-centro-voga'),   // 129 × 36 × 35 cm
  'mts-espreguicadeira-voga': MTS_P('Espreguiçadeira Voga', 'espreguicadeira-voga', { partes: { CUPULA: 'cupula' }, corCupula: '#5B3B32' }),   // 80 × 191 cm; fitas em cor fixa
  'mts-mesa-de-centro-tab-quadrada': MTS_P('Mesa de Centro Tab Quadrada', 'mesa-de-centro-tab-quadrada'),   // 53 × 53 × 35 cm
  'mts-mesa-de-centro-tab-retangular': MTS_P('Mesa de Centro Retangular Tab', 'mesa-de-centro-tab-retangular'),   // 103 × 53 × 25 cm
  'mts-mesa-de-centro-soho': MTS_P('Mesa de Centro Soho', 'mesa-de-centro-soho'),   // 90 × 90 × 28 cm
  'mts-modulo-puff-soho': MTS_P('Módulo Pufe Soho', 'modulo-puff-soho'),   // 90 × 90 × 42 cm
  'mts-modulo-puff-soho-com-madeira': MTS_P('Módulo Puff Soho Com Madeira', 'modulo-puff-soho-com-madeira'),
  'mts-poltrona-modular-soho': MTS_P('Poltrona Modular Soho', 'poltrona-modular-soho'),   // 90 × 90 × 78 cm
  'mts-sofa-modular-2-lugares-soho': MTS_P('Sofá Modular 2 Lugares Soho', 'sofa-modular-2-lugares-soho'),   // 180 × 90 × 78 cm
  'mts-sofa-soho-2-lugares': MTS_P('Sofá Soho 2 Lugares', 'sofa-soho-2-lugares'),   // 220 × 90 × 78 cm
  'mts-poltrona-wana': MTS_P('Poltrona Wana', 'poltrona-wana'),   // 86 × 81 cm; corda em cor fixa
  'mts-sofa-wana-2-lugares': MTS_P('Sofá Wana 2 Lugares', 'sofa-wana-2-lugares'),   // 153 × 81 cm
  'mts-sofa-wana-3-lugares': MTS_P('Sofá Wana 3 Lugares', 'sofa-wana-3-lugares'),   // 230 × 81 cm
  'mts-poltrona-aria': MTS_P('Poltrona Ária', 'poltrona-aria'),   // 100 × 97 × 85 cm
  'mts-sofa-2-lugares-aria': MTS_P('Sofá 2 Lugares Ária', 'sofa-2-lugares-aria'),   // 195 × 97 × 85 cm
  'mts-sofa-2-lugares-aria-sem-braco': MTS_P('Sofá 2 Lugares Ária Sem Braço', 'sofa-2-lugares-aria-sem-braco'),   // 180 × 97 × 85 cm
  'mts-cadeira-raizes-tela': MTS_P('Cadeira Raízes em Tela', 'cadeira-raizes-tela', { partes: { CUPULA: 'cupula' }, corCupula: '#6E7378' }),   // tela em cor fixa
  'mts-sofa-modular-sem-braco-tab': MTS_P('Sofá Modular Sem Braço Tab', 'sofa-modular-sem-braco-tab'),   // 172 × 100 cm
  // lote 13 (6ª rodada): Poltrona e Sofá Voga, Luminária Solstício Zen 140 (convertidos depois do fechamento do lote 12)
  'mts-poltrona-voga': MTS_P('Poltrona Voga', 'poltrona-voga', { partes: { CUPULA: 'cupula' }, corCupula: '#5B3B32' }),   // 86 × 93 × 72 cm; fitas em cor fixa
  'mts-sofa-voga-2-lugares': MTS_P('Sofá Voga 2 Lugares', 'sofa-voga-2-lugares', { partes: { CUPULA: 'cupula' }, corCupula: '#5B3B32' }),   // 168 × 93 × 72 cm; fitas em cor fixa
  'mts-luminaria-solsticio-zen-140': MTS_P('Luminária Solstício Zen 140', 'luminaria-solsticio-zen-140', MTS_FIB),   // Ø 65 × 140 cm; toda em fibra
  // lote 14 (6ª rodada): Pipe, Aura, Sand, Xaxado, Piño, Sunna, Flecheira, Amara e Salsa (blocos .skp da biblioteca da fábrica)
  'mts-mesa-pipe-4-lugares': MTS_P('Mesa Pipe 4 Lugares', 'mesa-pipe-4-lugares'),   // Ø 110 × 75 cm
  'mts-mesa-pipe-6-lugares': MTS_P('Mesa Pipe 6 Lugares', 'mesa-pipe-6-lugares'),   // Ø 130 × 75 cm
  'mts-mesa-pipe-8-lugares': MTS_P('Mesa Pipe 8 Lugares', 'mesa-pipe-8-lugares'),   // Ø 150 × 75 cm
  'mts-mesa-aura-240': MTS_P('Mesa Aura 240', 'mesa-aura-240'),   // 240 × 110 × 75 cm; tampo em cumaru
  'mts-mesa-aura-280': MTS_P('Mesa Aura 280', 'mesa-aura-280'),
  'mts-mesa-aura-300': MTS_P('Mesa Aura 300', 'mesa-aura-300'),
  'mts-mesa-sand-4-lugares': MTS_P('Mesa Sand 4 Lugares', 'mesa-sand-4-lugares'),   // Ø 110 × 75 cm
  'mts-mesa-sand-6-lugares': MTS_P('Mesa Sand 6 Lugares', 'mesa-sand-6-lugares'),   // Ø 130 × 75 cm
  'mts-mesa-xaxado-6-lugares': MTS_P('Mesa Xaxado 6 Lugares', 'mesa-xaxado-6-lugares'),   // 200 × 110 × 75 cm
  'mts-mesa-xaxado-8-lugares': MTS_P('Mesa Xaxado 8 Lugares', 'mesa-xaxado-8-lugares'),   // 240 × 110 × 75 cm
  'mts-mesa-xaxado-10-lugares': MTS_P('Mesa Xaxado 10 Lugares', 'mesa-xaxado-10-lugares'),   // 280 × 110 × 75 cm
  'mts-carrinho-bar-pino': MTS_P('Carrinho Bar Piño', 'carrinho-bar-pino'),   // 80 × 37 × 80 cm
  'mts-mesa-de-centro-pino': MTS_P('Mesa de Centro Piño', 'mesa-de-centro-pino'),   // 110 × 65 × 27 cm
  'mts-cadeira-sunna-com-braco': MTS_P('Cadeira Sunna Com Braço', 'cadeira-sunna-com-braco', { partes: { CUPULA: 'cupula' }, corCupula: '#D9D2C8' }),
  'mts-espreguicadeira-sunna-com-madeira': MTS_P('Espreguiçadeira Sunna Com Madeira', 'espreguicadeira-sunna-com-madeira', { partes: { CUPULA: 'cupula' }, corCupula: '#D9D2C8' }),   // 79 × 200 cm; tela em cor fixa
  'mts-espreguicadeira-sunna-sem-madeira': MTS_P('Espreguiçadeira Sunna Sem Madeira', 'espreguicadeira-sunna-sem-madeira', { partes: { CUPULA: 'cupula' }, corCupula: '#D9D2C8' }),
  'mts-cadeira-sand': MTS_P('Cadeira Sand', 'cadeira-sand', { partes: { CUPULA: 'cupula' }, corCupula: '#3A3D42' }),   // 49 × 59 × 82 cm; tela em cor fixa
  'mts-espreguicadeira-sand': MTS_P('Espreguiçadeira Sand', 'espreguicadeira-sand', { partes: { CUPULA: 'cupula' }, corCupula: '#3A3D42' }),   // 71 × 190 cm; tela em cor fixa
  'mts-cadeira-flecheiras-com-futon': MTS_P('Cadeira Flecheiras Com Futon', 'cadeira-flecheiras-com-futon', MTS_FIB),   // 50 × 56 × 79 cm
  'mts-banqueta-flecheiras-com-futon': MTS_P('Banqueta Flecheiras Com Futon', 'banqueta-flecheiras-com-futon', MTS_FIB),   // 50 × 50 × 106 cm
  'mts-banqueta-flecheira': MTS_P('Banqueta Flecheira', 'banqueta-flecheira', MTS_FIB),
  'mts-modulo-puff-2l-amara': MTS_P('Módulo Puff 2L Amara', 'modulo-puff-2l-amara'),   // 213 × 110 × 45 cm
  'mts-poltrona-salsa': MTS_P('Poltrona Salsa', 'poltrona-salsa'),
  'mts-sofa-salsa-2-lugares': MTS_P('Sofá Salsa 2 Lugares', 'sofa-salsa-2-lugares'),
  'mts-chaise-salsa': MTS_P('Sofá Chaise Salsa', 'chaise-salsa'),
  'mts-modulo-puff-amara': MTS_P('Módulo Puff Amara', 'modulo-puff-amara'),   // 110 × 110 × 45 cm
  'mts-modulo-puff-curvo-amara': MTS_P('Módulo Puff Curvo Amara', 'modulo-puff-curvo-amara'),
  'mts-modulo-encosto-amara-l': MTS_P('Módulo Encosto Amara L', 'modulo-encosto-amara-l'),
  'mts-modulo-encosto-amara-reto': MTS_P('Módulo Encosto Amara Reto', 'modulo-encosto-amara-reto'),
  'mts-cadeira-pipe': MTS_P('Cadeira Pipe', 'cadeira-pipe'),   // 60 × 56 × 82 cm
  'mts-cadeira-aura': MTS_P('Cadeira Aura', 'cadeira-aura'),   // 62 × 60 × 79 cm
  'mts-poltrona-flecheira': MTS_P('Poltrona Flecheira', 'poltrona-flecheira', MTS_FIB),   // 75 × 65 × 66 cm
  'mts-poltrona-nexo': MTS_P('Poltrona Nexo', 'poltrona-nexo'),   // 90 × 74 × 70 cm
  'mts-sofa-nexo-2-lugares': MTS_P('Sofá Nexo 2 Lugares', 'sofa-nexo-2-lugares'),   // 180 × 74 × 70 cm
  'mts-sofa-nexo-3-lugares': MTS_P('Sofá Nexo 3 Lugares', 'sofa-nexo-3-lugares'),   // 240 × 74 × 70 cm
  // lote 15 (7ª rodada): Wave, Zig, Bangkok, Vaivém, Diamante, Menduim, Trama, Zuri, Balaio, Aruá, Lev, Tulip, Lina, Jack e Pietra (blocos .skp da biblioteca da fábrica)
  'mts-cadeira-wave': MTS_P('Cadeira Wave', 'cadeira-wave', { partes: { CUPULA: 'cupula' }, corCupula: '#2B2C2E' }),   // 57 × 58 × 90 cm; tela em cor fixa
  'mts-espreguicadeira-wave': MTS_P('Espreguiçadeira Wave', 'espreguicadeira-wave', { partes: { CUPULA: 'cupula' }, corCupula: '#2B2C2E' }),   // 70 × 190 cm; tela em cor fixa
  'mts-cadeira-zig': MTS_P('Cadeira Zig', 'cadeira-zig'),   // 55 × 65 × 79 cm
  'mts-puff-bangkok': MTS_P('Puff Bangkok', 'puff-bangkok', MTS_FIB),
  'mts-poltrona-vaivem': MTS_P('Poltrona Vaivêm', 'poltrona-vaivem', MTS_FIB),   // 90 × 80 × 79 cm
  'mts-espreguicadeira-diamante': MTS_P('Espreguiçadeira Diamante', 'espreguicadeira-diamante', MTS_FIB),
  'mts-modulo-menduim-lounge-intermediario': MTS_P('Módulo Menduim Lounge Intermediário', 'modulo-menduim-lounge-intermediario', MTS_FIB),   // 217 × 177 × 80 cm
  'mts-cadeira-trama': MTS_P('Cadeira Trama', 'cadeira-trama', MTS_FIB),   // 60 × 58 × 80 cm
  'mts-modulo-puff-zuri': MTS_P('Módulo Puff Zuri', 'modulo-puff-zuri'),   // 96 × 96 × 45 cm
  'mts-modulo-puff-2-lugares-zuri': MTS_P('Módulo Puff 2 Lugares Zuri', 'modulo-puff-2-lugares-zuri'),   // 185 × 96 × 45 cm
  'mts-cadeira-balaio': MTS_P('Cadeira Balaio', 'cadeira-balaio'),   // 66 × 65 × 69 cm
  'mts-poltrona-balaio': MTS_P('Poltrona Balaio', 'poltrona-balaio'),   // 80 × 65 × 69 cm
  'mts-banqueta-arua': MTS_P('Banqueta Aruá', 'banqueta-arua', { partes: { CUPULA: 'cupula' }, corCupula: '#D8BE95' }),   // palhinha do encosto em cor fixa
  'mts-poltrona-arua': MTS_P('Poltrona Aruá', 'poltrona-arua', { partes: { CUPULA: 'cupula' }, corCupula: '#D8BE95' }),
  'mts-poltrona-lev': MTS_P('Poltrona Lev', 'poltrona-lev'),   // 64 × 80 × 70 cm
  'mts-sofa-chaise-tulip': MTS_P('Sofá Chaise Tulip', 'sofa-chaise-tulip', MTS_FIB),   // 180 × 172 × 75 cm
  'mts-sofa-chaise-tulip-com-cobertura': MTS_P('Sofá Chaise Tulip Com Cobertura', 'sofa-chaise-tulip-com-cobertura', MTS_FIB),   // 180 × 172 × 150 cm
  'mts-banqueta-lina-corda-nautica': MTS_P('Banqueta Lina Corda Náutica', 'banqueta-lina-corda-nautica'),   // 45 × 52 × 105 cm
  'mts-cadeira-jack': MTS_P('Cadeira Jack', 'cadeira-jack', { partes: { CUPULA: 'cupula' }, corCupula: '#B5935A' }),   // 57 × 68 × 108 cm; cabide em latão (cor fixa)
  'mts-poltrona-giratoria-pietra': MTS_P('Poltrona Giratória Pietra', 'poltrona-giratoria-pietra', { partes: { CUPULA: 'cupula' }, corCupula: '#8C8375' }),   // 78 × 78 × 77 cm; encosto de metal em cor fixa
  // lote 16 (7ª rodada): Lótus, Sofá Vaivêm e mesas Boston de 4 e 8 lugares (blocos .skp subidos nesta rodada). Mesas Boston por escala do bloco de 6 lugares
  'mts-cadeira-lotus': MTS_P('Cadeira Lótus', 'cadeira-lotus'),   // 58 × 63 × 78 cm
  'mts-poltrona-lotus': MTS_P('Poltrona Lótus', 'poltrona-lotus'),   // 90 × 80 × 100 cm (bloco)
  'mts-sofa-namoradeira-lotus': MTS_P('Sofá Namoradeira Lótus', 'sofa-namoradeira-lotus'),   // 133 × 80 × 88 cm (bloco)
  'mts-mesa-lotus-redonda-tampo-aluminio': MTS_P('Mesa Lótus Redonda Tampo Alumínio', 'mesa-lotus-redonda-tampo-aluminio'),   // Ø 90 × 75 cm
  'mts-mesa-lotus-redonda-tampo-mdf': MTS_P('Mesa Lótus Redonda Tampo MDF', 'mesa-lotus-redonda-tampo-mdf'),   // Ø 90 × 74 cm; tampo preto fixo
  'mts-mesa-lotus-quadrada-tampo-aluminio': MTS_P('Mesa Lótus Quadrada Tampo Alumínio', 'mesa-lotus-quadrada-tampo-aluminio'),   // 90 × 90 × 75 cm
  'mts-mesa-lotus-quadrada-tampo-mdf': MTS_P('Mesa Lótus Quadrada Tampo MDF', 'mesa-lotus-quadrada-tampo-mdf'),   // 90 × 90 × 74 cm; tampo preto fixo
  'mts-sofa-2-lugares-vaivem': MTS_P('Sofá 2 Lugares Vaivêm', 'sofa-2-lugares-vaivem', MTS_FIB),   // 204 × 84 × 80 cm (bloco)
  'mts-balanco-casu-fibra-sintetica': MTS_P('Balanço Casú Fibra Sintética', 'balanco-casu-fibra-sintetica', MTS_FIB),   // 112 × 107 cm; haste encurtada
  // T-283 (26/12/2026)
  // T-284: blocos .skp da fábrica, convertidos pela Warehouse da loja
  'mts-poltrona-pino': MTS_P('Poltrona Piño', 'poltrona-pino', { ...MTS_FCD, telaAbre: /preta/i }),
  'mts-sofa-pino-2-lugares': MTS_P('Sofá Piño 2 Lugares', 'sofa-pino-2-lugares', { ...MTS_FCD, telaAbre: /preta/i }),
  'mts-sofa-pino-3-lugares': MTS_P('Sofá Piño 3 Lugares', 'sofa-pino-3-lugares', { ...MTS_FCD, telaAbre: /preta/i }),
  'mts-cadeira-huelva-com-braco': MTS_P('Cadeira Huelva Com Braço', 'cadeira-huelva-com-braco', { ...MTS_FCD, telaAbre: /preta/i }),
  'mts-cadeira-huelva-sem-braco': MTS_P('Cadeira Huelva Sem Braço', 'cadeira-huelva-sem-braco', { ...MTS_FCD, telaAbre: /preta/i }),
  'mts-base-de-mesa-huelva': MTS_P('Base de Mesa Huelva', 'base-de-mesa-huelva', { ...MTS_FCD, telaAbre: /preta/i }),
  'mts-cadeira-xaxado': MTS_P('Cadeira Xaxado', 'cadeira-xaxado', MTS_SLM),
  'mts-cadeira-xaxado-com-futon': MTS_P('Cadeira Xaxado Com Futon', 'cadeira-xaxado-com-futon', MTS_SLM),
  'mts-modulo-intermediario-taiba': MTS_P('Módulo Intermediário Taíba', 'modulo-intermediario-taiba', MTS_SLM),
  'mts-modulo-canto-taiba': MTS_P('Módulo Canto Taíba', 'modulo-canto-taiba', MTS_SLM),
  'mts-modulo-taiba-canto-90': MTS_P('Módulo Taíba Canto 90°', 'modulo-taiba-canto-90', MTS_SLM),
  'mts-cadeira-azalea-com-braco': MTS_P('Cadeira Azaléa Com Braço', 'cadeira-azalea-com-braco', MTS_SLM),
  'mts-cadeira-azalea-sem-braco': MTS_P('Cadeira Azaléa Sem Braço', 'cadeira-azalea-sem-braco', MTS_SLM),
  'mts-espreguicadeira-azalea-corda': MTS_P('Espreguiçadeira Azaléa Corda Náutica', 'espreguicadeira-azalea', MTS_SLM),
  'mts-cadeira-dalia': MTS_P('Cadeira Dália', 'cadeira-dalia', MTS_SLM),
  'mts-poltrona-dalia': MTS_P('Poltrona Dália', 'poltrona-dalia', MTS_SLM),
  'mts-sofa-dalia-2-lugares': MTS_P('Sofá Dália 2 Lugares', 'sofa-dalia-2-lugares', MTS_SLM),
  'mts-sofa-dalia-3-lugares': MTS_P('Sofá Dália 3 Lugares', 'sofa-dalia-3-lugares', MTS_SLM),
  'mts-balanco-casu-slim': MTS_P('Balanço Casú Corda Náutica Slim', 'balanco-casu-fibra-sintetica', MTS_SLM),
  'mts-luminaria-solsticio-vetra': MTS_P('Luminária Solstício Vetra', 'luminaria-solsticio-vetra', { ...MTS_SLM, partes: { CUPULA: 'cupula' }, corCupula: '#D8CCBD' }),
  'mts-cadeira-suri-fibra': MTS_P('Cadeira Suri Fibra Sintética', 'cadeira-suri-corda', MTS_FCD),
  'mts-poltrona-suri-fibra': MTS_P('Poltrona Suri', 'poltrona-suri-corda', MTS_FCD),
  'mts-namoradeira-suri-fibra': MTS_P('Sofá Namoradeira Suri', 'namoradeira-suri-corda', MTS_FCD),
  'mts-mesa-lateral-lira-p-fibra': MTS_P('Mesa Lateral Lira P Fibra Sintética', 'mesa-lateral-lira-p', MTS_FCD),
  'mts-mesa-lateral-lira-m-fibra': MTS_P('Mesa Lateral Lira M Fibra Sintética', 'mesa-lateral-lira-m', MTS_FCD),
  'mts-cadeira-viena': MTS_P('Cadeira Viena', 'cadeira-viena', MTS_FCD),
  'mts-mesa-de-centro-viena': MTS_P('Mesa de Centro Viena', 'mesa-de-centro-viena', MTS_FCD),
  'mts-luminaria-viena': MTS_P('Luminária Viena', 'luminaria-viena', MTS_FCD),
  'mts-mesa-leme-prato-giratorio-6-lugares': MTS_P('Mesa Leme Com Prato Giratório 6 Lugares', 'mesa-leme-prato-giratorio-6-lugares'),
  'mts-mesa-leme-prato-giratorio-8-lugares': MTS_P('Mesa Leme Com Prato Giratório 8 Lugares', 'mesa-leme-prato-giratorio-8-lugares'),
  'mts-mesa-leme-prato-giratorio-10-lugares': MTS_P('Mesa Leme Com Prato Giratório 10 Lugares', 'mesa-leme-prato-giratorio-10-lugares'),
  'mts-mesa-boston-redonda-4-lugares-aluminio': MTS_P('Mesa Boston Redonda 4 Lugares Alumínio', 'mesa-boston-redonda-4-lugares-aluminio'),   // Ø 110 × 75 cm
  'mts-mesa-boston-redonda-8-lugares-aluminio': MTS_P('Mesa Boston Redonda 8 Lugares Alumínio', 'mesa-boston-redonda-8-lugares-aluminio'),   // Ø 150 × 75 cm
  'mts-mesa-boston-redonda-4-lugares-madeira': MTS_P('Mesa Boston Tampo Ripado 4 Lugares', 'mesa-boston-redonda-4-lugares-madeira'),   // Ø 110 × 75 cm
  'mts-mesa-boston-redonda-8-lugares-madeira': MTS_P('Mesa Boston Redonda 8 Lugares Tampo Madeira', 'mesa-boston-redonda-8-lugares-madeira'),   // Ø 150 × 75 cm
  'mts-mesa-boston-retangular-8-lugares-aluminio': MTS_P('Mesa Boston Retangular 8 Lugares Alumínio', 'mesa-boston-retangular-8-lugares-aluminio'),   // 220 × 90 × 75 cm
  'mts-mesa-boston-retangular-8-lugares-madeira': MTS_P('Mesa Boston Retangular 8 Lugares Madeira', 'mesa-boston-retangular-8-lugares-madeira'),   // 220 × 90 × 75 cm
  'mts-cadeira-raizes-corda': MTS_P('Cadeira Raízes em Corda Náutica', 'cadeira-raizes-corda'),   // 48 × 52 × 80 cm; corda em cor fixa
  // lote 17 (8ª rodada): Poltrona Veredas (blocos .skp da 7ª rodada). Fitas do encosto em cor fixa; na de tela, a tela em preto fixo (lista "tela (MTS)" fora do catálogo)
  'mts-poltrona-veredas-corda': MTS_P('Poltrona Veredas em Corda Náutica', 'poltrona-veredas-corda', { partes: { CUPULA: 'cupula' }, corCupula: '#4A362E' }),   // 65 × 107 × 77 cm
  'mts-poltrona-veredas-tecido': MTS_P('Poltrona Veredas em Tecido', 'poltrona-veredas-tecido', { partes: { CUPULA: 'cupula' }, corCupula: '#4A362E' }),   // 65 × 107 × 77 cm
  'mts-poltrona-veredas-tela': MTS_P('Poltrona Veredas em Tela', 'poltrona-veredas-tela', { partes: { CUPULA: 'cupula' }, corCupula: '#3A3A3C' }),   // 65 × 107 × 77 cm; tela em preto fixo
  // MTS-FIM
  // AJ-INI marca AJ (T-266, 22/12/2026): um bloco por peça, conferido com a foto do anúncio
  'aj-cadeira-helena': AJ_P('Cadeira Helena', 'cadeira-helena'),
  'aj-cadeira-loop': AJ_P('Cadeira Loop', 'cadeira-loop'),
  'aj-cadeira-ivone': AJ_P('Cadeira Ivone', 'cadeira-ivone'),
  'aj-banqueta-ivone': AJ_P('Banqueta Ivone', 'banqueta-ivone'),
  'aj-poltrona-vinicius': AJ_P('Poltrona Vinícius', 'poltrona-vinicius', { corCupula: '#5B4534' }),
  'aj-poltrona-livia': AJ_P('Poltrona Lívia', 'poltrona-livia'),
  'aj-poltrona-syrah': AJ_P('Poltrona Syrah', 'poltrona-syrah', { madeiras: AJ5 }),
  'aj-poltrona-gil': AJ_P('Poltrona Gil', 'poltrona-gil'),
  'aj-poltrona-milton': AJ_P('Poltrona Milton', 'poltrona-milton'),
  'aj-poltrona-bia': AJ_P('Poltrona Bia', 'poltrona-bia'),
  'aj-poltrona-olga': AJ_P('Poltrona Olga', 'poltrona-olga', { corCupula: '#5B4534' }),
  'aj-poltrona-fernanda': AJ_P('Poltrona Fernanda', 'poltrona-fernanda'),
  'aj-poltrona-beatriz': AJ_P('Poltrona Beatriz', 'poltrona-beatriz'),
  'aj-puff-beatriz': AJ_P('Puff Beatriz', 'puff-beatriz'),
  'aj-kit-poltrona-e-puff-beatriz': AJ_P('Kit Poltrona e Puff Beatriz', 'kit-poltrona-e-puff-beatriz'),
  'aj-poltrona-brioche': AJ_P('Poltrona Brioche', 'poltrona-brioche'),
  'aj-puff-brioche': AJ_P('Puff Brioche', 'puff-brioche'),
  'aj-poltrona-tonia': AJ_P('Poltrona Tônia', 'poltrona-tonia'),
  'aj-banco-belmonte': { ...AJ_P('Banco Belmonte', 'banco-belmonte-160'), tamanhos: [140, 160, 180], tamanhoBloco: 160, glbTam: [140, 160, 180].map(w => 'aj/modelos/banco-belmonte-' + w + '.glb') },
  // lote 3 + ajustes de 22/12: os três tampos do anúncio (um modelo por tampo; os redondos são um disco com a borda do orgânico sobre a mesma base); o nome é o do cartão do site
  'aj-mesa-avela': AJ_P('Mesa Avelã', 'mesa-avela', { veioEmPe: true, tamanhos: [90, 100, 110], tamanhoBloco: 110, tamanhoNomes: ['Redonda – 90 cm de diâmetro', 'Redonda – 100 cm de diâmetro', 'Orgânica 110 cm x 90 cm'], tamanhoRotulos: ['Redonda 90 cm', 'Redonda 100 cm', 'Orgânica 110 × 90 cm'], glbTam: ['mesa-avela-redonda-90', 'mesa-avela-redonda-100', 'mesa-avela'].map(a => 'aj/modelos/' + a + '.glb') }),
  // ajustes de 22/12: cama montada (colchão, colcha, travesseiros e almofadas em cor fixa; o tecido escolhido veste cabeceira e base), um modelo por tamanho do anúncio
  'aj-cama-serafim': AJ_P('Cama Serafim', 'cama-serafim-king', { corCupula: '#CDC1AF', partes: { BRANCO: 'branco', ROUPA: 'roupa' }, tamanhos: [138, 158, 198], tamanhoBloco: 198, tamanhoNomes: ['Casal (colchão 138 x 188 cm)', 'Queen Size (colchão 158 x 198 cm)', 'King Size (colchão 198 x 203 cm)'], tamanhoRotulos: ['Casal', 'Queen Size', 'King Size'], glbTam: ['casal', 'queen', 'king'].map(a => 'aj/modelos/cama-serafim-' + a + '.glb') }),
  // AJ-FIM
  // SHD-INI Sheldon (T-270, 22/12/2026): um bloco por peça, do perfil oficial da fábrica na 3D Warehouse, conferido com a foto do anúncio
  'shd-cadeira-chronos': SHD_P('Cadeira Chronos', 'cadeira-chronos'),
  'shd-poltrona-tube': SHD_P('Poltrona Tube', 'poltrona-tube', { corCupula: '#6B4A35' }),
  'shd-mesa-cone': SHD_M('Mesa de Jantar Cone', 'mesa-cone-140', { corCupula: '#B5A07A', tamanhos: [110, 120, 140], tamanhoBloco: 140, glbTam: [110, 120, 140].map(w => 'shd/modelos/mesa-cone-' + w + '.glb') }),
  'shd-mesa-adesso': SHD_M('Mesa de Jantar Adesso', 'mesa-adesso-240', { tamanhos: [160, 180, 200, 220, 240], tamanhoBloco: 240, glbTam: [160, 180, 200, 220, 240].map(w => 'shd/modelos/mesa-adesso-' + w + '.glb') }),
  'shd-mesa-rest': SHD_M('Mesa de Jantar Rest', 'mesa-rest-200', { tamanhos: [180, 200, 220, 240, 260], tamanhoBloco: 200, glbTam: [180, 200, 220, 240, 260].map(w => 'shd/modelos/mesa-rest-' + w + '.glb') }),
  'shd-mesa-org': SHD_M('Mesa de Jantar Org', 'mesa-org-300', { tamanhos: [200, 220, 240, 260, 280, 300], tamanhoBloco: 300, glbTam: [200, 220, 240, 260, 280, 300].map(w => 'shd/modelos/mesa-org-' + w + '.glb') }),
  'shd-mesa-vivir': SHD_M('Mesa de Jantar Vivir', 'mesa-vivir-160', { corCupula: '#B5A07A', tamanhos: [140, 160, 175], tamanhoBloco: 160, glbTam: [140, 160, 175].map(w => 'shd/modelos/mesa-vivir-' + w + '.glb') }),
  'shd-mesa-chronos': SHD_M('Mesa de Jantar Chronos', 'mesa-chronos-320', { tamanhos: [220, 240, 260, 280, 300, 320, 340], tamanhoBloco: 320, glbTam: [220, 240, 260, 280, 300, 320, 340].map(w => 'shd/modelos/mesa-chronos-' + w + '.glb') }),
  'shd-mesa-curve': SHD_M('Mesa de Jantar Curve', 'mesa-curve-200', { tamanhos: [140, 160, 180, 200], tamanhoBloco: 200, glbTam: [140, 160, 180, 200].map(w => 'shd/modelos/mesa-curve-' + w + '.glb') }),
  'shd-mesa-de-centro-aramada': SHD_M('Mesa de Centro Aramada', 'mesa-de-centro-aramada-154', { laminas: ['lam', 'nog'], corCupula: '#A59A84', tamanhos: [124, 154], tamanhoBloco: 154, glbTam: [124, 154].map(w => 'shd/modelos/mesa-de-centro-aramada-' + w + '.glb') }),
  // SHD-FIM
  // T271-INI Litoral e Ancezki (T-271, 22/12/2026): blocos públicos da 3D Warehouse, um por peça, conferidos com a foto do anúncio
  'anc-luminaria-ramos': ANC_P('Luminária de Chão Ramos', 'luminaria-ramos', { grupoMad: 'lam', corCupula: '#E4D9C6' }),   // haste na lâmina, arco e base no metal, cúpula fixa
  'anc-mesa-de-centro-ybira-alta': ANC_P('Mesa de Centro Ybirá Alta', 'mesa-de-centro-ybira-alta', { grupoMad: 'mad' }),
  'anc-mesa-lateral-folha': ANC_P('Mesa Lateral Folha', 'mesa-lateral-folha', { grupoMad: 'lam', corCupula: '#3B2B24' }),   // tampo na lâmina, haste no metal, base pintada em cor fixa
  'anc-mesa-lateral-ybira': ANC_P('Mesa Lateral Ybirá', 'mesa-lateral-ybira', { grupoMad: 'lam', corCupula: '#5B463A' }),   // base de mármore em cor fixa
  'anc-mesa-de-centro-yacy-com-puf': ANC_P('Mesa de Centro Yacy com Puf', 'mesa-de-centro-yacy-com-puf', { grupoMad: 'lam' }),
  'anc-cadeira-de-escritorio-luf': ANC_P('Cadeira de Escritório Luf', 'cadeira-de-escritorio-luf', { grupoMad: 'lam' }),
  'lit-cadeira-itamambuca-estofada': LIT_P('Cadeira Itamambuca Estofada', 'cadeira-itamambuca-estofada'),
  'lit-banqueta-arpoador-estofada': LIT_P('Banqueta Arpoador Estofada', 'banqueta-arpoador-estofada'),
  'lit-mesa-lateral-maragogi': LIT_L('Mesa Lateral Maragogi', 'mesa-lateral-maragogi'),   // tampo e base ripada na lâmina escolhida
  // 2ª rodada: um GLB por tamanho (glbTam). Onde o tamanho vai pelo nome do cartão (tamanhoNomes), `tamanhos` são só chaves únicas
  'lit-mesa-de-jantar-arraial': LIT_L('Mesa de Jantar Arraial Base Laminada', 'mesa-de-jantar-arraial-200-100', { laminas: ['lam', 'nog'], tamanhos: [1, 2, 3, 4, 5, 6, 7, 8], tamanhoBloco: 1, glbTam: ['200-100', '200-100', '220-110', '220-110', '240-110', '240-120', '270-120', '270-120'].map(m => 'lit/modelos/mesa-de-jantar-arraial-' + m + '.glb'), tamanhoNomes: [[200, 100, 0], [200, 100, 1], [220, 110, 0], [220, 110, 1], [240, 110, 0], [240, 120, 1], [270, 120, 0], [270, 120, 1]].map(([l, p, a]) => l + ' cm x 76 cm x ' + p + ' cm (L x A x P)' + (a ? ' · Arco' : '')), tamanhoRotulos: [[200, 100, 0], [200, 100, 1], [220, 110, 0], [220, 110, 1], [240, 110, 0], [240, 120, 1], [270, 120, 0], [270, 120, 1]].map(([l, p, a]) => l + ' × ' + p + ' cm' + (a ? ' · Arco' : '')) }),   // tampo em arco sem bloco: mostra o retangular da mesma medida
  'lit-buffet-itacare': LIT_L('Buffet Itacaré', 'buffet-itacare-120', { tamanhos: [120, 215], tamanhoBloco: 120, glbTam: [120, 215].map(l => 'lit/modelos/buffet-itacare-' + l + '.glb'), tamanhoRotulos: ['120 × 45 cm', '215 × 45 cm'], partes: { INOX: 'metal' }, corMetal: '#C9A66B', veioEmPe: true }),   // pés em metal de cor fixa; detalhe do tampo em couro fixo
  'lit-mesa-de-centro-iguape': LIT_L('Mesa de Centro Iguape', 'mesa-de-centro-iguape-80', { tamanhos: [80, 130], tamanhoBloco: 80, glbTam: [80, 130].map(l => 'lit/modelos/mesa-de-centro-iguape-' + l + '.glb'), tamanhoRotulos: ['Baixa · 80 × 50 cm', 'Alta · 130 × 80 cm'] }),   // base em aço fixo; a alta tem o recorte com vidro
  'lit-mesa-de-centro-maranduba': LIT_L('Mesa de Centro Maranduba', 'mesa-de-centro-maranduba-140', { tamanhos: [140, 145], tamanhoBloco: 140, glbTam: [140, 145].map(l => 'lit/modelos/mesa-de-centro-maranduba-' + l + '.glb'), tamanhoRotulos: ['Baixa · 140 × 40 cm', 'Alta · 145 × 53 cm'] }),   // versão em lâmina; a "Todo em Pietra" fica na página
  'lit-mesa-lateral-itagua': LIT_P('Mesa Lateral Itaguá', 'mesa-lateral-itagua-43', { tamanhos: [43, 49, 58], tamanhoBloco: 43, glbTam: [43, 49, 58].map(a => 'lit/modelos/mesa-lateral-itagua-' + a + '.glb'), tamanhoNomes: [43, 49, 58].map(a => '40 cm x ' + a + ' cm x 26 cm (L x A x P)'), tamanhoRotulos: [43, 49, 58].map(a => a + ' cm de altura'), cartoesFixos: ['Base madeira'] }),   // versão de base em madeira; tampo e base na madeira escolhida
  // T271-FIM
  // KF Mobiliário (T-118): catálogo próprio em kf/catalogo.js. Piloto: Sofá Portos.
  // O bloco "KF - Sofá Alva" da Warehouse NÃO é o do anúncio (Matheus, 12/11/2026) — não usar.
  'kf-flow-poltrona': { nome: 'Poltrona Flow', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/flow-poltrona.glb',
    // 120 × 82 × 81 cm; confere com as fotos do anúncio. TEC = almofadas e base estofada, MAD = 4 pés
    partes: { 'POLTRONA FLOW_TEC': 'tecido', 'POLTRONA FLOW_MAD': 'madeira' } },
  'kf-base-poltrona': { nome: 'Poltrona Base', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/base-poltrona.glb',
    // SEM anúncio no site em 13/11/2026. O bloco divide as faces de cada peça em duas malhas (parecem duplicadas, mas
    // são metades complementares): usar todas. #2 a #5 = pés; o resto é estofado
    // No ar desde 16/11/2026 (/poltrona-base). Base em lâmina de cinamomo: grupo 'cin' = personalização 85 do site.
    grupoMad: 'cin', tituloMadeira: 'Lâmina',
    partes: { 'default_face_material': 'tecido', '#2': 'madeira', '#3': 'madeira', '#4': 'madeira', '#5': 'madeira' } },
  // Poltrona e Puff Paturi: bloco "KF - Poltrona Paturi" (c664009b…), 110 × 84 × 88 cm. O bloco só traz a poltrona: o PUFF FOI GERADO
  // a partir da base e da almofada do assento da própria poltrona, reduzidas para 80 × 44 × 50 cm (medidas da tabela), com os 4 pés
  // reposicionados — pedido de Matheus em 16/11/2026. TECIDO = tudo estofado; ACO = pés (metal escolhível; a foto tem pés de alumínio).
  // Na foto a carcaça da poltrona é em couro (versão "Couro/Tec."); o anúncio e o 3D são da versão inteira no mesmo tecido.
  'kf-paturi-poltrona-puff': { nome: 'Poltrona e Puff Paturi', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/paturi-poltrona-puff.glb', partes: { TECIDO: 'tecido', ACO: 'metal' } },
  // Medidas da tabela MAIO 2026 (poltrona 100 × 90 × 72; o bloco tem 110 × 84 × 88), pedido de Matheus em 16/11/2026: no arquivo com puff a poltrona
  // já foi gravada na medida da tabela (o puff continua 80 × 44 × 50); na poltrona avulsa a correção é o `escala` abaixo.
  // Poltrona Paturi (sem o puff): o mesmo bloco, só a poltrona. Anúncio próprio (/poltrona-paturi), pedido de Matheus em 16/11/2026.
  // Sofá Paturi: a Warehouse da fábrica só tem o bloco da POLTRONA (c664009b…). O sofá foi montado dela (16/11/2026, pedido de Matheus):
  // base e painel das costas alongados para 220 cm, braços, almofadas laterais e pés afastados, 2 almofadas de assento e 2 de encosto
  // (as da poltrona, alargadas e duplicadas), como nas fotos do anúncio. O bloco tem 84 × 88 cm (altura × profundidade); a tabela MAIO 2026 dá 90 × 72:
  // `escala` leva o modelo para as medidas da tabela (pedido de Matheus, 16/11/2026). ACO = pés (metal escolhível).
  'kf-paturi-sofa': { nome: 'Sofá Paturi', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/paturi-sofa.glb', escala: [1, 1.0714, 0.8182], partes: { TECIDO: 'tecido', ACO: 'metal' }, tamanhos: [180, 200, 220], tamanhoBloco: 220, estica: { base: 2.20, braco: 0.20, rigido: 0.3 } },
  'kf-paturi-poltrona': { nome: 'Poltrona Paturi', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/paturi-poltrona.glb', escala: [0.9091, 1.0714, 0.8182], partes: { TECIDO: 'tecido', ACO: 'metal' } },
  // Poltrona Isa: bloco "KF - Poltrona ISA" (2dccc6eb…), 90 × 87 × 92 cm = a medida de 90 do anúncio; as de 80 e 100 são o mesmo bloco
  // com a largura escalada (um GLB por medida). Tudo em tecido. Puff: bloco "KF - Puff ISA" (7ceac747…), 70 × 38 × 57 cm, posto à frente,
  // em linha com a poltrona (35 cm de distância). Dois anúncios: só a poltrona e poltrona + puff.
  // Sofá Lunna (reto): a fábrica NÃO tem bloco. Modelo GERADO do zero (outputs/kf-lunna-20261116/ferramentas/_lunna.js) a partir das fotos e da tabela:
  // braços de 30 cm e colunas de assento + encosto de 33 cm; cada medida acrescenta uma coluna (193 = 4 … 358 = 9), por isso um GLB por medida.
  // Referência de forma: as fotos REAIS (Lunna com chaise em bouclé branco e as três ambientadas); a capa de fundo branco do inteiriço é gerada por IA.
  // O Lunna não tem linha Couro no site: semTecido tira os couros da lista.
  'kf-lunna': { nome: 'Sofá Lunna', sobre: 'KF Mobiliário', marca: 'kf', partes: { TECIDO: 'tecido' }, semTecido: /^Couro/i, tamanhos: [193, 226, 259, 292, 325, 358], tamanhoBloco: 259,
    glbTam: ['kf/modelos/lunna-193.glb', 'kf/modelos/lunna-226.glb', 'kf/modelos/lunna-259.glb', 'kf/modelos/lunna-292.glb', 'kf/modelos/lunna-325.glb', 'kf/modelos/lunna-358.glb'] },
  // Sofá Lunna com Chaise (chaise à direita de quem olha, como na foto): sofá 1 braço + chaise 1 braço da tabela; 253 = 3 + 3 colunas, 296 = 4 + 3, 359 = 5 + 4, 425 = 6 + 5.
  'kf-lunna-chaise': { nome: 'Sofá Lunna com Chaise', sobre: 'KF Mobiliário', marca: 'kf', partes: { TECIDO: 'tecido' }, semTecido: /^Couro/i, tamanhos: [253, 296, 359, 425], tamanhoBloco: 296,
    glbTam: ['kf/modelos/lunna-chaise-253.glb', 'kf/modelos/lunna-chaise-296.glb', 'kf/modelos/lunna-chaise-359.glb', 'kf/modelos/lunna-chaise-425.glb'] },
  'kf-isa': { nome: 'Poltrona Isa', sobre: 'KF Mobiliário', marca: 'kf', partes: { TECIDO: 'tecido' }, tamanhos: [80, 90, 100],
    glbTam: ['kf/modelos/isa-80.glb', 'kf/modelos/isa-90.glb', 'kf/modelos/isa-100.glb'] },
  'kf-isa-puff': { nome: 'Poltrona e Puff Isa', sobre: 'KF Mobiliário', marca: 'kf', partes: { TECIDO: 'tecido' }, tamanhos: [80, 90, 100],
    glbTam: [['kf/modelos/isa-80.glb', 'kf/modelos/isa-puff.glb'], ['kf/modelos/isa-90.glb', 'kf/modelos/isa-puff.glb'], ['kf/modelos/isa-100.glb', 'kf/modelos/isa-puff.glb']] },
  // Poltrona Giz (giratória): bloco "KF - Poltrona GIZ" (db7b3456…), 80 × 93 × 81 cm (ficha 80 × 87 × 87); confere com as duas fotos.
  // TECIDO = assento, encosto e almofada solta; ACO = base giratória (metal escolhível)
  'kf-giz': { nome: 'Poltrona Giz', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/giz.glb', partes: { TECIDO: 'tecido', ACO: 'metal' } },
  // Poltrona Rio (giratória): bloco "KF. POLTRONA RIO" (0fec360f…), 77 × 92 × 75 cm (ficha 80 × 95 × 75); confere com as duas fotos.
  // TECIDO = assento e encosto, COURO = concha de trás (cor fixa: o anúncio não tem escolha para ela), ACO = base giratória (metal escolhível)
  'kf-rio': { nome: 'Poltrona Rio', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/rio.glb', partes: { TECIDO: 'tecido', COURO: 'couro', ACO: 'metal' } },
  // Sofá Orla (2 módulos com braço, base em lâmina): bloco "KF. Sofa Orla Base lamina" (650d308d…), 220 cm. Malhas juntadas por material:
  // #0 tecido, #1 pés em lâmina (madeira escolhível). O anúncio vende de 180 a 300 cm: estica o miolo, braços fixos.
  'kf-orla': { nome: 'Sofá Orla', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/orla.glb', partes: { '*': 'tecido', '#1': 'madeira' }, tamanhos: [180, 200, 220, 260, 300], tamanhoBloco: 220, estica: { base: 2.20, braco: 0.18, rigido: 0.3 } },
  // Sofá Fluxo (2 braços, assento bipartido): bloco "KF. FLUXO" (5bb06221…), 268 cm, reduzido para os 260 da tabela. Base rente ao piso (rodapé escuro, fixo).
  // O anúncio vende de 200 a 320 cm: estica o miolo, braços fixos.
  'kf-fluxo': { nome: 'Sofá Fluxo', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/fluxo.glb', partes: { TECIDO: 'tecido', PRETO: 'preto' }, tamanhos: [200, 220, 240, 260, 280, 320], tamanhoBloco: 260, estica: { base: 2.60, braco: 0.30, rigido: 0.3 } },
  // Sofá Legado (2 braços, assento único, 3 almofadas de encosto): bloco "KF. LEGADO" (39b85208…), 304 cm, reduzido para 300. Sapatas escuras, fixas.
  // O anúncio vende de 180 a 300 cm.
  'kf-legado': { nome: 'Sofá Legado', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/legado.glb', partes: { TECIDO: 'tecido', PRETO: 'preto' }, tamanhos: [180, 200, 220, 240, 280, 300], tamanhoBloco: 300, estica: { base: 3.00, braco: 0.30, rigido: 0.3 } },
  // Sofá Jades com Chaise: bloco "KF- Sofá Jades" (b487174c…: módulo com braço + chaise à direita). No bloco a chaise tem 74 cm de largura;
  // foi alargada para os 110 cm da tabela (braço mantido). Base: módulo 130 + chaise 110 = 240. Só o módulo estica (220 a 320 cm); a chaise não muda.
  // TECIDO = estofado, ACO = requadro e pés em alumínio (metal escolhível).
  'kf-jades-chaise': { nome: 'Sofá Jades com Chaise', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/jades-chaise.glb', partes: { TECIDO: 'tecido', ACO: 'metal' }, tamanhos: [220, 240, 260, 300, 320], tamanhoBloco: 240, estica: { base: 2.40, zona: [-1.05, 0.05], rigido: 0.3 } },
  // Sofá Orla com Chaise (chaise com mesa + módulo sem braço + módulo com braço, pés de madeira): o bloco próprio da Warehouse (517d9935…) não tem GLB.
  // Feito do bloco "KF. Sofa Orla Base lamina" (650d308d…): assento esquerdo alongado para 165 cm (chaise), mesa em lâmina de 30 cm no pé da chaise,
  // terceiro assento e almofadas de encosto copiados, bases em lâmina trocadas por pés, como na foto do anúncio. Base 320 cm; estica só os dois módulos (260 a 380).
  'kf-orla-chaise': { nome: 'Sofá Orla com Chaise', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/orla-chaise.glb', partes: { TECIDO: 'tecido', MADEIRA: 'madeira' }, tamanhos: [260, 290, 320, 380], tamanhoBloco: 320, estica: { base: 3.20, zona: [-0.48, 1.48], rigido: 0.3 } },
  // Sofá Oásis (com capa): bloco "KF. Sofa OASIS" (ee2e47c0…; nome interno Cassange). Mesma configuração da foto, mas o bloco veio menor
  // (176 × 65 × 80 cm): escala por eixo para 211 × 95 × 90 e largura do anúncio (195 a 275 cm) esticando o miolo, braços fixos.
  // #0 tecido (capa e almofadas), #1 sapatas (pretas, quase escondidas pela saia).
  'kf-oasis': { nome: 'Sofá Oásis', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/oasis.glb', escala: [1.2, 1.46, 1.125], semTecido: /^(veludo|su[eé]de|nobuck)(\s|$)/i, partes: { '*': 'tecido', '#1': 'preto' }, tamanhos: [195, 215, 235, 255, 275], tamanhoBloco: 215, estica: { base: 2.11, braco: 0.26, rigido: 0.75 } },
  // Sofá Celine com Chaise: blocos "KF. SOFA CELINE" (2e8d185e…, 274 cm: módulo de 2 assentos com braço + chaise sem braço à direita)
  // e "KF. MESA LATERAL CELINE" (df498e9a…), juntados num arquivo com a mesa ao lado da chaise, como na foto do anúncio.
  // #0 tecido, #1 pés (metal escolhível), #2 mesa de apoio (escura, fixa). O anúncio vende 278 a 358 cm contando a mesa (45 cm):
  // só o módulo de 2 assentos estica; chaise e mesa não mudam.
  'kf-celine': { nome: 'Sofá Celine com Chaise', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/celine.glb', partes: { '*': 'tecido', '#1': 'metal', '#2': 'preto' }, tamanhos: [278, 298, 318, 338, 358], tamanhoBloco: 318, estica: { base: 3.178, zona: [-1.375, 0.175], rigido: 0.3 } },
  // Sofá Bonno: bloco "KF - Sofá BONNO" (c193799b…), 276 cm, braços de alturas diferentes. #0 tecido, #1 base em aço (metal escolhível).
  // Sofá Retrátil Sollo: bloco "KF. SOLLO" (1e1eb2f8…), 240 × 88 × 106, 2 assentos com dois braços e almofadas soltas, como nas fotos.
  // #0 tecido, #1 rodapé da base (escuro, fixo). O anúncio vende de 200 a 280 cm: estica o miolo, braços de 22 cm e almofadas rígidos.
  'kf-sollo': { nome: 'Sofá Retrátil Sollo', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/sollo.glb', partes: { '*': 'tecido', '#1': 'preto' }, tamanhos: [200, 220, 240, 260, 280], tamanhoBloco: 240, estica: { base: 2.40, braco: 0.22, rigido: 0.7 } },
  // Sofá Retrátil Órion (2024): bloco "KF- Sofá 2024" (308abaae…), 220 × 94 × 116 fechado, com o assento direito aberto como na foto.
  // #0 tecido, #1 rodapé da base (escuro, fixo). O anúncio vende de 180 a 260 cm: estica o miolo, braços finos de 8 cm rígidos.
  'kf-orion': { nome: 'Sofá Retrátil Órion', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/orion.glb', partes: { '*': 'tecido', '#1': 'preto' }, tamanhos: [180, 200, 220, 240, 260], tamanhoBloco: 220, estica: { base: 2.20, braco: 0.08, rigido: 0.6 } },
  // Sofá Less: bloco "KF. Sofá LESS" (98ad4ba3…), 350 × 98 × 104, 2 módulos com braço como na foto. #0 tecido, #1 pés (metal escolhível).
  // O anúncio vende de 350 a 510 cm: estica o miolo, braços de 15 cm rígidos.
  'kf-less': { nome: 'Sofá Less', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/less.glb', partes: { '*': 'tecido', '#1': 'metal' }, tamanhos: [350, 390, 430, 470, 510], tamanhoBloco: 350, estica: { base: 3.50, braco: 0.15, rigido: 0.5 } },
  // Sofá Gaia: bloco "KF - Sofá Gaia" (415f2da0…), 259 × 92 × 93, uma malha só; separada por altura em #0 tecido, #1 requadro de lâmina
  // (tom de madeira fixo, o anúncio não deixa escolher) e #2 pés (metal escolhível). De 200 a 320 cm; braços de 12 cm rígidos.
  'kf-gaia': { nome: 'Sofá Gaia', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/gaia.glb', partes: { '*': 'tecido', '#1': 'couro', '#2': 'metal' }, tamanhos: [200, 220, 240, 260, 280, 320], tamanhoBloco: 260, estica: { base: 2.59, braco: 0.12, rigido: 0.6 } },
  // Sofá Soul com Chaise: bloco "KF. SOFÁ SOUL" (ef13ab32…), 318 × 83 × 170, chaise à esquerda como na foto. #0 tecido, #1 rodapé (escuro, fixo).
  // De 290 a 470 cm: os três módulos crescem juntos (estica o miolo), braços de 20 cm rígidos.
  'kf-soul': { nome: 'Sofá Soul com Chaise', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/soul.glb', partes: { '*': 'tecido', '#1': 'preto' }, tamanhos: [290, 320, 350, 380, 410, 470], tamanhoBloco: 320, estica: { base: 3.18, braco: 0.20, rigido: 0.3 } },
  // Sofá Nina com Chaise: bloco "KF - Sofa NINA" (5266b559…), curvo, 318 × 81 × 180 de caixa = a medida de 307 cm (módulo do meio de 0,97).
  // #0 tecido, #1 rodapé (escuro, fixo). De 307 a 457 cm os três módulos crescem juntos: estica o miolo, pontas de 25 cm rígidas.
  'kf-nina': { nome: 'Sofá Nina com Chaise', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/nina.glb', partes: { '*': 'tecido', '#1': 'preto' }, tamanhos: [307, 337, 367, 397, 457], tamanhoBloco: 307, estica: { base: 3.07, braco: 0.25, rigido: 0.7 } },
  // Sofá Otto Orgânico: bloco "KF. OTTO" (836f6e8f…), 3 módulos, 449 × 87 × 134 de caixa = a medida de 455 cm. #0 tecido, #1 pés (tom de madeira fixo).
  // De 455 a 515 cm só o módulo da direita cresce (assento de 0,80 a 1,40 m): estica a faixa do assento dele; o resto não muda.
  'kf-otto': { nome: 'Sofá Otto Orgânico', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/otto.glb', partes: { '*': 'tecido', '#1': 'couro' }, tamanhos: [455, 465, 475, 485, 495, 515], tamanhoBloco: 455, estica: { base: 4.55, zona: [1.30, 2.00], rigido: 0.7 } },
  // Solenne (T-158): catálogo em sol/catalogo.js. Blocos do perfil da fábrica na 3D Warehouse, reduzidos, com os materiais renomeados.
  // Coleção Agave (piloto, 26/11/2026). O corpo trançado em corda vem no bloco como superfície fechada: recebe a textura da corda, sem os vazados da foto.
  'sol-poltrona-agave': SOL_P('Poltrona Agave', 'poltrona-agave'),   // 85 × 75 × 70 cm
  'sol-sofa-agave-2': SOL_P('Sofá Agave 2 Lugares', 'sofa-agave-2-lugares'),   // 165 × 75 × 71 cm
  'sol-mesa-centro-agave': SOL_P('Mesa de Centro Agave', 'mesa-de-centro-agave'),   // 70 × 35 × 70 cm, toda em alumínio
  // T-284: Balanço Agave, Âmbar, Chaises Graça e Miragem, Rede Riviera (fita) e as duas mesas Villa (saem do mesmo bloco)
  ...Object.fromEntries([['balanco-agave', 'Balanço Agave'], ['balanco-ambar', 'Balanço Âmbar'], ['balanco-magnolia', 'Balanço Magnólia'], ['chaise-graca', 'Chaise Graça'], ['chaise-miragem', 'Chaise Miragem'], ['mesa-de-centro-villa', 'Mesa de Centro Villa'], ['mesa-de-canto-villa', 'Mesa de Canto Villa'], ['balanco-eclipse', 'Balanço Eclipse'], ['pufe-eclipse', 'Pufe Eclipse']]
    .map(([arq, nome]) => ['sol-' + arq, SOL_P(nome, arq)])),
  'sol-rede-riviera': SOL_P('Rede Riviera', 'rede-riviera', { grupoTela: 'fita', tituloTela: 'Fita ', artigoTela: 'a fita' }),
  'sol-mesa-canto-agave': SOL_P('Mesa de Canto Agave', 'mesa-de-canto-agave'),   // 50 × 47 × 50 cm, toda em alumínio
  // Coleções Villa, Sirênia, Terroir e Halo: nestes blocos a corda é geometria de verdade (centenas de fios), por isso os arquivos são mais pesados
  ...Object.fromEntries([['poltrona-villa', 'Poltrona Villa'], ['cadeira-villa', 'Cadeira Villa'], ['namoradeira-villa', 'Namoradeira Villa'], ['espreguicadeira-villa', 'Espreguiçadeira Villa'],   // Mesa de Centro Villa fora: o bloco traz duas mesas, o anúncio é de uma
    ['cadeira-sirenia-com-bracos', 'Cadeira Sirênia com Braços'], ['poltrona-sirenia', 'Poltrona Sirênia'], ['sofa-sirenia', 'Sofá Sirênia'], ['mesa-de-canto-sirenia', 'Mesa de Canto Sirênia'],
    ['balanco-halo', 'Balanço Halo'], ['cadeira-halo', 'Cadeira Halo'], ['espreguicadeira-halo', 'Espreguiçadeira Halo'], ['poltrona-halo', 'Poltrona Halo']]
    .map(([arq, nome]) => ['sol-' + arq, SOL_P(nome, arq)])),
  // Lote de 03/12/2026 — Clara, Hera e Sequoia em corda náutica
  ...Object.fromEntries([['cadeira-clara', 'Cadeira Clara'], ['banqueta-clara', 'Banqueta Clara'], ['mesa-alta-clara', 'Mesa Alta Clara'], ['cadeira-hera', 'Cadeira Hera'], ['banqueta-hera', 'Banqueta Hera'], ['espreguicadeira-hera', 'Espreguiçadeira Hera'],
    ['cadeira-sequoia', 'Cadeira Sequoia'], ['cadeira-sequoia-com-bracos', 'Cadeira Sequoia com Braços'], ['banqueta-sequoia', 'Banqueta Sequoia'], ['chaise-sequoia', 'Chaise Sequoia']]
    .map(([arq, nome]) => ['sol-' + arq, SOL_P(nome, arq)])),
  // Açucena: tela sling (lista "Escolha a cor da tela (SOL):"); a Poltrona Reclinável e o Pufe saem do mesmo bloco da fábrica
  ...Object.fromEntries([['cadeira-acucena', 'Cadeira Açucena'], ['banqueta-acucena', 'Banqueta Açucena'], ['espreguicadeira-acucena', 'Espreguiçadeira Açucena'], ['mesa-alta-acucena', 'Mesa Alta Açucena'], ['poltrona-reclinavel-acucena', 'Poltrona Reclinável Açucena'], ['pufe-acucena', 'Pufe Açucena']]
    .map(([arq, nome]) => ['sol-' + arq, SOL_P(nome, arq, { grupoTela: 'sling', tituloTela: 'Tela ', artigoTela: 'a tela' })])),
  // Boulevard: fibra sintética (lista "Escolha a cor da fibra (SOL):")
  ...Object.fromEntries([['cadeira-boulevard', 'Cadeira Boulevard'], ['banqueta-fixa-boulevard', 'Banqueta Fixa Boulevard'], ['banqueta-giratoria-boulevard', 'Banqueta Giratória Boulevard']]
    .map(([arq, nome]) => ['sol-' + arq, SOL_P(nome, arq, { grupoTela: 'fibra', tituloTela: 'Fibra sintética ', artigoTela: 'a fibra' })])),
  // Lote de 07/12/2026 — Silhueta (toda estofada), Cambuci (só alumínio; cada bloco da fábrica traz as duas mesas, separadas aqui), Ínsula (corda) e Daybed Alexandria (corda do encosto fixa, o anúncio não tem a lista)
  ...Object.fromEntries([['chaise-silhueta', 'Chaise Silhueta'], ['poltrona-silhueta', 'Poltrona Silhueta'],
    ['mesa-de-centro-cambuci-grande', 'Mesa de Centro Cambuci Grande'], ['mesa-de-centro-cambuci-pequena', 'Mesa de Centro Cambuci Pequena'], ['mesa-de-apoio-cambuci-grande', 'Mesa de Apoio Cambuci Grande'], ['mesa-de-apoio-cambuci-pequena', 'Mesa de Apoio Cambuci Pequena'],
    ['poltrona-insula-com-bracos', 'Poltrona Ínsula com Braços'], ['poltrona-insula-sem-bracos', 'Poltrona Ínsula sem Braços'], ['poltrona-de-canto-insula', 'Poltrona de Canto Ínsula'], ['pufe-insula', 'Pufe Ínsula'], ['daybed-alexandria', 'Daybed Alexandria']]
    .map(([arq, nome]) => ['sol-' + arq, SOL_P(nome, arq)])),
  // Lote 5 (07/12/2026) — Taiti, Terral, Terroir, Vallée, Bromélia, Aracê (poltrona e pufe saem do mesmo bloco) e Balanço Fronde
  ...Object.fromEntries([['cadeira-taiti', 'Cadeira Taiti'], ['cadeira-terral', 'Cadeira Terral'], ['banqueta-terroir', 'Banqueta Terroir'], ['cadeira-terroir', 'Cadeira Terroir'], ['namoradeira-terroir', 'Namoradeira Terroir'], ['poltrona-terroir', 'Poltrona Terroir'],
    ['mesa-de-apoio-vallee', 'Mesa de Apoio Vallée'], ['poltrona-bromelia', 'Poltrona Bromélia'], ['poltrona-arace', 'Poltrona Aracê'], ['pufe-arace', 'Pufe Aracê'], ['balanco-fronde', 'Balanço Fronde']]
    .map(([arq, nome]) => ['sol-' + arq, SOL_P(nome, arq)])),
  // Lote 6 (07/12/2026) — Íris, Botânica e Alva (corda em fios de verdade)
  ...Object.fromEntries([['carrinho-de-cha-iris', 'Carrinho de Chá Íris'], ['poltrona-botanica', 'Poltrona Botânica'], ['mesa-de-centro-botanica', 'Mesa de Centro Botânica'], ['mesa-de-canto-botanica', 'Mesa de Canto Botânica'], ['pufe-alva', 'Pufe Alva'], ['poltrona-alta-alva', 'Poltrona Alta Alva']]
    .map(([arq, nome]) => ['sol-' + arq, SOL_P(nome, arq)])),
  // Galeão: a trama do corpo não tem lista no anúncio (só tecido e alumínio) e fica em cor fixa (corPreto). Os blocos "Mod 02" e "Mod 03" da fábrica são, pelas medidas, o Módulo de Canto e o Módulo 2 do site
  ...Object.fromEntries([['modulo-1-galeao', 'Módulo 1 Galeão'], ['modulo-2-galeao', 'Módulo 2 Galeão'], ['modulo-de-canto-galeao', 'Módulo de Canto Galeão'], ['sofa-galeao', 'Sofá Galeão'], ['daybed-galeao', 'Daybed Galeão']]
    .map(([arq, nome]) => ['sol-' + arq, SOL_P(nome, arq, { corPreto: '#B59A78' })])),
  // Pasárgada: fibra sintética
  ...Object.fromEntries([['poltrona-pasargada', 'Poltrona Pasárgada'], ['sofa-pasargada', 'Sofá Pasárgada'], ['mesa-de-centro-pasargada', 'Mesa de Centro Pasárgada'], ['mesa-de-canto-pasargada', 'Mesa de Canto Pasárgada']]
    .map(([arq, nome]) => ['sol-' + arq, SOL_P(nome, arq, { grupoTela: 'fibra', tituloTela: 'Fibra sintética ', artigoTela: 'a fibra' })])),
  // Recortes de composição: os dois sofás Alexandria saem do bloco "Sofá Menor Manara" (dois módulos curvos; o de canto é o módulo com braço de trama,
  // o sem braço é o módulo com a mesa ripada na ponta; trama em cor fixa, como no Daybed). A Namoradeira Ínsula é montada com as duas poltronas laterais da "Linha Modular Isla"
  ...Object.fromEntries([['sofa-de-canto-alexandria', 'Sofá de Canto Alexandria'], ['sofa-alexandria-sem-braco', 'Sofá Alexandria sem Braço'], ['namoradeira-insula', 'Namoradeira Ínsula']].map(([arq, nome]) => ['sol-' + arq, SOL_P(nome, arq)])),
  // Trama como linha de preço (derivação "Trama:" do anúncio): corda náutica ou fibra sintética. O 3D traz as duas listas e, dentro da loja,
  // mostra só as das linhas que o anúncio tem à venda (produto.html, GRUPOS_TELA)
  ...Object.fromEntries([['cadeira-marina', 'Cadeira Marina'], ['cadeira-marina-com-bracos', 'Cadeira Marina com Braços'], ['cadeira-serena', 'Cadeira Serena'], ['banqueta-serena', 'Banqueta Serena'], ['chaise-nuance', 'Chaise Nuance'], ['chaise-remanso', 'Chaise Remanso']]
    .map(([arq, nome]) => ['sol-' + arq, SOL_P(nome, arq, { grupoTela: ['corda', 'fibra'], tramas: { corda: 'Corda náutica', fibra: 'Fibra sintética' }, tituloTela: 'Trama ', artigoTela: 'a trama' })])),
  // Litoral (T-132): catálogo em lit/catalogo.js. Blocos do perfil da fábrica na 3D Warehouse, reduzidos e com os materiais renomeados
  // para TECIDO / MADEIRA / PALHA (tela de ratan) / PRETO / ACO; LIT_P liga cada nome ao papel. Tamanho único; linha de preço = tecido.
  'lit-cadeira-enseada-estofada': LIT_P('Cadeira Enseada Estofada', 'cadeira-enseada-estofada'),   // 47 × 83 × 58, confere com a foto do anúncio
  'lit-cadeira-enseada-ratan': LIT_P('Cadeira Enseada Ratan', 'cadeira-enseada-ratan'),   // encosto em tela de ratan (vazada), assento estofado
  'lit-cadeira-geriba': LIT_P('Cadeira Geribá', 'cadeira-geriba'),   // Aroeira
  'lit-cadeira-tucuns-estofada': LIT_P('Cadeira Tucuns estofada', 'cadeira-tucuns-estofada'),   // Bambu estofada
  'lit-cadeira-tucuns-madeira': LIT_P('Cadeira Tucuns madeira', 'cadeira-tucuns-madeira'),   // Bambu madeira
  'lit-cadeira-tucuns-ratan': LIT_P('Cadeira Tucuns ratan aberto', 'cadeira-tucuns-ratan'),   // Bambu ratan aberto
  'lit-cadeira-conchas': LIT_P('Cadeira Conchas', 'cadeira-conchas'),   // Cacau
  'lit-cadeira-itamambuca-ratan': LIT_P('Cadeira Itamambuca Ratan', 'cadeira-itamambuca-ratan'),   // Firenze ratan aberto
  'lit-cadeira-arpoador-estofada': LIT_P('Cadeira Arpoador Estofada', 'cadeira-arpoador-estofada'),   // Florença estofada
  'lit-cadeira-arpoador-madeira': LIT_P('Cadeira Arpoador Madeira', 'cadeira-arpoador-madeira'),   // Florença madeira
  'lit-cadeira-guarau-estofada': LIT_P('Cadeira Guaraú Estofada', 'cadeira-guarau-estofada'),   // Floripa estofada 200
  'lit-cadeira-guarau-madeira': LIT_P('Cadeira Guaraú Madeira', 'cadeira-guarau-madeira'),   // Floripa madeira 200
  'lit-cadeira-maragogi-ratan': LIT_P('Cadeira Maragogi Ratan', 'cadeira-maragogi-ratan'),   // Gaia ratan aberto
  'lit-cadeira-caioba': LIT_P('Cadeira Caiobá', 'cadeira-caioba'),   // Ipê
  'lit-cadeira-trindade-ratan': LIT_P('Cadeira Trindade ratan aberto', 'cadeira-trindade-ratan'),   // Lis ratan aberto
  'lit-cadeira-tabatinga': LIT_P('Cadeira Tabatinga', 'cadeira-tabatinga'),   // Pau-Brasil
  'lit-cadeira-imbe': LIT_P('Cadeira Imbé', 'cadeira-imbe'),   // Lira
  'lit-cadeira-leblon': LIT_P('Cadeira Leblon', 'cadeira-leblon'),   // Aura estofada
  'lit-cadeira-ipanema-estofada': LIT_P('Cadeira Ipanema Estofada', 'cadeira-ipanema-estofada'),   // Brisa estofada
  'lit-cadeira-caraiva': LIT_P('Cadeira Caraíva', 'cadeira-caraiva'),   // Orla estofada
  'lit-cadeira-garopaba-estofada': LIT_P('Cadeira Garopaba Estofada', 'cadeira-garopaba-estofada'),   // Jatobá estofada
  'lit-banqueta-tucuns-laminada': LIT_P('Banqueta Tucuns Laminada', 'banqueta-tucuns-laminada'),
  'lit-banqueta-tucuns-rattan': LIT_P('Banqueta Tucuns Rattan', 'banqueta-tucuns-rattan'),
  'lit-banqueta-enseada-rattan': LIT_P('Banqueta Enseada Rattan', 'banqueta-enseada-rattan'),
  'lit-banqueta-garopaba-estofada': LIT_P('Banqueta Garopaba Estofada', 'banqueta-garopaba-estofada'),
  'lit-banqueta-garopaba-rattan': LIT_P('Banqueta Garopaba Rattan', 'banqueta-garopaba-rattan'),
  'lit-banqueta-ipanema-estofada': LIT_P('Banqueta Ipanema Estofada', 'banqueta-ipanema-estofada'),
  'lit-banqueta-itamambuca-rattan': LIT_P('Banqueta Itamambuca Rattan', 'banqueta-itamambuca-rattan'),
  'lit-banqueta-arpoador-laminada': LIT_P('Banqueta Arpoador Laminada', 'banqueta-arpoador-laminada'),
  'lit-banco-camboinhas-ratan': LIT_P('Banco Camboinhas com Ratan', 'banco-camboinhas-ratan'),
  'lit-poltrona-geriba': LIT_P('Poltrona Geribá', 'poltrona-geriba'),
  'lit-poltrona-prainha': LIT_P('Poltrona Prainha', 'poltrona-prainha'),
  'lit-puff-prainha': LIT_P('Puff Prainha', 'puff-prainha'),
  'lit-cadeira-ilhabela-ratan': LIT_P('Cadeira Ilhabela Ratan', 'cadeira-ilhabela-ratan'),
  'lit-cadeira-garopaba-ratan': LIT_P('Cadeira Garopaba Ratan', 'cadeira-garopaba-ratan'),
  'lit-cadeira-taipu-ratan': LIT_P('Cadeira Taipu Ratan', 'cadeira-taipu-ratan'),
  'lit-cadeira-taipu-madeira': LIT_P('Cadeira Taipu Madeira', 'cadeira-taipu-madeira'),
  'lit-cadeira-taipu-estofada': LIT_P('Cadeira Taipu Estofada', 'cadeira-taipu-estofada'),
  'lit-cadeira-torres-laminada': LIT_P('Cadeira Torres Laminada', 'cadeira-torres-laminada'),
  'lit-cadeira-torres-metalizada': LIT_P('Cadeira Torres Metalizada', 'cadeira-torres-metalizada'),
  'lit-cadeira-tramandai-estofada': LIT_P('Cadeira Tramandaí Estofada', 'cadeira-tramandai-estofada'),
  'lit-cadeira-tramandai-ratan': LIT_P('Cadeira Tramandaí Ratan', 'cadeira-tramandai-ratan'),
  'lit-cadeira-itacoatiara-estofada': LIT_P('Cadeira Itacoatiara estofada', 'cadeira-itacoatiara-estofada'),
  'lit-cadeira-itacoatiara-madeira': LIT_P('Cadeira Itacoatiara Madeira', 'cadeira-itacoatiara-madeira'),
  'lit-cadeira-itacoatiara-ratan': LIT_P('Cadeira Itacoatiara Ratan', 'cadeira-itacoatiara-ratan'),
  'lit-poltrona-enseada-ratan': LIT_P('Poltrona Enseada Ratan', 'poltrona-enseada-ratan'),
  'lit-carrinho-bar-geriba': LIT_P('Carrinho Bar Geribá', 'carrinho-bar-geriba'),
  'lit-carrinho-bar-corumbau': LIT_L('Carrinho Bar Corumbau', 'carrinho-bar-corumbau'),
  'lit-bar-pero': LIT_L('Bar Peró', 'bar-pero'),
  'lit-aparador-guaratuba': LIT_L('Aparador Guaratuba', 'aparador-guaratuba'),
  'lit-aparador-itauna': LIT_L('Aparador Itaúna', 'aparador-itauna'),
  'lit-mesa-de-centro-boraceia-quadrada': LIT_L('Mesa de Centro Boracéia Quadrada', 'mesa-de-centro-boraceia-quadrada'),
  'lit-mesa-de-centro-peruibe': LIT_L('Mesa de Centro Peruíbe', 'mesa-de-centro-peruibe'),
  'lit-mesa-de-centro-prumirim': LIT_L('Mesa de Centro Prumirim', 'mesa-de-centro-prumirim'),
  'lit-sofa-table-corumbau': LIT_L('Sofá Table Corumbau', 'sofa-table-corumbau'),
  'lit-sofa-table-saquarema': LIT_L('Sofá Table Saquarema', 'sofa-table-saquarema'),
  // Litoral, mesas de jantar (T-132): tamanho na derivação 205 (casa pela largura), cartão de acabamento na 211. Só a largura estica; a profundidade fica a do bloco.
  'lit-mesa-de-jantar-juquehy-laminada': LIT_L('Mesa de Jantar Juquehy Laminada', 'mesa-de-jantar-juquehy-laminada', { laminas: ['lam', 'nog'], tamanhos: [200, 220, 240], tamanhoBloco: 220, estica: { base: 2.20, braco: 0.5, rigido: 0.9 } }),
  'lit-mesa-de-jantar-juquehy-macica': LIT_L('Mesa de Jantar Juquehy Madeira Maciça', 'mesa-de-jantar-juquehy-macica', { laminas: ['lam'], tamanhos: [200, 220, 240], tamanhoBloco: 220, estica: { base: 2.20, braco: 0.5, rigido: 0.9 } }),
  'lit-mesa-de-jantar-patacho': LIT_L('Mesa de Jantar Patacho', 'mesa-de-jantar-patacho', { laminas: ['lam', 'nog'], tamanhos: [180, 200, 220, 240, 270], tamanhoBloco: 270, estica: { base: 2.68, braco: 0.3, rigido: 0.5 } }),
  'lit-mesa-de-jantar-prea': LIT_L('Mesa de Jantar Preá', 'mesa-de-jantar-prea', { laminas: ['lam'], tamanhos: [160, 180, 200, 220], tamanhoBloco: 220, estica: { base: 2.20, braco: 0.55, rigido: 0.6 } }),
  'lit-mesa-de-jantar-pipa': LIT_L('Mesa de Jantar Pipa', 'mesa-de-jantar-pipa', { laminas: ['lam', 'nog'], tamanhos: [220, 240, 270, 300, 320], tamanhoBloco: 270, estica: { base: 2.75, braco: 0.3, rigido: 0.5 } }),
  'lit-mesa-de-jantar-guaeca': LIT_L('Mesa de Jantar Guaecá', 'mesa-de-jantar-guaeca', { laminas: ['lam'], tamanhos: [220, 240, 270, 300, 320], tamanhoBloco: 240, estica: { base: 2.40, braco: 0.2, rigido: 0.6 } }),
  'lit-mesa-de-jantar-trancoso': LIT_L('Mesa de Jantar Trancoso', 'mesa-de-jantar-trancoso', { laminas: ['lam'], tamanhos: [200, 220, 240, 270], tamanhoBloco: 270, estica: { base: 2.70, braco: 0.3, rigido: 0.6 } }),
  'lit-mesa-de-jantar-ubatuba': LIT_L('Mesa de Jantar Ubatuba', 'mesa-de-jantar-ubatuba', { laminas: ['lam'], tamanhos: [220, 240, 270], tamanhoBloco: 270, estica: { base: 2.70, braco: 0.3, rigido: 0.6 } }),
  // Litoral, mesas com tamanho ambíguo pela largura: o tamanho vai pelo NOME do cartão do site (tamanhoNomes), com rótulo curto na tela (tamanhoRotulos)
  'lit-mesa-de-jantar-taipu': LIT_L('Mesa de Jantar Taipu', 'mesa-de-jantar-taipu', { laminas: ['lam'], tamanhos: [180, 180, 200, 220], tamanhoBloco: 200, estica: { base: 2.00, braco: 0.25, rigido: 0.5 }, ...LIT_T([[180, 90], [180, 100], [200, 100], [220, 110]]) }),
  'lit-mesa-de-jantar-toque-base-preta': LIT_L('Mesa de Jantar Toque Base Preta', 'mesa-de-jantar-toque-base-preta', { laminas: ['lam'], tamanhos: [160, 180, 180, 200, 220, 240], tamanhoBloco: 220, estica: { base: 2.20, braco: 0.25, rigido: 0.5 }, ...LIT_T([[160, 90], [180, 90], [180, 100], [200, 100], [220, 110], [240, 110]]) }),
  'lit-mesa-de-jantar-caraiva': LIT_L('Mesa de Jantar Caraíva Base Laminada', 'mesa-de-jantar-caraiva', { laminas: ['lam', 'nog'], tamanhos: [160, 180, 200, 220, 240], tamanhoBloco: 270, estica: { base: 2.70, braco: 0.45, rigido: 0.9 }, ...LIT_T([[160, 90], [180, 100], [200, 100], [220, 110], [240, 110]]) }),
  'lit-mesa-de-jantar-arpoador': LIT_L('Mesa de Jantar Arpoador', 'mesa-de-jantar-arpoador', { laminas: ['lam'], tamanhos: [120, 140, 160, 180, 200, 220, 240], tamanhoBloco: 180, estica: { base: 1.80, braco: 0.2, rigido: 0.4 }, ...LIT_T([[120, 90], [140, 90], [160, 90], [180, 90], [200, 100], [220, 110], [240, 110]]) }),
  // redonda: o tamanho é o diâmetro (escala em x e z); versão sem tampo giratório
  'lit-mesa-de-jantar-itacare-redonda': LIT_L('Mesa de Jantar Itacaré Redonda', 'mesa-de-jantar-itacare-redonda', { laminas: ['lam', 'nog'], tamanhos: [150, 160, 180], tamanhoBloco: 160, redonda: true, tamanhoNomes: [150, 160, 180].map(d => d + ' cm de diâmetro x 76 cm de altura'), tamanhoRotulos: [150, 160, 180].map(d => 'Ø ' + d + ' cm') }),
  // Litoral, aparador, buffet e escrivaninha com tamanho pela largura (derivação 205)
  'lit-aparador-caraiva': LIT_L('Aparador Caraíva', 'aparador-caraiva', { tamanhos: [160, 180, 200], tamanhoBloco: 200, estica: { base: 2.00, braco: 0.2, rigido: 0.5 } }),
  'lit-buffet-caioba-ratan': LIT_L('Buffet Caiobá com Ratan', 'buffet-caioba-ratan', { tamanhos: [180, 200], tamanhoBloco: 200, estica: { base: 2.00, braco: 0.1, rigido: 0.3 } }),
  'anc-cadeira-moa': ANC_P('Cadeira Moá', 'cadeira-moa', { grupoMad: 'mad' }),
  'anc-cadeira-emy': ANC_P('Cadeira Emy', 'cadeira-emy'),
  'anc-poltrona-hug': ANC_P('Poltrona Hug', 'poltrona-hug'),
  'anc-poltrona-hana': ANC_P('Poltrona Hana', 'poltrona-hana', { grupoMad: 'lam' }),
  'anc-banqueta-hellenia': ANC_P('Banqueta Hellenia', 'banqueta-hellenia', { grupoMad: 'lam' }),
  'anc-poltrona-geo': ANC_P('Poltrona Geo', 'poltrona-geo', { grupoMad: 'lam' }),
  'anc-poltrona-need': ANC_P('Poltrona Need', 'poltrona-need', { grupoMad: 'lam' }),
  'anc-poltrona-aloe': ANC_P('Poltrona Aloe', 'poltrona-aloe'),
  'anc-banqueta-revea': ANC_P('Banqueta Révea', 'banqueta-revea', { grupoMad: 'lam' }),
  'anc-poltrona-revea-media': ANC_P('Poltrona Révea Média', 'poltrona-revea-media', { grupoMad: 'lam' }),
  'anc-poltrona-assai': ANC_P('Poltrona Assaí', 'poltrona-assai'),
  'anc-poltrona-hellenia-compacta': ANC_P('Poltrona Hellenia Compacta', 'poltrona-hellenia-compacta', { grupoMad: 'lam' }),
  'anc-poltrona-moon': ANC_P('Poltrona Moon', 'poltrona-moon', { grupoMad: 'lam' }),
  'anc-poltrona-franti': ANC_P('Poltrona Franti', 'poltrona-franti', { grupoMad: 'mad' }),
  'anc-puff-veluti': ANC_P('Puff Veluti', 'puff-veluti', { grupoMad: 'lam' }),
  'anc-poltrona-stella': ANC_P('Poltrona Stella', 'poltrona-stella'),
  'anc-puff-stella': ANC_P('Puff Stella', 'puff-stella'),
  'anc-poltrona-guyra-lamina': ANC_P('Poltrona Guyrá Lâmina', 'poltrona-guyra-lamina', { grupoMad: 'lam' }),
  'anc-poltrona-guyra-estofada': ANC_P('Poltrona Guyrá Estofada', 'poltrona-guyra-estofada'),
  'anc-poltrona-andorinha': ANC_P('Poltrona Andorinha', 'poltrona-andorinha'),
  'anc-poltrona-lea': ANC_P('Poltrona Léa', 'poltrona-lea', { grupoMad: 'lam' }),
  'anc-cadeira-de-escritorio-istmo': ANC_P('Cadeira de Escritório Istmo', 'cadeira-de-escritorio-istmo'),
  'anc-puff-ginko': ANC_P('Puff Ginko', 'puff-ginko'),
  // móveis Ancezki sem tecido: só lâmina/madeira e cor do metal
  'anc-mesa-lateral-ginko': ANC_P('Mesa Lateral Ginko', 'mesa-lateral-ginko', { grupoMad: 'lam' }),
  'anc-mesa-lateral-zen': ANC_P('Mesa Lateral Zen', 'mesa-lateral-zen', { grupoMad: 'mad' }),
  'anc-mesa-lateral-luma': ANC_P('Mesa Lateral Luma', 'mesa-lateral-luma', { grupoMad: 'mad' }),
  'anc-carrinho-bar-aruna': ANC_P('Carrinho Bar Aruna', 'carrinho-bar-aruna', { grupoMad: 'lam' }),
  'anc-luminaria-pax': ANC_P('Luminária de Chão Pax', 'luminaria-pax', { grupoMad: 'lam' }),
  // Modelo do anúncio (derivação 212): pé inox ou pé pintado (cor na "laca ou pintura")
  // mesas Porte: um bloco por medida (glbTam, na ordem dos cartões de tamanho do anúncio); bandeja em lâmina, estrutura em inox fixo
  'anc-mesa-lateral-porte': ANC_P('Mesa Lateral Porte', 'mesa-lateral-porte-50', { grupoMad: 'lam', ...ANC_PORTE, tamanhos: [30, 30, 50, 60], tamanhoBloco: 50, glbTam: [55, 65, 50, 60].map(a => 'anc/modelos/mesa-lateral-porte-' + a + '.glb'), tamanhoNomes: [[30, 55], [30, 65], [50, 50], [60, 60]].map(([d, a]) => d + ' cm x ' + a + ' cm x ' + d + ' cm (L x A x P)'), tamanhoRotulos: [[30, 55], [30, 65], [50, 50], [60, 60]].map(([d, a]) => 'Ø ' + d + ' × ' + a + ' cm') }),
  'anc-mesa-de-centro-porte': ANC_P('Mesa de Centro Porte', 'mesa-de-centro-porte-60', { grupoMad: 'lam', ...ANC_PORTE, tamanhos: [60, 80], tamanhoBloco: 60, glbTam: [60, 80].map(d => 'anc/modelos/mesa-de-centro-porte-' + d + '.glb'), tamanhoNomes: [[60, 25], [80, 30]].map(([d, a]) => d + ' cm x ' + a + ' cm x ' + d + ' cm (L x A x P)'), tamanhoRotulos: [[60, 25], [80, 30]].map(([d, a]) => 'Ø ' + d + ' × ' + a + ' cm') }),
  // Gole: toda em metal (segue a cor do metal) com tampo espelhado; o bloco de 60 não traz o espelho, então o de 60 é o de 50 ampliado 1,2x
  'anc-mesa-lateral-gole': ANC_P('Mesa Lateral Gole', 'mesa-lateral-gole-50', { tituloMetal: 'Acabamento', artigoMetal: 'o acabamento', modelos: [{ linha: 'Inox', nome: 'Inox', cor: '#C2C4C6' }, { linha: 'Inox metalizado', usa: 'metal' }], tamanhos: [50, 60], tamanhoBloco: 50, glbTam: [50, 60].map(d => 'anc/modelos/mesa-lateral-gole-' + d + '.glb'), tamanhoNomes: [50, 60].map(d => d + ' cm x ' + d + ' cm x ' + d + ' cm (L x A x P)'), tamanhoRotulos: [50, 60].map(d => 'Ø ' + d + ' × ' + d + ' cm') }),
  // Gio: bandeja inteira no "revestimento da bandeja" (lista própria do anúncio; CM-172 fica fora do 3D, sem amostra), costura clara fixa, pé pelo Modelo (inox / metalizado / pintado)
  'anc-mesa-lateral-gio': ANC_P('Mesa Lateral Gio', 'mesa-lateral-gio-50', { ...ANC_GIO, tamanhos: [50, 60], tamanhoBloco: 50, glbTam: [50, 60].map(d => 'anc/modelos/mesa-lateral-gio-' + d + '.glb'), tamanhoNomes: [50, 60].map(d => d + ' cm x ' + d + ' cm x ' + d + ' cm (L x A x P)'), tamanhoRotulos: [50, 60].map(d => 'Ø ' + d + ' × ' + d + ' cm') }),
  'anc-mesa-de-centro-gio': ANC_P('Mesa de Centro Gio', 'mesa-de-centro-gio-60', { ...ANC_GIO, tamanhos: [60, 80], tamanhoBloco: 60, glbTam: [60, 80].map(d => 'anc/modelos/mesa-de-centro-gio-' + d + '.glb'), tamanhoNomes: [[60, 25], [80, 30]].map(([d, a]) => d + ' cm x ' + a + ' cm x ' + d + ' cm (L x A x P)'), tamanhoRotulos: [[60, 25], [80, 30]].map(([d, a]) => 'Ø ' + d + ' × ' + a + ' cm') }),
  // Franci: tampo em lâmina ou mármore conforme o Modelo (derivação 212, vai como "linha"); base na cor do metal. O bloco de 50 é o de 60 reduzido (o de 50 traz o tampo sem espessura)
  'anc-mesa-lateral-franci': ANC_P('Mesa Lateral Franci', 'mesa-lateral-franci-50', { grupoMad: 'tampo', linhaDaMadeira: true, tituloMadeira: 'Tampo', artigoMadeira: 'o tampo', tamanhos: [50, 60], tamanhoBloco: 50, glbTam: [50, 60].map(d => 'anc/modelos/mesa-lateral-franci-' + d + '.glb'), tamanhoNomes: [50, 60].map(d => d + ' cm x ' + d + ' cm x ' + d + ' cm (L x A x P)'), tamanhoRotulos: [50, 60].map(d => 'Ø ' + d + ' × ' + d + ' cm') }),
  // blocos que o perfil da fábrica só tem em Collada (.dae), sem GLB
  'anc-poltrona-deva': ANC_P('Poltrona Deva', 'poltrona-deva', { grupoMad: 'lam' }),
  'anc-poltrona-alix': ANC_P('Poltrona Alix', 'poltrona-alix', { grupoMad: 'lam' }),
  'anc-poltrona-ceres': ANC_P('Poltrona Ceres', 'poltrona-ceres', { grupoMad: 'lam' }),
  'anc-poltrona-hellenia-media': ANC_P('Poltrona Hellenia Média', 'poltrona-hellenia-media', { grupoMad: 'lam' }),
  'anc-poltrona-verena': ANC_P('Poltrona Verena', 'poltrona-verena', { grupoMad: 'lam' }),
  'anc-puff-verena': ANC_P('Puff Verena', 'puff-verena', { grupoMad: 'lam', duasFaces: true }),
  'anc-poltrona-luna': ANC_P('Poltrona Luna', 'poltrona-luna', { grupoMad: 'fixa' }),   // madeira fixa (o anúncio só tem tecido e recouro); braços em recouro, cor fixa
  // blocos do perfil do Asadesign Studio (desenha as peças da Ancezki) e, na Cegonha, de um lojista da marca — o perfil da fábrica não tem
  'anc-poltrona-alma': ANC_P('Poltrona Alma', 'poltrona-alma', { grupoMad: 'lam' }),
  'anc-poltrona-verbena': ANC_P('Poltrona Verbena', 'poltrona-verbena'),   // braços e faixa das costas em recouro, cor fixa
  'anc-poltrona-zest': ANC_P('Poltrona Zest', 'poltrona-zest', { grupoMad: 'lam', duasFaces: true }),
  'anc-cadeira-de-escritorio-lince': ANC_P('Cadeira de Escritório Lince', 'cadeira-de-escritorio-lince', { grupoMad: 'lam' }),
  'anc-poltrona-cegonha': ANC_P('Poltrona Cegonha', 'poltrona-cegonha'),
  // lote 8: blocos de lojistas da marca na 3D Warehouse (Aquário Ambientes, Estar Móveis, Ye Design), cada um conferido com a foto do anúncio
  'anc-banco-carriola': ANC_P('Banco Carriola', 'banco-carriola', { grupoMad: 'lam' }),
  'anc-banco-cord-1': ANC_P('Banco Cord 1 Lugar', 'banco-cord', { grupoMad: 'mad', corCupula: '#D8CBB0', partes: { TECIDO: 'cupula' } }),   // assento em cordão cru, cor fixa
  'anc-cadeira-ion': ANC_P('Cadeira Ion', 'cadeira-ion'),
  'anc-poltrona-raizes-lamina': ANC_P('Poltrona Raízes Lâmina', 'poltrona-raizes-lamina', { grupoMad: 'lam' }),
  'anc-banqueta-raizes-lamina': ANC_P('Banqueta Raízes Lâmina', 'banqueta-raizes-lamina', { grupoMad: 'lam' }),
  'anc-cadeira-raizes-lamina': ANC_P('Cadeira Raízes Lâmina', 'cadeira-raizes-lamina', { grupoMad: 'lam' }),
  'anc-cadeira-horus-sem-braco': ANC_P('Cadeira Hórus sem Braço', 'cadeira-horus-sem-braco', { grupoMad: 'mad' }),
  'anc-cadeira-horus-com-braco': ANC_P('Cadeira Hórus com Braço', 'cadeira-horus-com-braco', { grupoMad: 'mad' }),
  'anc-cadeira-de-escritorio-ammie': ANC_P('Cadeira de Escritório Ammie', 'cadeira-de-escritorio-ammie'),
  'anc-cadeira-de-escritorio-liz': ANC_P('Cadeira de Escritório Liz', 'cadeira-de-escritorio-liz'),
  'anc-cadeira-de-escritorio-liv': ANC_P('Cadeira de Escritório Liv', 'cadeira-de-escritorio-liv'),
  'anc-cadeira-de-escritorio-veneza-presidente': ANC_P('Cadeira de Escritório Veneza Presidente', 'cadeira-de-escritorio-veneza', { partes: { ACO: 'aco' } }),
  'anc-cadeira-liz': ANC_P('Cadeira Liz', 'cadeira-liz'),
  'anc-cadeira-suzi': ANC_P('Cadeira Suzi', 'cadeira-suzi'),
  'anc-cadeira-de-escritorio-bosco-presidente': ANC_P('Cadeira de Escritório Bosco Presidente', 'cadeira-de-escritorio-bosco-presidente', { grupoMad: 'mad' }),
  'anc-cadeira-de-escritorio-bosco-diretor': ANC_P('Cadeira de Escritório Bosco Diretor', 'cadeira-de-escritorio-bosco-diretor', { grupoMad: 'mad' }),
  'anc-cadeira-de-escritorio-cedrus': ANC_P('Cadeira de Escritório Cedrus', 'cadeira-de-escritorio-cedrus', { grupoMad: 'mad', partes: { ACO: 'aco' } }),
  'anc-poltrona-bliss': ANC_P('Poltrona Bliss', 'poltrona-bliss'),
  'anc-poltrona-bliss-plus': ANC_P('Poltrona Bliss Plus', 'poltrona-bliss-plus'),
  'anc-poltrona-caja': ANC_P('Poltrona Cajá', 'poltrona-caja', { grupoMad: 'mad' }),
  'anc-poltrona-carte': ANC_P('Poltrona Carte', 'poltrona-carte', { grupoMad: 'lam' }),
  'anc-poltrona-emy': ANC_P('Poltrona Emy', 'poltrona-emy'),
  'anc-poltrona-liora': ANC_P('Poltrona Liora', 'poltrona-liora', { grupoMad: 'lam' }),
  'anc-poltrona-pariisi': ANC_P('Poltrona Pariisi', 'poltrona-pariisi', { grupoMad: 'lam' }),
  'anc-poltrona-peg': ANC_P('Poltrona Peg', 'poltrona-peg', { grupoMad: 'lam' }),
  'anc-poltrona-pequi': ANC_P('Poltrona Pequi', 'poltrona-pequi', { grupoMad: 'lam' }),
  'anc-poltrona-seiva': ANC_P('Poltrona Seiva', 'poltrona-seiva', { grupoMad: 'lam' }),
  'anc-poltrona-solar': ANC_P('Poltrona Solar', 'poltrona-solar', { grupoMad: 'lam' }),
  'anc-poltrona-sting': ANC_P('Poltrona Sting', 'poltrona-sting', { grupoMad: 'mad' }),
  'anc-poltrona-umbra': ANC_P('Poltrona Umbra', 'poltrona-umbra', { grupoMad: 'mad' }),
  'anc-poltrona-yuna': ANC_P('Poltrona Yuna', 'poltrona-yuna', { grupoMad: 'lam' }),
  'anc-mesa-lateral-tucano': ANC_P('Mesa Lateral Tucano', 'mesa-lateral-tucano', { grupoMad: 'lam' }),
  // Ramos de centro: bloco de 90; o de 110 é o mesmo ampliado no diâmetro (a ficha dá 26 cm de altura no 110 e 30 no 90). Vidro central em cor fixa
  'anc-mesa-de-centro-ramos': ANC_P('Mesa de Centro Ramos', 'mesa-de-centro-ramos', { grupoMad: 'lam', tamanhos: [90, 110], tamanhoBloco: 90, redonda: true, tamanhoNomes: ['90 cm x 30 cm x 90 cm (L x A x P)', '110 cm x 26 cm x 110 cm (L x A x P)'], tamanhoRotulos: ['Ø 90 × 30 cm', 'Ø 110 × 26 cm'] }),
  // luminárias com cúpula: cúpula em cor fixa; a "laca ou pintura" do anúncio não entra no 3D (o cliente escolhe na página)
  'anc-luminaria-aura': ANC_P('Luminária de Chão Aura', 'luminaria-aura', { grupoMad: 'lam', escala: [1.28, 1.537, 1.28] }),
  'anc-luminaria-ginko': ANC_P('Luminária de Chão Ginko', 'luminaria-ginko', { grupoMad: 'lam', corCupula: '#DCC39A', tituloMetal: 'Detalhe', artigoMetal: 'o detalhe', modelos: [{ linha: 'Detalhe metalizado', usa: 'metal' }, { linha: 'Detalhe pintado', usa: 'laca' }] }),
  'anc-luminaria-aster': ANC_P('Luminária de Chão Áster', 'luminaria-aster', { grupoMad: 'lam', tituloMetal: 'Pé', artigoMetal: 'o pé', modelos: [{ linha: 'Pé metalizado', usa: 'metal' }, { linha: 'Pé pintado', usa: 'laca' }] }),
  'anc-luminaria-ada': ANC_P('Luminária de Chão Ada', 'luminaria-ada', { grupoMad: 'lam', tituloMetal: 'Detalhe', artigoMetal: 'o detalhe', modelos: [{ linha: 'Detalhe metalizado', usa: 'metal' }, { linha: 'Detalhe pintado', usa: 'laca' }] }),
  'anc-luminaria-neg': ANC_P('Luminária de Chão Neg', 'luminaria-neg', { grupoMad: 'mad', escala: [1, 1.0625, 1], tituloMetal: 'Pé', artigoMetal: 'o pé', modelos: [{ linha: 'Pé metalizado', usa: 'metal' }, { linha: 'Pé pintado', usa: 'laca' }], corCupula: '#C9A678' }),
  'anc-mesa-de-centro-veluti': ANC_P('Mesa de Centro Veluti', 'mesa-de-centro-veluti', { grupoMad: 'lam' }),
  'lit-escrivaninha-itauna': LIT_L('Escrivaninha Itaúna', 'escrivaninha-itauna', { tamanhos: [160, 180], tamanhoBloco: 180, estica: { base: 1.80, braco: 0.25, rigido: 0.3 } }),
  'kf-bonno': { nome: 'Sofá Bonno', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/bonno.glb', partes: { '*': 'tecido', '#1': 'metal' }, tamanhos: [235, 255, 275, 295, 335], tamanhoBloco: 275, estica: { base: 2.76, braco: 0.30, rigido: 0.55 } },
  // Sofá Panna: bloco "KF. SOFA PANNA" (a72bb3c4…), 270 cm, pés de metal como nas fotos. Malhas juntadas por material:
  // #0 tecido, #1 sapatas (pretas), #2 pés (metal escolhível). O anúncio vende de 210 a 290 cm: estica o miolo, braços fixos.
  'kf-panna': { nome: 'Sofá Panna', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/panna.glb', partes: { '*': 'tecido', '#1': 'preto', '#2': 'metal' }, tamanhos: [210, 230, 250, 270, 290], tamanhoBloco: 270, estica: { base: 2.70, braco: 0.22, rigido: 0.3 } },
  // Sofá Pulso: bloco "KF. PULSO" (29122080…), 258 cm, uma malha só em tecido. O anúncio vende de 220 a 360 cm (profundidade 120 fixa):
  // estica só o miolo; as pontas arredondadas (45 cm de cada lado) e as almofadas mantêm o tamanho.
  'kf-pulso': { nome: 'Sofá Pulso', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/pulso.glb', partes: { '*': 'tecido' }, tamanhos: [220, 240, 260, 280, 300, 320, 340, 360], tamanhoBloco: 260, estica: { base: 2.58, braco: 0.45, rigido: 0.7 } },
  'kf-moss-chaise': { nome: 'Sofá Moss com Chaise Curva', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/moss-chaise.glb',
    // Bloco "KF - Sofá MOSS" (77fb8bbd…): sofá + mesinha lateral + chaise redonda, 426 cm no bloco. Confere com as fotos.
    // O anúncio vende 340 e 380 cm: encolhe só a parte reta (entre o braço e a mesinha); a chaise não muda.
    // #1 mesinha (laca escura), #6 pés (pintura do metal), #2 #7 #4 almofadas do encosto, #0 almofada solta
    partes: { 'SOFÁ MOSS_TECIDO': 'tecido', '#1': 'preto', '#6': 'metal' },
    tamanhos: [340, 380], tamanhoBloco: 380,
    estica: { base: 4.26, zona: [-1.89, 0.03], rigido: 0.7 },
    ocultaEm: { 340: ['#7'] }   // no 340 cabem duas almofadas de encosto
  },
  // Chaise Curva Moss (só a chaise redonda): tirada do mesmo bloco "KF - Sofá MOSS" — as peças com x ≥ 53 cm (base redonda, encosto curvo,
  // 4 almofadas, 4 pés). 160 × 82 × 160 cm no bloco; o anúncio vende 160 e 140 (redonda: escala igual em largura e profundidade).
  'kf-moss-chaise-curva': { nome: 'Chaise Curva Moss', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/moss-chaise-curva.glb',
    partes: { TECIDO: 'tecido', ACO: 'metal' }, tamanhos: [140, 160], tamanhoBloco: 160, redonda: true },
  'kf-base-sofa': { nome: 'Sofá Base', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/base-sofa.glb',
    // Bloco "KF - Sofá Base" (a7c6c665…): sofá curvo, 248 cm no bloco; confere com as fotos. Faces em fragmentos soltos
    // (metades complementares, como na Poltrona Base): usar todas as malhas. #21 a #24 = pés ovais laminados
    // (da frente até atrás); #8 a #15 = as 4 almofadas soltas; #4 a #7 = acabamento da frente dos braços (tecido)
    // Pés em lâmina de cinamomo (T-145, 22/11/2026): grupo 'cin' = personalização 85 (Natural, Mocca, Preto)
    grupoMad: 'cin', tituloMadeira: 'Lâmina',
    partes: { 'default_face_material': 'tecido', '#21': 'madeira', '#22': 'madeira', '#23': 'madeira', '#24': 'madeira' },
    tamanhos: [200, 220, 240, 260], tamanhoBloco: 240,
    estica: { base: 2.48, braco: 0.30, rigido: 0.6, porMalha: true }
  },
  'kf-base-a-sofa': { nome: 'Sofá Base A', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/base-sofa.glb',
    // Mesmo corpo do Sofá Base. Diferenças (fotos do anúncio): 4 pés de madeira em esfera no lugar dos pés ovais
    // e 5 almofadas (3 grandes de encosto + 2 menores viradas para dentro, junto aos braços). Pés e almofadas do
    // bloco ficam ocultos e os novos são gerados na página (extras).
    partes: { 'default_face_material': 'tecido', '#8': 'oculto', '#9': 'oculto', '#10': 'oculto', '#11': 'oculto', '#12': 'oculto', '#13': 'oculto', '#14': 'oculto', '#15': 'oculto', '#16': 'oculto',
      '#21': 'oculto', '#22': 'oculto', '#23': 'oculto', '#24': 'oculto' },
    tamanhos: [200, 220, 240, 260], tamanhoBloco: 240,
    estica: { base: 2.48, braco: 0.30, rigido: 0.6, porMalha: true },
    extras: [
      { tipo: 'esfera', papel: 'madeira', r: [0.04, 0.052, 0.04], pos: [-0.86, 0.05, 0.13] },
      { tipo: 'esfera', papel: 'madeira', r: [0.04, 0.052, 0.04], pos: [0.86, 0.05, 0.13] },
      { tipo: 'esfera', papel: 'madeira', r: [0.04, 0.052, 0.04], pos: [-0.86, 0.05, -0.42] },
      { tipo: 'esfera', papel: 'madeira', r: [0.04, 0.052, 0.04], pos: [0.86, 0.05, -0.42] },
      { tipo: 'almofada', papel: 'tecido', encolhe: true, tam: [0.58, 0.50, 0.17], rot: [-0.30, 0.10, 0], pos: [-0.60, 0.70, -0.33] },
      { tipo: 'almofada', papel: 'tecido', encolhe: true, tam: [0.58, 0.50, 0.17], rot: [-0.30, 0, 0], pos: [0, 0.70, -0.36] },
      { tipo: 'almofada', papel: 'tecido', encolhe: true, tam: [0.58, 0.50, 0.17], rot: [-0.30, -0.10, 0], pos: [0.60, 0.70, -0.33] },
      { tipo: 'almofada', papel: 'tecido', tam: [0.45, 0.45, 0.15], rot: [-0.28, 0.75, 0.10], pos: [-0.90, 0.67, -0.16] },
      { tipo: 'almofada', papel: 'tecido', tam: [0.45, 0.45, 0.15], rot: [-0.28, -0.75, -0.10], pos: [0.90, 0.67, -0.16] }
    ]
  },
  // ---------- Share (cadeiras, poltronas, banquetas e puff; chaves ser-…) ----------
  // Blocos da Warehouse da fábrica, regravados sem texturas (originais em outputs/configurador3d-cmd/originais).
  // SER_MAD = nomes de material que são madeira; o resto é tecido, salvo o que cada produto corrige em "partes".
  'ser-cadeira-tainhas': { nome: 'Cadeira Tainhas', sobre: 'Share', marca: 'ser', glb: 'ser/modelos/tainhas.glb', partes: { ...SER_MAD } },
  'ser-cadeira-bento': { nome: 'Cadeira Bento', sobre: 'Share', marca: 'ser', glb: 'ser/modelos/bento.glb', partes: { ...SER_MAD } },
  'ser-poltrona-canela': { nome: 'Poltrona Canela', sobre: 'Share', marca: 'ser', glb: 'ser/modelos/poltrona-canela.glb', partes: { ...SER_MAD } },
  'ser-poltrona-gramado': { nome: 'Poltrona Gramado', sobre: 'Share', marca: 'ser', glb: 'ser/modelos/poltrona-gramado.glb', partes: { ...SER_MAD, '#0': 'oculto', '#1': 'oculto', '#2': 'oculto', '#3': 'oculto', '#4': 'oculto', '#5': 'oculto' } },   // o bloco traz poltrona e puff: aqui só a poltrona
  'ser-puff-gramado': { nome: 'Puff Gramado', sobre: 'Share', marca: 'ser', glb: 'ser/modelos/poltrona-gramado.glb', partes: { ...SER_MAD, '#6': 'oculto', '#7': 'oculto', '#8': 'oculto', '#9': 'oculto', '#10': 'oculto', '#11': 'oculto' } },   // só o puff
  'ser-cadeira-malacara': { nome: 'Cadeira Malacara', sobre: 'Share', marca: 'ser', glb: 'ser/modelos/malacara.glb', partes: { ...SER_MAD } },
  'ser-cadeira-ivoti': { nome: 'Cadeira Ivoti', sobre: 'Share', marca: 'ser', glb: 'ser/modelos/ivoti.glb', giraY: -90, partes: { ...SER_MAD } },   // bloco modelado de lado
  'ser-cadeira-encantado': { nome: 'Cadeira Encantado', sobre: 'Share', marca: 'ser', glb: 'ser/modelos/encantado.glb', partes: { ...SER_MAD } },
  'ser-cadeira-guapore': { nome: 'Cadeira Guaporé', sobre: 'Share', marca: 'ser', glb: 'ser/modelos/guapore.glb', partes: { ...SER_MAD } },
  'ser-cadeira-caracol': { nome: 'Cadeira Caracol', sobre: 'Share', marca: 'ser', glb: 'ser/modelos/caracol.glb', partes: { ...SER_MAD } },
  'ser-cadeira-serafina': { nome: 'Cadeira Serafina', sobre: 'Share', marca: 'ser', glb: 'ser/modelos/serafina.glb', partes: { ...SER_MAD } },
  'ser-cadeira-piratini': { nome: 'Cadeira Piratini', sobre: 'Share', marca: 'ser', glb: 'ser/modelos/piratini.glb', partes: { ...SER_MAD } },
  'ser-poltrona-ronda': { nome: 'Poltrona Ronda', sobre: 'Share', marca: 'ser', glb: 'ser/modelos/poltrona-ronda.glb', partes: { ...SER_MAD, '*101': 'madeira' } },   // *101 = pés e saia de madeira
  'ser-cadeira-itaimbe': { nome: 'Cadeira Itaimbé', sobre: 'Share', marca: 'ser', glb: 'ser/modelos/itaimbe.glb', partes: { ...SER_MAD } },
  'ser-cadeira-joaneta': { nome: 'Cadeira Joaneta', sobre: 'Share', marca: 'ser', glb: ['ser/modelos/joaneta-1.glb', 'ser/modelos/joaneta-2.glb'], partes: { ...SER_MAD } },
  'ser-cadeira-canela': { nome: 'Cadeira Canela', sobre: 'Share', marca: 'ser', glb: ['ser/modelos/canela-1.glb', 'ser/modelos/canela-2.glb'], partes: { ...SER_MAD } },
  'ser-banqueta-joaneta': { nome: 'Banqueta Joaneta', sobre: 'Share', marca: 'ser', glb: ['ser/modelos/banqueta-joaneta-1.glb', 'ser/modelos/banqueta-joaneta-2.glb'], partes: { ...SER_MAD } },
  'ser-cadeira-ferradura': { nome: 'Cadeira Ferradura', sobre: 'Share', marca: 'ser', glb: 'ser/modelos/ferradura.glb', partes: { ...SER_MAD } },
  'ser-cadeira-monte-belo': { nome: 'Cadeira Monte Belo', sobre: 'Share', marca: 'ser', glb: 'ser/modelos/monte-belo.glb', partes: { ...SER_MAD } },
  'ser-cadeira-ametista': { nome: 'Cadeira Ametista', sobre: 'Share', marca: 'ser', glb: 'ser/modelos/ametista.glb', partes: { ...SER_MAD } },
  'ser-cadeira-barao': { nome: 'Cadeira Barão', sobre: 'Share', marca: 'ser', glb: 'ser/modelos/barao.glb', partes: { ...SER_MAD } },
  'ser-cadeira-cambara': { nome: 'Cadeira Cambará', sobre: 'Share', marca: 'ser', glb: ['ser/modelos/cambara-1.glb', 'ser/modelos/cambara-2.glb'], partes: { ...SER_MAD } },
  'ser-banqueta-guapore': { nome: 'Banqueta Guaporé', sobre: 'Share', marca: 'ser', glb: 'ser/modelos/banqueta-guapore.glb', partes: { ...SER_MAD } },   // o bloco traz duas banquetas; o arquivo publicado ficou só com a primeira (#0 a #14)
  'ser-cadeira-taquara': { nome: 'Cadeira Taquara', sobre: 'Share', marca: 'ser', glb: 'ser/modelos/taquara.glb', partes: { ...SER_MAD } },
  // ---------- Buriti: poltronas, pufes e chaise (blocos da Warehouse da fábrica, sem texturas, simplificados e
  // compactados em meshopt; originais em outputs/configurador3d-buriti/originais). BUR_BASE = materiais dos pés.
  'bur-poltrona-olden': { nome: 'Poltrona Olden', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/olden.glb', escala: 0.01, partes: { ...BUR_BASE } },
  'bur-poltrona-aurora': { nome: 'Poltrona Aurora', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/aurora.glb', partes: { ...BUR_BASE } },
  'bur-poltrona-lauren': { nome: 'Poltrona Lauren', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/lauren.glb', texMadeira: 'kf/madeiras/mel.jpg', partes: { ...BUR_BASE, 'Material #4': 'madeira', 'Material #2': 'madeira', 'Poliigon_FabricLeatherGenuine_9261_2K_CORONA': 'madeira' } },   // estrutura e ripas do encosto em madeira
  'bur-poltrona-vicenzo': { nome: 'Poltrona Vicenzo', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/vicenzo.glb', giraY: 180, texMadeira: 'kf/madeiras/imbuia.jpg', partes: { ...BUR_BASE, 'Material #4': 'madeira', '#0': 'oculto', '#1': 'oculto', '#2': 'oculto', '#3': 'oculto', '#4': 'oculto', '#5': 'oculto', '#6': 'oculto', '#7': 'oculto', '#8': 'oculto', '#9': 'oculto', '#10': 'oculto', '#11': 'oculto', '#12': 'oculto', '#13': 'oculto' } },   // o bloco traz sofá (#0–#13) e poltrona (#14–#25)
  'bur-poltrona-zoe': { nome: 'Poltrona Zoe', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/zoe.glb', partes: { ...BUR_BASE } },
  'bur-chaise-luna': { nome: 'Chaise Luna', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/luna-chaise.glb', partes: { ...BUR_BASE, '#1': 'oculto' } },   // o bloco traz a chaise e o pufe meia-lua (#1)
  'bur-pufe-luna-chaise': { nome: 'Pufe Luna Chaise', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/luna-chaise.glb', partes: { ...BUR_BASE, '#0': 'oculto', '#2': 'oculto', '#3': 'oculto' } },   // só o pufe meia-lua
  'bur-poltrona-melissa': { nome: 'Poltrona Melissa', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/melissa.glb', partes: { ...BUR_BASE } },
  'bur-poltrona-lucy': { nome: 'Poltrona Lucy', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/lucy.glb', partes: { ...BUR_BASE } },
  'bur-pufe-olden': { nome: 'Pufe Olden', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/pufe-olden.glb', partes: { ...BUR_BASE } },
  'bur-poltrona-luna': { nome: 'Poltrona Luna', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/luna.glb', partes: { ...BUR_BASE } },
  'bur-poltrona-donatella': { nome: 'Poltrona Donatella', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/donatella.glb', texMadeira: 'kf/madeiras/imbuia.jpg', partes: { ...BUR_BASE, 'Leather Genuine Grey': 'madeira', 'Material #2': 'madeira' } },   // estrutura e tiras do encosto
  'bur-poltrona-costela': { nome: 'Poltrona Costela', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/costela.glb', giraY: -90, texMadeira: 'kf/madeiras/imbuia.jpg', partes: { ...BUR_BASE, 'Material #207': 'madeira', '#7': 'oculto', '#8': 'oculto', '#9': 'oculto', '#10': 'oculto', '#13': 'oculto', '#30': 'oculto', '#31': 'oculto', '#32': 'oculto', '#33': 'oculto', '#34': 'oculto', '#35': 'oculto', '#36': 'oculto', '#37': 'oculto', '#48': 'oculto', '#16': 'oculto', '#49': 'oculto' } },   // o bloco traz poltrona e pufe; #207 = costelas de madeira
  'bur-pufe-costela': { nome: 'Pufe Costela', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/costela.glb', texMadeira: 'kf/madeiras/imbuia.jpg', partes: { ...BUR_BASE, 'Material #207': 'madeira', '#0': 'oculto', '#1': 'oculto', '#2': 'oculto', '#3': 'oculto', '#4': 'oculto', '#5': 'oculto', '#6': 'oculto', '#14': 'oculto', '#19': 'oculto', '#11': 'oculto', '#12': 'oculto', '#15': 'oculto', '#17': 'oculto', '#18': 'oculto', '#20': 'oculto', '#21': 'oculto', '#22': 'oculto', '#23': 'oculto', '#24': 'oculto', '#25': 'oculto', '#26': 'oculto', '#27': 'oculto', '#28': 'oculto', '#29': 'oculto', '#38': 'oculto', '#39': 'oculto', '#40': 'oculto', '#41': 'oculto', '#42': 'oculto', '#43': 'oculto', '#44': 'oculto', '#45': 'oculto', '#46': 'oculto', '#47': 'oculto' } },   // só o pufe
  'bur-poltrona-mirela': { nome: 'Poltrona Mirela', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/mirela.glb', escala: 0.01, texMadeira: 'kf/madeiras/imbuia.jpg', partes: { ...BUR_BASE, '#0': 'madeira', '#2': 'madeira' } },   // #0 estrutura, #2 travessa; #1 almofadas
  'bur-poltrona-bela': { nome: 'Poltrona Bela', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/bela.glb', escala: 0.01, texMadeira: 'kf/madeiras/mel.jpg', partes: { ...BUR_BASE, 'Material__207': 'madeira' } },   // laterais em madeira clara
  'bur-pufe-zoe': { nome: 'Pufe Zoe', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/pufe-zoe.glb', partes: { ...BUR_BASE } },
  'bur-pufe-albany': { nome: 'Pufe Albany', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/pufe-albany.glb', partes: { ...BUR_BASE } },
  'bur-pufe-target': { nome: 'Pufe Target', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/pufe-target.glb', partes: { ...BUR_BASE, '#0': 'oculto', '#1': 'oculto' } },   // o bloco traz o recamier (#0 #1) e o pufe (#2 #3)
  'bur-recamier-target': { nome: 'Recamier Target', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/pufe-target.glb', partes: { ...BUR_BASE, '#2': 'oculto', '#3': 'oculto' } },
  'bur-pufe-paleta': { nome: 'Pufe Paleta', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/pufe-paleta.glb', partes: { ...BUR_BASE } },
  // ---------- Ateliê Ipê (blocos da Warehouse da fábrica, sem texturas, compactados em meshopt;
  // originais em outputs/configurador3d-ipe/originais) ----------
  'ipe-cadeira-calice': { nome: 'Cadeira Cálice', sobre: 'Ateliê Ipê', marca: 'ipe', glb: 'ipe/modelos/calice.glb', partes: { ...IPE_BASE } },
  'ipe-cadeira-folhagem': { nome: 'Cadeira Folhagem', sobre: 'Ateliê Ipê', marca: 'ipe', glb: 'ipe/modelos/folhagem.glb', partes: { ...IPE_BASE } },
  'ipe-poltrona-bruma': { nome: 'Poltrona Bruma', sobre: 'Ateliê Ipê', marca: 'ipe', glb: 'ipe/modelos/bruma.glb', partes: { ...IPE_BASE } },
  // Demais anúncios (26/11/2026, T-160): blocos da mesma Warehouse convertidos com _anc.js (papéis TECIDO / MADEIRA / PALHA / PRETO / ACO, ~26 mil vértices).
  // Os blocos das banquetas trazem 2 ou 3 alturas lado a lado: ficou só a mais baixa. O 3º item de cada par (1) só marca quem tem tela no encosto.
  ...Object.fromEntries([['banqueta-arcada', 'Banqueta Arcada'], ['banqueta-alada', 'Banqueta Alada'], ['banqueta-malha', 'Banqueta Malha', 1], ['banqueta-enlace', 'Banqueta Enlace'], ['banqueta-moldura', 'Banqueta Moldura', 1], ['banqueta-laco', 'Banqueta Laço'],
    ['banqueta-contorno', 'Banqueta Contorno'], ['banqueta-cipo', 'Banqueta Cipó'], ['banqueta-seixo', 'Banqueta Seixo'], ['cadeira-alada', 'Cadeira Alada'], ['cadeira-enlace', 'Cadeira Enlace'], ['cadeira-sinuosa', 'Cadeira Sinuosa'], ['cadeira-afago', 'Cadeira Afago'],
    ['cadeira-trelica', 'Cadeira Treliça', 1], ['cadeira-laco', 'Cadeira Laço'], ['cadeira-veleira', 'Cadeira Veleira', 1], ['cadeira-elo', 'Cadeira Elo'], ['cadeira-cipo', 'Cadeira Cipó'], ['cadeira-cipo-estofada', 'Cadeira Cipó Estofada'], ['cadeira-seixo', 'Cadeira Seixo'],
    ['cadeira-plisse', 'Cadeira Plissê'], ['cadeira-totem', 'Cadeira Totem'], ['cadeira-arcada', 'Cadeira Arcada'], ['poltrona-repouso', 'Poltrona Repouso'], ['poltrona-regaco', 'Poltrona Regaço'], ['poltrona-esquadro', 'Poltrona Esquadro'],
    ['poltrona-cipo', 'Poltrona Cipó'], ['poltrona-orbita', 'Poltrona Órbita'], ['poltrona-tora-fixa', 'Poltrona Tora Fixa']]
    // Banqueta Cipó Estofada, Cadeira Crescente e Cadeira Aragem ficam sem 3D (a fábrica não tem o bloco; modelos montados de outro bloco foram descartados por Matheus em 26/11/2026)
    // PALHA = tela do encosto: nestes blocos a trama é geometria de verdade (fios), por isso recebe a cor lisa de palha ('forro') em vez da textura vazada
    .map(([arq, nome]) => ['ipe-' + arq, { nome, sobre: 'Ateliê Ipê', marca: 'ipe', glb: 'ipe/modelos/' + arq + '.glb', partes: { TECIDO: 'tecido', MADEIRA: 'madeira', PALHA: 'forro', PRETO: 'preto', ACO: 'aco' } }])),
  // Mesas de jantar (T-253, 21/12/2026): o bloco traz só a base; o tampo é gerado na página no tipo e na medida do anúncio.
  ...Object.fromEntries([
    IPE_MESA('oculo', 'Óculo', IPE_M8, 2.4, { altNome: 79 }),   // T-284
    IPE_MESA('tangram', 'Tangram', IPE_M8, 2.2, { cor: 'Champagne' }),
    IPE_MESA('estribo', 'Estribo', 'm180x100 m200x100 m220x105 m240x110 m270x110', 2.4),
    IPE_MESA('ogiva', 'Ogiva', 'm180x100 m200x100 m220x105 m240x110 o250x105', 2.5, { gira: true }),
    IPE_MESA('ilhos', 'Ilhós', IPE_M8, 3.0, { rigido: 0.4 }),
    IPE_MESA('garca', 'Garça', 'm180x100 m200x100 m220x105 m240x110', 2.4, { rigido: 0.5, fundoBase: 1.2 })
  ]),
  'ipe-poltrona-talhe': { nome: 'Poltrona Talhe', sobre: 'Ateliê Ipê', marca: 'ipe', glb: 'ipe/modelos/talhe.glb', partes: { ...IPE_BASE } },

  // ---------- Vindima (catálogo em vnd/catalogo.js; blocos da fábrica reduzidos em vnd/modelos/) ----------
  // Camas: o bloco traz colchão (fica, branco) e roupa de cama/travesseiros (saem: a foto do anúncio mostra só o colchão).
  // Tamanhos = largura da cama em cm, com o nome do cartão do site; o bloco vem numa medida e o miolo estica.
  // T-284: blocos prontos (papéis já nos nomes dos materiais do arquivo)
  ...Object.fromEntries((() => {
    const V4 = (arq, nome, o = {}) => ['vnd-' + arq, { nome, sobre: 'Vindima', marca: 'vnd', glb: 'vnd/modelos/' + arq + '.glb', partes: { TECIDO: 'tecido', MADEIRA: 'madeira', ACO: 'metal', PRETO: 'preto', INOX: 'aco', VIDRO: 'vidro', BRANCO: 'branco', COURO: 'couro', CUPULA: 'cupula', LACA: 'madeira', PALHA: 'palha' }, ...o }];
    const cama = (base, tams, z, zb) => ({ tamanhos: tams, tamanhoNomes: tams.length === 2 ? ['Queen', 'King'] : ['Casal', 'Queen', 'King'], tamanhoBloco: base, fundos: z, fundoBloco: zb, estica: { base: base / 100, braco: 0.25, rigido: 0.3 } });
    return [
      V4('cama-chardonnay', 'Cama Chardonnay', { madeiras: VND_JEQ, linhas: 'tecidos+telas', ...cama(168, [148, 168, 203], [214, 224, 229], 224) }),
      V4('cama-syrah', 'Cama Syrah', { laminas: ['jequitiba', 'cinamomo'], selEspecie: 'Escolha o detalhe em madeira (VND):', metaisMais: [['Cromado', '#C9CCCE']], tituloMetal: 'Cor do pé', artigoMetal: 'a cor do pé', tituloMadeira: 'Detalhe em madeira', artigoMadeira: 'o detalhe em madeira', ...cama(180, [160, 180, 215], [212, 222, 227], 222) }),
      V4('cama-grignolino', 'Cama Grignolino', { madeiras: VND_JEQ, ...cama(198, [198, 233], [208, 213], 208) }),
      V4('carrinho-de-cha-moscatel', 'Carrinho de Chá Moscatel', { laminas: VND_JCV }),
      V4('luminaria-de-chao-bonarda', 'Luminária de Chão Bonarda', { madeiras: VND_MAD, corCupula: '#F1EDE4' }),
      V4('mesa-auxiliar-cesanese', 'Mesa Auxiliar Cesanese', { laminas: ['cinamomo'], semCartaoMad: true, linhas: [['Couro legítimo', ['Dollaro Preto', 'La Paz Mel', 'La Paz Camel', 'La Paz Pinhão', 'La Paz Café', 'La Paz Esmeralda', 'Dollaro Off-white', 'Dollaro Kastanhe']]], semLinha: true, tituloTecido: 'Couro da pega ', partes: { TECIDO: 'tecido', COURO: 'tecido', MADEIRA: 'madeira', ACO: 'metal' } }),
      V4('mesa-de-centro-carmenere', 'Mesa de Centro Carménère', { madeiras: VND_JEQ, vidroCor: { 'Vidro pontilhado bronze': [0.42, 0.29, 0.18, 0.55] }, tamanhos: [78, 95, 140], tamanhoBloco: 140, tamanhoNomes: ['78 cm', '95 cm', '1,40 m'], tamanhoRotulos: ['78 × 78 cm', '95 × 95 cm', '140 × 70 cm'], glbTam: ['78', '95', '140'].map(t => 'vnd/modelos/mesa-de-centro-carmenere-' + t + '.glb') }),
      V4('mesa-de-jantar-sauvignon', 'Mesa de Jantar Sauvignon', { madeiras: VND_MAD, tamanhos: [130, 150], tamanhoBloco: 130, tamanhoNomes: ['130 cm de diâmetro', '150 cm de diâmetro'], tamanhoRotulos: ['130 cm', '150 cm'], redonda: true, tampoLaca: { cartao: 'Vidro laqueado', sel: 'Escolha a laca (VND):', abre: 'Branca', cores: { 'Branca': '#F4F3F0', 'Off-white': '#E5E2DB', 'Fendi': '#C0B4A4', 'Preta': '#272725', 'Cinza': '#BFBEBC', 'Bege': '#D8CCBE' } } }),
      V4('poltrona-verduzzo', 'Poltrona Verduzzo', { madeiras: VND_JEQ }),
      V4('recamier-bacchus', 'Recamier Bacchus', { madeiras: VND_MAD })
    ];
  })()),
  'vnd-cama-pinotage': { nome: 'Cama Pinotage', sobre: 'Vindima', marca: 'vnd', glb: 'vnd/modelos/pinotage-cama-queen.glb', madeiras: VND_JEQ,
    partes: { '*': 'madeira', 'Material #29_ca3e7883': 'tecido', 'Material #31_ca3e7883': 'branco', 'Material #30_ca3e7883': 'couro' },
    tamanhos: [180, 215], tamanhoNomes: ['Queen', 'King'], tamanhoBloco: 180, estica: { base: 1.80, braco: 0.12, porMalha: true, rigido: 0.5 } },
  'vnd-cadeira-gamay': { nome: 'Cadeira Gamay', sobre: 'Vindima', marca: 'vnd', glb: 'vnd/modelos/gamay-cadeira.glb', madeiras: VND_MAD, escala: 1.15,   // bloco menor que a peça (L 60 cm no catálogo)
    partes: { '*': 'madeira', 'Material #28_843e3a68': 'tecido', '#4': 'oculto', '#5': 'oculto', '#10': 'oculto' } },
  // bloco numa malha só: pés, base e bandeja são madeira; as almofadas do assento (y 34–42 cm), tecido
  'vnd-recamier-friulano': { nome: 'Recamier Friulano', sobre: 'Vindima', marca: 'vnd', glb: 'vnd/modelos/friulano-recamier.glb', madeiras: VND_MAD,
    partes: { '*': 'madeira' }, separa: { '*': b => b.min[1] > 0.335 && b.max[1] < 0.43 && b.tam[2] > 0.3 ? 'tecido' : 'madeira' } },
  // cabeceira em tela: as telas entram como "tecido" (linhas Tela sintética / Tela natural, como no anúncio)
  'vnd-cama-riesling': { nome: 'Cama Riesling', sobre: 'Vindima', marca: 'vnd', glb: 'vnd/modelos/riesling-cama.glb', madeiras: VND_JEQ, linhas: VND_TELAS, tituloTecido: 'Tela ',
    partes: { '*': 'madeira', '#0': 'branco', '#1': 'branco', '#2': 'branco', '#3': 'branco', '#4': 'oculto', '#5': 'oculto', '#6': 'oculto', '#7': 'oculto', '#26': 'tecido', '#27': 'tecido', '#28': 'tecido' },
    tamanhos: [96, 146, 166, 201], tamanhoNomes: VND_CAMA, tamanhoBloco: 201, estica: { base: 2.00, braco: 0.12, porMalha: true, rigido: 0.5 } },
  'vnd-cama-tannat': { nome: 'Cama Tannat', sobre: 'Vindima', marca: 'vnd', glb: 'vnd/modelos/tannat-cama.glb', madeiras: VND_MAD, linhas: 'tecidos+telas',
    partes: { '*': 'madeira', 'Tecido Cabeceira': 'tecido', 'default_face_material': 'branco', 'Lastro': 'oculto' }, regras: VND_REGRAS,
    tamanhos: [97, 147, 167, 202], tamanhoNomes: VND_CAMA, tamanhoBloco: 167, estica: { base: 1.72, braco: 0.12, porMalha: true, rigido: 0.5 } },
  'vnd-cadeira-moscato': { nome: 'Cadeira Moscato', sobre: 'Vindima', marca: 'vnd', glb: 'vnd/modelos/moscato-cadeira.glb', madeiras: VND_MAD, cartaoTela: true,
    partes: { '*': 'madeira', 'Palhinha': 'palha', '*2': 'tecido' } },
  'vnd-cama-viognier': { nome: 'Cama Viognier', sobre: 'Vindima', marca: 'vnd', glb: 'vnd/modelos/viognier-cama.glb', madeiras: VND_JEQ,
    partes: { '*': 'madeira', '#35': 'branco', '#36': 'branco', '02 - Default1': 'oculto', '*73': 'oculto' },
    tamanhos: [108, 158, 178, 213], tamanhoNomes: VND_CAMA, tamanhoBloco: 178, estica: { base: 1.78, braco: 0.14, porMalha: true, rigido: 0.5 } },
  'vnd-cama-verdicchio': { nome: 'Cama Verdicchio', sobre: 'Vindima', marca: 'vnd', glb: 'vnd/modelos/verdicchio-cama.glb', madeiras: VND_JEQ, giraY: -90,
    partes: { '*': 'madeira', '#18': 'branco', '#19': 'branco', '#20': 'oculto', '#21': 'oculto', '#26': 'oculto', '#27': 'oculto' }, regras: VND_REGRAS,
    tamanhos: [99, 149, 169, 204], tamanhoNomes: VND_CAMA, tamanhoBloco: 169, estica: { base: 1.69, braco: 0.12, porMalha: true, rigido: 0.5 } },
  // vendida só em couro soleta (personalização própria, sem linha de preço)
  'vnd-poltrona-trebbiano': { nome: 'Poltrona Trebbiano', sobre: 'Vindima', marca: 'vnd', glb: 'vnd/modelos/trebbiano-poltrona.glb', madeiras: VND_JEQ,
    linhas: [['Couro soleta', ['Caramelo', 'Café', 'Preto']]], tituloTecido: 'Couro ', semLinha: true,
    partes: { '*': 'madeira', '123_leather texture-seamless': 'tecido', 'Color M02': 'tecido' } },
  'vnd-cadeira-trebbiano': { nome: 'Cadeira Trebbiano', sobre: 'Vindima', marca: 'vnd', glb: 'vnd/modelos/trebbiano-cadeira.glb', madeiras: VND_JEQ, cartaoTela: true, giraY: -90,
    partes: { '*': 'madeira', 'VELUDO': 'tecido', 'cadeira': 'palha' } },
  'vnd-cama-teroldego': { nome: 'Cama Teroldego', sobre: 'Vindima', marca: 'vnd', glb: 'vnd/modelos/teroldego-cama.glb', madeiras: VND_JEQ, giraY: -90,
    partes: { '*': 'madeira', 'COLCHÃO': 'branco', 'Material3': 'oculto', 'Material4': 'oculto', 'Material14': 'oculto' },
    tamanhos: [98, 148, 168, 203], tamanhoNomes: VND_CAMA, tamanhoBloco: 98, estica: { base: 0.98, braco: 0.10, porMalha: true, rigido: 0.5 } },
  // ---------- Vindima, fase 2: mesas, aparadores, cômodas, luminárias (tamanho não muda no 3D: o bloco vem numa medida) ----------
  'vnd-mesa-auxiliar-glera': VND_F2('Mesa Auxiliar Glera', 'mesa-auxiliar-glera', { metal: true, laminas: VND_JCV }),
  'vnd-aparador-sagrantino': VND_F2('Aparador Sagrantino', 'aparador-sagrantino', { mais: [[/#29/, 'metal']], metal: true, laminas: VND_JCV }),
  'vnd-mesa-auxiliar-fiano': VND_F2('Mesa Auxiliar Fiano', 'mesa-auxiliar-fiano', { mais: [[/mirror/i, 'madeira']], metal: true, laminas: VND_JCV }),
  'vnd-aparador-pecorino': VND_F2('Aparador Pecorino', 'aparador-pecorino', { giraY: 90, metal: true, laminas: VND_JCV }),
  'vnd-mesa-de-centro-zinfandel': VND_F2('Mesa de Centro Zinfandel', 'mesa-de-centro-zinfandel', { mais: [[/0137_black/i, 'madeira'], [/goldenrod/i, 'metal']], metal: true, laminas: [...VND_JCV, 'laca'], ...VND_S9 }),
  'vnd-mesa-de-centro-tempranillo': VND_F2('Mesa de Centro Tempranillo', 'mesa-de-centro-tempranillo', { metal: true, laminas: VND_JCV }),
  'vnd-mesa-auxiliar-tempranillo': VND_F2('Mesa Auxiliar Tempranillo', 'mesa-auxiliar-tempranillo', { metal: true, laminas: VND_JCV }),
  'vnd-mesa-de-cabeceira-alvarinho': VND_F2('Mesa de Cabeceira Alvarinho', 'mesa-de-cabeceira-alvarinho', { giraY: 180, metal: true, laminas: [...VND_JCV, 'laca'], ...VND_S9 }),
  'vnd-mesa-auxiliar-semillon': VND_F2('Mesa Auxiliar Sémillon', 'mesa-auxiliar-semillon', { metal: true, laminas: VND_JCV }),
  'vnd-mesa-auxiliar-lambrusco': VND_F2('Mesa Auxiliar Lambrusco', 'mesa-auxiliar-lambrusco', { metal: true, laminas: VND_JCV }),
  'vnd-mesa-de-centro-pinot-com-tampo-de-espelho': VND_F2('Mesa de Centro Pinot', 'mesa-de-centro-pinot', { mais: [[/color m04/i, 'espelho']], metal: true, laminas: VND_JCV }),
  'vnd-mesa-auxiliar-pinot': VND_F2('Mesa Auxiliar Pinot', 'mesa-auxiliar-pinot', { mais: [[/color m04/i, 'espelho']], metal: true, laminas: VND_JCV }),
  'vnd-mesa-de-cabeceira-marselan': VND_F2('Mesa de Cabeceira Marselan', 'mesa-de-cabeceira-marselan', { metal: true, laminas: ['jequitiba', 'laca'] }),
  'vnd-comoda-marselan': VND_F2('Cômoda Marselan', 'comoda-marselan', { metal: true, laminas: ['jequitiba', 'carvalho', 'laca'] }),
  'vnd-mesa-de-jantar-gamay-com-tampo-macico': VND_F2('Mesa de Jantar Gamay', 'mesa-de-jantar-gamay', { laminas: ['cinamomo', 'carvalho'] }),
  'vnd-mesa-de-jantar-gamay-com-tampo-laminado': VND_F2('Mesa de Jantar Gamay', 'mesa-de-jantar-gamay', { laminas: ['cinamomo', 'carvalho'] }),
  'vnd-mesa-de-centro-sangiovese': VND_F2('Mesa de Centro Sangiovese', 'mesa-de-centro-sangiovese', { laminas: VND_JCV }),
  'vnd-mesa-de-jantar-moscato': VND_F2('Mesa de Jantar Moscato', 'mesa-de-jantar-moscato', { mais: [[/steel|resin/i, 'madeira']], laminas: ['cinamomo', 'carvalho'] }),
  'vnd-espelho-greco': VND_F2('Espelho Greco', 'espelho-greco', { giraX: 90, mais: [[/color m05/i, 'espelho']], laminas: VND_JCV }),
  'vnd-comoda-tannat': VND_F2('Cômoda Tannat', 'comoda-tannat', { mais: [[/default_face/, 'oculto']], laminas: ['cinamomo', 'carvalho'] }),
  'vnd-buffet-moscato': VND_F2('Buffet Moscato', 'buffet-moscato', { laminas: ['cinamomo', 'carvalho'], linhaTela: true }),
  'vnd-escrivaninha-albarino': VND_F2('Escrivaninha Albariño', 'escrivaninha-albarino', { madeiras: VND_JEQ }),
  'vnd-mesa-de-cabeceira-saperavi': VND_F2('Mesa de Cabeceira Saperavi', 'mesa-de-cabeceira-saperavi', { mais: [[/color m0[14]/i, 'laca']], madeiras: VND_JEQ }),
  'vnd-comoda-saperavi': VND_F2('Cômoda Saperavi', 'comoda-saperavi', { mais: [[/color m0[14]|default_face/i, 'laca']], madeiras: VND_JEQ }),
  'vnd-cristaleira-kerner': VND_F2('Cristaleira Kerner', 'cristaleira-kerner', { giraY: -90, madeiras: VND_JEQ }),
  'vnd-mesa-de-cabeceira-viognier': VND_F2('Mesa de Cabeceira Viognier', 'mesa-de-cabeceira-viognier', { giraY: 180, madeiras: VND_JEQ }),
  'vnd-mesa-de-cabeceira-verdicchio': VND_F2('Mesa de Cabeceira Verdicchio', 'mesa-de-cabeceira-verdicchio', { madeiras: VND_JEQ }),
  'vnd-comoda-verdicchio': VND_F2('Cômoda Verdicchio', 'comoda-verdicchio', { giraY: -90, madeiras: VND_JEQ }),
  'vnd-mesa-de-cabeceira-mencia': VND_F2('Mesa de Cabeceira Mencía', 'mesa-de-cabeceira-mencia', { madeiras: VND_JEQ }),
  'vnd-mesa-de-centro-negroamaro': VND_F2('Mesa de Centro Negroamaro', 'mesa-de-centro-negroamaro', { metal: true, madeiras: VND_JEQ }),
  'vnd-buffet-bual': VND_F2('Buffet Bual', 'buffet-bual', { giraY: -90, mais: [[/color m07/i, 'madeira'], [/color d07/i, 'metal']], metal: true, madeiras: VND_JEQ }),
  'vnd-mesa-de-jogos-nerello': VND_F2('Mesa de Jogos Nerello', 'mesa-de-jogos-nerello', { mais: [[/color a06/i, 'tecido'], [/color m09/i, 'oculto'], [/a-11262/i, 'aco']], madeiras: VND_JEQ, linhas: [['Feltro', ['Verde', 'Azul', 'Preto', 'Vermelho']]], prefixoTecido: 'feltro-', tituloTecido: 'Feltro ', semLinha: true }),
  'vnd-estante-freisa': VND_F2('Estante Freisa', 'estante-freisa', { giraY: 90, cartoesFixos: ['Prateleira em laca'], mais: [[/color c01/i, 'laca']], madeiras: VND_JEQ }),
  'vnd-mesa-de-cabeceira-riesling': VND_F2('Mesa de Cabeceira Riesling', 'mesa-de-cabeceira-riesling', { madeiras: VND_JEQ, linhaTela: true }),
  'vnd-mesa-de-centro-chenin': VND_F2('Mesa de Centro Chenin', 'mesa-de-centro-chenin', { recorta: { x: [-6.5, -4.5] }, mais: [[/^\*1/, 'palha']], fecha: /^\*1/, madeiras: VND_JEQ, linhaTela: true }),   // o bloco traz a prateleira em tiras; a peça real tem painel fechado de palha (Matheus, 04/12)
  'vnd-mesa-auxiliar-carmenere': VND_F2('Mesa Auxiliar Carménère', 'mesa-auxiliar-carmenere', { mais: [[/glass/i, 'madeira']], madeiras: VND_JEQ, linhaTela: true }),
  'vnd-estante-chardonnay': VND_F2('Estante Chardonnay', 'estante-chardonnay', { madeiras: VND_MAD }),
  'vnd-cabideiro-ciliegiolo': VND_F2('Cabideiro Ciliegiolo', 'cabideiro-ciliegiolo', { madeiras: VND_MAD }),
  'vnd-cabideiro-monastrell': VND_F2('Cabideiro Monastrell', 'cabideiro-monastrell', { madeiras: VND_MAD }),
  'vnd-mesa-de-centro-corvina': VND_F2('Mesa de Centro Corvina', 'mesa-de-centro-corvina', { mais: [[/#28/, 'vidro'], [/#29/, 'oculto']], madeiras: VND_MAD }),
  'vnd-aparador-parellada': VND_F2('Aparador Parellada', 'aparador-parellada', { giraY: 90, partes: { '#9': 'madeira' }, mais: [[/color (m05|d07)/i, 'metal']], metal: true, madeiras: VND_MAD }),
  'vnd-aparador-sercial': VND_F2('Aparador Sercial', 'aparador-sercial', { metal: true, madeiras: VND_MAD }),
  'vnd-luminaria-de-chao-zweigelt': VND_F2('Luminária de Chão Zweigelt', 'luminaria-de-chao-zweigelt', { partes: { '#19': 'palha', '#20': 'palha' }, mais: [[/l.mpada|lampada/i, 'oculto'], [/#58|#63/, 'palha']], madeiras: VND_MAD, linhaTela: true }),
  'vnd-luminaria-de-chao-furmint': VND_F2('Luminária de Chão Furmint', 'luminaria-de-chao-furmint', { madeiras: VND_MAD, linhaTela: true }),
  // ---------- Combinare (catálogo em cmb/catalogo.js; blocos da 3D Warehouse reduzidos em cmb/modelos/) ----------
  'cmb-poltrona-avana': CMB_P('Poltrona Ava', 'poltrona-ava'),
  'cmb-poltrona-bethara': CMB_P('Poltrona Betha', 'poltrona-betha', { metal: true }),
  'cmb-poltrona-cloara': CMB_P('Poltrona Cloe', 'poltrona-cloe'),
  'cmb-poltrona-flexara': CMB_P('Poltrona Flexa', 'poltrona-flexa', { metal: true }),
  'cmb-poltrona-florena': CMB_P('Poltrona Flora', 'poltrona-flora', { giraX: 90, giraY: 270 }),   // bloco modelado deitado
  'cmb-pufe-florena': CMB_P('Pufe Flora', 'pufe-flora'),
  'cmb-poltrona-galena': CMB_P('Poltrona Gala', 'poltrona-gala', { metal: true, recouro: true }),
  'cmb-poltrona-gavena': CMB_P('Poltrona Gaby', 'poltrona-gaby', { recorta: { z: [-0.6, 0.4] }, mais: [[/texture 2/i, 'madeira'], [/^R0,G0,B0/, 'preto']] }),
  'cmb-poltrona-jasvara': CMB_P('Poltrona Jasmin', 'poltrona-jasmin', { metal: true, recorta: { z: [0, 0.8] }, separa: { '*': b => b.max[1] < 0.36 ? 'metal' : 'tecido' } }),
  'cmb-poltrona-kairona-com-mesa-lateral': CMB_P('Poltrona Kaori com mesa lateral', 'poltrona-kaori-mesa', { metal: true }),
  'cmb-poltrona-lizara': CMB_P('Poltrona Liz', 'poltrona-liz', { metal: true, recouro: true }),
  'cmb-poltrona-lorana': CMB_P('Poltrona Lorena', 'poltrona-lorena', { recorta: { z: [-0.9, 0.1] }, separa: { '*': b => b.max[1] < 0.32 ? 'madeira' : 'tecido' } }),
  'cmb-poltrona-lucara': CMB_P('Poltrona Lucca', 'poltrona-lucca'),
  'cmb-poltrona-maisara': CMB_P('Poltrona Maísa', 'poltrona-maisa'),
  'cmb-poltrona-manira': CMB_P('Poltrona Manilla', 'poltrona-manilla', { metal: true, recorta: { x: [-3.7, -2.5] } }),
  'cmb-poltrona-marvella': CMB_P('Poltrona Marjorie', 'poltrona-marjorie', { recorta: { z: [-0.7, 0.3] }, mais: [[/^R200/, 'madeira'], [/^R0,G0,B0/, 'preto']] }),
  'cmb-poltrona-melora': CMB_P('Poltrona Melania', 'poltrona-melania', { metal: true }),
  'cmb-poltrona-oxfel': CMB_P('Poltrona Oxford', 'poltrona-oxford', { metal: true, mais: [[/material__\d+(36|38|54)$/i, 'metal']] }),
  'cmb-poltrona-parina': CMB_P('Poltrona Paris', 'poltrona-paris-puff', { recouro: true, recorta: { z: [-0.8, 0.17] } }),
  'cmb-pufe-parina': CMB_P('Pufe Paris', 'poltrona-paris-puff', { recorta: { z: [0.17, 0.8] } }),
  'cmb-poltrona-perlina': CMB_P('Poltrona Pérola', 'poltrona-perola', { metal: true }),
  'cmb-poltrona-unora': CMB_P('Poltrona Unique', 'poltrona-unique', { metal: true }),
  'cmb-poltrona-windara': CMB_P('Poltrona Wind', 'poltrona-wind'),
  'cmb-pufe-belara': CMB_P('Pufe Belt', 'pufe-belt', { metal: true, recorta: { x: [-0.25, 0.25] }, mais: [[/^G /, 'metal']] }),
  // bloco com os três tamanhos numa malha só: fica a parte mais próxima do pufe do tamanho escolhido
  'cmb-pufe-clubia-055cm': CMB_P('Pufe Club', 'pufe-club', { tamanhos: [55, 68, 105], partes: { 'Foto': 'oculto', 'default_face_material': 'oculto' },
    separa: { '*': (b, L) => { const cs = [[-0.05, 0.565], [0.76, 0.215], [-0.59, -0.315]], d = cs.map(c => Math.hypot(b.centro[0] - c[0], b.centro[2] - c[1])), perto = d.indexOf(Math.min(...d)), quer = L > 0.9 ? 2 : L > 0.6 ? 1 : 0; return perto === quer ? 'tecido' : 'oculto'; } } }),
  'cmb-pufe-hapera-048cm': CMB_P('Pufe Happy', 'pufe-happy', { metal: true, mais: [[/default_face/, 'metal']], tamanhos: [48, 63, 93], recortaTam: { 48: { x: [-1.25, -0.7] }, 63: { x: [-0.6, 0.05] }, 93: { x: [0.3, 1.25] } } }),
  'cmb-pufe-framera': CMB_P('Pufe Frame', 'poltrona-frame-puff', { metal: true, recouro: true, recorta: { z: [0.17, 0.85] } }),
  'cmb-sofa-avana-reto-1-50-m': CMB_P('Sofá Ava Reto', 'sofa-ava', { tamanhos: CMB_SOFA, recortaTam: { 150: { x: [-9.22, -7.66], z: [-0.46, 0.3] }, 180: { x: [-7.33, -5.47], z: [-0.46, 0.3] }, 210: { x: [-5.11, -2.95], z: [-0.46, 0.3] }, 230: { x: [-2.58, -0.22], z: [-0.46, 0.3] }, 260: { x: [0.07, 2.73], z: [-0.46, 0.3] }, 280: { x: [3.02, 5.87], z: [-0.46, 0.3] }, 300: { x: [6.16, 9.22], z: [-0.46, 0.3] } } }),
  'cmb-sofa-mattea-reto-1-50-m': CMB_P('Sofá Matteo Reto', 'sofa-matteo', { tamanhos: CMB_SOFA, recortaTam: { 150: { x: [-2.45, -0.9], z: [2.48, 3.52] }, 180: { x: [0.65, 2.5], z: [2.48, 3.51] }, 210: { x: [-2.75, -0.6], z: [0.53, 1.56] }, 230: { x: [0.4, 2.75], z: [0.52, 1.56] }, 260: { x: [-3, -0.35], z: [-1.38, -0.34] }, 280: { x: [0.15, 3], z: [-1.38, -0.34] }, 300: { x: [-1.58, 1.48], z: [-3.52, -2.48] } } }),
  'cmb-sofa-mezzara-reto-1-50-m': CMB_P('Sofá Mezzo Reto', 'sofa-mezzo', { tamanhos: CMB_SOFA, recortaTam: { 150: { x: [-2.88, -1.32], z: [2.02, 3.06] }, 180: { x: [-0.97, 0.89], z: [2.03, 3.06] }, 210: { x: [-2.88, -0.72], z: [0.3, 1.33] }, 230: { x: [-0.46, 1.9], z: [0.29, 1.33] }, 260: { x: [-2.88, -0.23], z: [-1.43, -0.39] }, 280: { x: [0.03, 2.88], z: [-1.43, -0.39] }, 300: { x: [-1.48, 1.58], z: [-3.06, -2.02] } } }),
  'cmb-sofa-mondara-reto-1-50-m': CMB_P('Sofá Mondo Reto', 'sofa-mondo'),
  'cmb-sofa-olvera-reto-1-50-m': CMB_P('Sofá Oliver Reto', 'sofa-oliver', { tamanhos: CMB_SOFA, recortaTam: { 150: { x: [-3.11, -1.55], z: [2.67, 3.71] }, 180: { x: [-0.83, 1.03], z: [2.67, 3.71] }, 210: { x: [-3.11, -0.95], z: [0.53, 1.57] }, 230: { x: [-0.39, 1.97], z: [0.53, 1.58] }, 260: { x: [-3.1, -0.45], z: [-1.55, -0.51] }, 280: { x: [0.25, 3.11], z: [-1.55, -0.51] }, 300: { x: [-1.65, 1.41], z: [-3.71, -2.67] } } }),
  'cmb-sofa-tamara-reto-1-50-m': CMB_P('Sofá Thomas Reto', 'sofa-thomas', { tamanhos: CMB_SOFA, recortaTam: { 150: { x: [-5.07, -3.51], z: [0.68, 1.68] }, 180: { x: [-2.53, -0.68], z: [0.68, 1.68] }, 210: { x: [0.03, 2.19], z: [0.69, 1.68] }, 230: { x: [2.68, 5.03], z: [0.68, 1.68] }, 260: { x: [-5.07, -2.41], z: [-1.68, -0.68] }, 280: { x: [-1.73, 1.13], z: [-1.68, -0.68] }, 300: { x: [2.02, 5.07], z: [-1.68, -0.68] } } }),
  // CMB-T269-INI (22/12/2026): blocos públicos da 3D Warehouse convertidos com o papel no nome do material (TECIDO, MADEIRA, PRETO)
  'cmb-poltrona-giuliara': CMB_P('Poltrona Giulia', 'poltrona-giulia', { mais: [[/^PRETO$/, 'preto']] }),
  'cmb-poltrona-senzia': CMB_P('Poltrona Senz', 'poltrona-senz'),
  'cmb-poltrona-drevia': CMB_P('Poltrona Dream', 'poltrona-dream'),
  'cmb-pufe-lunara': CMB_P('Pufe Luna', 'pufe-luna', { mais: [[/^PRETO$/, 'preto']] }),
  'cmb-pufe-serrana': CMB_P('Pufe Serra', 'pufe-serra'),
  'cmb-pufe-classena': CMB_P('Pufe Class', 'pufe-class', { mais: [[/^PRETO$/, 'preto']] }),
  // fase D (22/12/2026): poltronas novas, mesmos blocos públicos
  'cmb-poltrona-embrace': CMB_P('Poltrona Embrace', 'poltrona-embrace', { mais: [[/^PRETO$/, 'preto']] }),
  'cmb-poltrona-serena': CMB_P('Poltrona Serena', 'poltrona-serena', { metal: true, mais: [[/^ACO$/, 'metal']] }),
  'cmb-poltrona-soul': CMB_P('Poltrona Soul', 'poltrona-soul'),
  'cmb-poltrona-soft': CMB_P('Poltrona Soft', 'poltrona-soft', { metal: true, mais: [[/^ACO$/, 'metal'], [/^PRETO$/, 'preto']] }),
  'cmb-poltrona-xilo': CMB_P('Poltrona Xiló', 'poltrona-xilo'),
  'cmb-poltrona-delicata': CMB_P('Poltrona Delicata', 'poltrona-delicata'),
  'cmb-poltrona-belinha': CMB_P('Poltrona Belinha', 'poltrona-belinha'),
  'cmb-poltrona-bela': CMB_P('Poltrona Bela', 'poltrona-bela'),
  'cmb-poltrona-luna': CMB_P('Poltrona Luna', 'poltrona-luna'),
  'cmb-poltrona-ivy': CMB_P('Poltrona Ivy', 'poltrona-ivy', { metal: true, mais: [[/^ACO$/, 'metal'], [/^PRETO$/, 'preto']] }),
  // fase D, lote 2 do cadastro (22/12/2026, 3ª rodada): criados inativos; mesmos blocos públicos
  'cmb-poltrona-ceu': CMB_P('Poltrona Céu', 'poltrona-ceu', { metal: true, mais: [[/^ACO$/, 'metal'], [/^PRETO$/, 'preto']] }),
  'cmb-poltrona-olivia': CMB_P('Poltrona Olívia', 'poltrona-olivia', { metal: true, mais: [[/^ACO$/, 'metal']] }),
  'cmb-cadeira-ava': CMB_P('Cadeira Ava', 'cadeira-ava'),
  'cmb-cadeira-jasmin': CMB_P('Cadeira Jasmin', 'cadeira-jasmin'),
  'cmb-namoradeira-jasmin': CMB_P('Namoradeira Jasmin', 'namoradeira-jasmin', { metal: true, mais: [[/^ACO$/, 'metal']] }),
  'cmb-poltrona-frame': CMB_P('Poltrona Frame', 'poltrona-frame-puff', { metal: true, recouro: true, recorta: { z: [-1.2, 0.13] } }),   // mesmo bloco do Pufe Frame (poltrona + pufe), recortado na poltrona
  // 4ª e 5ª rodadas (22/12/2026): .skp do Casoca convertidos pela Warehouse da loja; um bloco por tamanho (glbTam). Todos os tamanhos do anúncio ficam em `tamanhos`, para "Usar esta configuração" não trocar a medida escolhida na página.
  // Tamanho sem bloco (arquivo da fábrica acima de 50 MB) mostra o bloco vizinho de mesma composição, sem esticar: Sharpei 320 e 340 = bloco de 300 (bipartido); Blend 210, 230 e 260 = bloco de 180 (inteiro).
  'cmb-sofa-sharena-2-bracos-1-80-m': CMB_P('Sofá Sharpei 2 Braços', 'sofa-sharpei-2b', { mais: [[/^PRETO$/, 'preto']], tamanhos: [180, 210, 230, 260, 280, 300, 320, 340], tamanhoBloco: 180, glbTam: [180, 210, 230, 260, 280, 300, 300, 300].map(w => 'cmb/modelos/sofa-sharpei-2b' + (w === 230 ? '' : '-' + w) + '.glb') }),   // 280 em diante: bipartido
  'cmb-sofa-belora-2-bracos-1-80-m': CMB_P('Sofá Blend 2 Braços', 'sofa-blend-2b', { tamanhos: [180, 210, 230, 260, 280, 300, 320, 340], tamanhoBloco: 180, glbTam: [180, 180, 180, 180, 280, 300, 320, 340].map(w => 'cmb/modelos/sofa-blend-2b' + (w === 180 ? '' : '-' + w) + '.glb') }),   // 280 em diante: bipartido
  'cmb-sofa-confera-1-80-m': CMB_P('Sofá Confy', 'sofa-confy-180', { mais: [[/^PRETO$/, 'preto']], tamanhos: [180, 210, 230, 260, 280, 300, 320, 340], tamanhoBloco: 180, glbTam: [180, 210, 230, 260, 280, 300, 320, 340].map(w => 'cmb/modelos/sofa-confy-' + w + '.glb') }),   // 280 em diante: bipartido; bloco 5 cm mais largo que o nominal, reduzido na conversão
  // CMB-T269-FIM
  // ---------- Buriti, sofás cujo bloco da fábrica é a mesma configuração do anúncio. Largura: o miolo estica entre os
  // braços (peças com menos de 50 cm, como almofadas e pés, só se deslocam). BUR_REGRAS classifica os materiais. ----------
  // T-284: o bloco da fábrica traz o sofá de 240 cm e a poltrona
  'bur-sofa-oregon': { nome: 'Sofá Óregon', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-oregon.glb', texMadeira: 'kf/madeiras/imbuia.jpg', partes: { TECIDO: 'tecido', MADEIRA: 'madeira' }, tamanhos: [180, 200, 220, 240], tamanhoNomes: [180, 200, 220, 240].map(t => t + ' cm x 90 cm x 85 cm (L x A x P)'), tamanhoRotulos: ['180 cm', '200 cm', '220 cm', '240 cm'], tamanhoBloco: 240, estica: { base: 2.40, braco: 0.25, rigido: 0.3 } },
  'bur-poltrona-oregon': { nome: 'Poltrona Óregon', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/poltrona-oregon.glb', texMadeira: 'kf/madeiras/imbuia.jpg', partes: { TECIDO: 'tecido', MADEIRA: 'madeira' } },
  'bur-sofa-sonata': { nome: 'Sofá Sonata', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-sonata.glb', texMadeira: 'kf/madeiras/imbuia.jpg', partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [200,220,240,260,280], tamanhoBloco: 280, estica: { base: 2.78, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-solace-2-modulos': { nome: 'Sofá Solace 2 Módulos', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-solace.glb', texMadeira: 'kf/madeiras/imbuia.jpg', partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [196,216,236,256,276], tamanhoBloco: 276, estica: { base: 2.84, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-sevilha': { nome: 'Sofá Sevilha', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-sevilha.glb', texMadeira: 'kf/madeiras/imbuia.jpg', partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [160,180,200,220,240,260], tamanhoBloco: 240, estica: { base: 2.4, braco: 0.2, rigido: 0.5, porMalha: true } },
  'bur-sofa-sevilha-com-chaise': { nome: 'Sofá Sevilha com Chaise', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-sevilha-chaise.glb', texMadeira: 'kf/madeiras/imbuia.jpg', inverteX: true, partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [240,270], tamanhoBloco: 270, estica: { base: 2.72, braco: 0.2, rigido: 0.5, porMalha: true } },
  'bur-sofa-pluma-linhas': { nome: 'Sofá Pluma', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-pluma.glb', texMadeira: 'kf/madeiras/imbuia.jpg', partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [180,200,220,240,260,280,300], tamanhoBloco: 280, estica: { base: 2.72, braco: 0.3, rigido: 0.5, porMalha: true } },
  'bur-sofa-naturale-linhas': { nome: 'Sofá Retrátil Naturale', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-naturale.glb', texMadeira: 'kf/madeiras/imbuia.jpg', partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [200,220,240,260,280], tamanhoBloco: 280, estica: { base: 2.82, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-hype-2-modulos': { nome: 'Sofá Retrátil Hype 2 Módulos', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-hype.glb', texMadeira: 'kf/madeiras/imbuia.jpg', inverteX: true, partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [180,200,220,240,260], tamanhoBloco: 260, estica: { base: 2.6, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-milano-2-modulos': { nome: 'Sofá Retrátil Milano 2 Módulos', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-milano.glb', texMadeira: 'kf/madeiras/imbuia.jpg', inverteX: true, partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [210,230,250,270,290], tamanhoBloco: 290, estica: { base: 2.92, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-antares-super-modulo': { nome: 'Sofá Retrátil Antares Super Módulo', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-antares.glb', texMadeira: 'kf/madeiras/imbuia.jpg', inverteX: true, partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [210,230,250,270,290], tamanhoBloco: 290, estica: { base: 2.9, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-austin-2-modulos': { nome: 'Sofá Retrátil Austin 2 Módulos', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-austin.glb', texMadeira: 'kf/madeiras/imbuia.jpg', inverteX: true, partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [190,210,230,250,270,290], tamanhoBloco: 290, estica: { base: 2.9, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-valentina-2-modulos': { nome: 'Sofá Retrátil Valentina 2 Módulos', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-valentina.glb', texMadeira: 'kf/madeiras/imbuia.jpg', inverteX: true, partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [210,230,250,270,290], tamanhoBloco: 290, estica: { base: 2.9, braco: 0.25, rigido: 0.5, porMalha: true } },
  // Cama Belluno: três tamanhos (colchão de 138, 158 e 193 cm) lado a lado no arquivo: bloco da fábrica (base de 212 cm) ajustado às medidas do desenho técnico — só o miolo estica, bordas franzidas e abas da cabeceira ficam como no bloco
  'bur-cama-belluno': { nome: 'Cama Belluno', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/cama-belluno.glb', partes: { '*': 'tecido', 'Material #74': 'branco', 'Fabric Curtain Heavy': 'roupa', 'Acrylic Opaque Black': 'preto' }, tamanhos: [138, 158, 193], tamanhoNomes: ['Para colchão de 138 cm', 'Para colchão de 158 cm', 'Para colchão de 193 cm'], tamanhoBloco: 158, recortaTam: { 138: { x: [-5.5, -2.5] }, 158: { x: [-1.5, 1.5] }, 193: { x: [2.5, 5.5] } } },
  'bur-sofa-duomo-3-modulos': { nome: 'Sofá Retrátil Duomo 3 Módulos', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-duomo.glb', escala: 0.01, texMadeira: 'kf/madeiras/imbuia.jpg', inverteX: true, partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [296,326,356,386,416], tamanhoBloco: 416, estica: { base: 4.21, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-cartago-3-modulos': { nome: 'Sofá Retrátil Cartago 3 Módulos', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-cartago.glb', texMadeira: 'kf/madeiras/imbuia.jpg', inverteX: true, partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [296,326,356,386,416], tamanhoBloco: 416, estica: { base: 4.3, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-madri-3-modulos': { nome: 'Sofá Retrátil Madri 3 Módulos', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-madri.glb', texMadeira: 'kf/madeiras/imbuia.jpg', partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [260,290,320,350,380,410], tamanhoBloco: 410, estica: { base: 4.1, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-retratil-empireo-linhas': { nome: 'Sofá Retrátil Empíreo', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-empireo.glb', texMadeira: 'kf/madeiras/imbuia.jpg', partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [274,304,314,334,364,394], tamanhoBloco: 394, estica: { base: 4.22, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-new-audax-com-summie': { nome: 'Sofá Retrátil New Audax com Summiê', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-new-audax.glb', texMadeira: 'kf/madeiras/imbuia.jpg', inverteX: true, partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [290,320,350,380,410], tamanhoBloco: 380, estica: { base: 3.94, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-freedom-3-modulos-com-chaise': { nome: 'Sofá Retrátil Freedom 3 Módulos com Chaise', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-freedom-madeira.glb', texMadeira: 'kf/madeiras/imbuia.jpg', inverteX: true, partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [287,317,347], tamanhoBloco: 347, estica: { base: 3.5, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-reboot-3-modulos': { nome: 'Sofá Reboot 3 Módulos', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-reboot.glb', texMadeira: 'kf/madeiras/imbuia.jpg', partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [320,350,380], tamanhoBloco: 350, estica: { base: 3.58, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-hush-3-modulos': { nome: 'Sofá Hush 3 Módulos', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-hush.glb', texMadeira: 'kf/madeiras/imbuia.jpg', partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [304,334,364], tamanhoBloco: 334, estica: { base: 3.42, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-vigore-3-modulos': { nome: 'Sofá Vigore 3 Módulos', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-vigore.glb', texMadeira: 'kf/madeiras/imbuia.jpg', partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [284,314,344], tamanhoBloco: 344, estica: { base: 3.52, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-vicenzo': { nome: 'Sofá Vicenzo', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/vicenzo.glb', texMadeira: 'kf/madeiras/imbuia.jpg', partes: { '*': 'tecido', 'Material #4': 'madeira', '#14': 'oculto', '#15': 'oculto', '#16': 'oculto', '#17': 'oculto', '#18': 'oculto', '#19': 'oculto', '#20': 'oculto', '#21': 'oculto', '#22': 'oculto', '#23': 'oculto', '#24': 'oculto', '#25': 'oculto' }, regras: BUR_REGRAS, tamanhos: [180,200,230,250,270], tamanhoBloco: 250, estica: { base: 2.52, braco: 0.20, rigido: 0.5, porMalha: true } },   // sofá = #0–#13 do bloco
  'bur-sofa-finale-3-modulos-com-consoles': { nome: 'Sofá Finale 3 Módulos com Consoles', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-finale.glb', texMadeira: 'kf/madeiras/imbuia.jpg', partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [310,340,370], tamanhoBloco: 310, estica: { base: 3.44, braco: 0.25, rigido: 0.5, porMalha: true, extra: 0.34 } },   // a medida do anúncio não conta os 2 consoles (34 cm)
  'bur-sofa-lumier-2-modulos-com-puf': { nome: 'Sofá Lumier 2 Módulos com Puf', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-lumier.glb', partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [175,195,215,235], tamanhoBloco: 235, estica: { base: 3.72, braco: 0.20, rigido: 0.5, porMalha: true, extra: 0.80 } },   // a medida do anúncio não conta o puf (80 cm)
  'bur-sofa-madri-de-canto': { nome: 'Sofá Retrátil Madri de Canto', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-madri-canto.glb', texMadeira: 'kf/madeiras/imbuia.jpg', partes: { '*': 'tecido' }, regras: BUR_REGRAS },
  // ---------- Buriti, sofás montados por recomposição: o bloco da fábrica traz outra configuração e aqui um módulo é
  // tirado ou repetido (recompoe; faixas em metros, no bloco centralizado). Aproximações conferidas com a foto. ----------
  'bur-sofa-madri-2-modulos': { nome: 'Sofá Retrátil Madri 2 Módulos', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-madri.glb', texMadeira: 'kf/madeiras/imbuia.jpg', recompoe: { tira: [-0.60, 0.62] }, partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [190,210,230,250,270,290], tamanhoBloco: 290, estica: { base: 2.88, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-madri-com-chaise': { nome: 'Sofá Retrátil Madri com Chaise', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-madri.glb', texMadeira: 'kf/madeiras/imbuia.jpg', inverteX: true, partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [280,300,320,340,360,380], tamanhoBloco: 380, estica: { base: 4.1, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-madri-com-chaise-4-modulos': { nome: 'Sofá Retrátil Madri com Chaise 4 Módulos', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-madri.glb', texMadeira: 'kf/madeiras/imbuia.jpg', recompoe: { repete: [-0.60, 0.62] }, inverteX: true, partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [350,380,410,440,470,500], tamanhoBloco: 500, estica: { base: 5.32, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-duomo-2-modulos': { nome: 'Sofá Retrátil Duomo 2 Módulos', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-duomo.glb', texMadeira: 'kf/madeiras/imbuia.jpg', escala: 0.01, recompoe: { tira: [-0.62, 0.62] }, inverteX: true, partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [216,236,256,276,296], tamanhoBloco: 296, estica: { base: 2.97, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-milano-3-modulos': { nome: 'Sofá Retrátil Milano 3 Módulos', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-milano.glb', texMadeira: 'kf/madeiras/imbuia.jpg', recompoe: { repete: [-1.20, 0.0] }, inverteX: true, partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [290,320,350,380,410], tamanhoBloco: 410, estica: { base: 4.12, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-antares-com-chaise': { nome: 'Sofá Retrátil Antares com Chaise', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-antares.glb', texMadeira: 'kf/madeiras/imbuia.jpg', recompoe: { repete: [-1.26, -0.02] }, partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [300,320,340,360,380], tamanhoBloco: 380, estica: { base: 4.14, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-empireo-2-modulos': { nome: 'Sofá Retrátil Empíreo 2 Módulos com Chaise', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-empireo.glb', texMadeira: 'kf/madeiras/imbuia.jpg', recompoe: { tira: [-0.62, 0.62] }, partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [200,220,240,260,280], tamanhoBloco: 280, estica: { base: 2.98, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-vigore-2-modulos': { nome: 'Sofá Vigore 2 Módulos', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-vigore.glb', texMadeira: 'kf/madeiras/imbuia.jpg', recompoe: { tira: [-0.50, 0.50] }, partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [204,224,244], tamanhoBloco: 244, estica: { base: 2.52, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-new-audax-2-modulos': { nome: 'Sofá Retrátil New Audax 2 Módulos', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-new-audax.glb', texMadeira: 'kf/madeiras/imbuia.jpg', recompoe: { tira: [-0.78, 0.30] }, inverteX: true, partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [180,200,220,240,260], tamanhoBloco: 260, estica: { base: 2.86, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-freedom-2-modulos': { nome: 'Sofá Retrátil Freedom 2 Módulos', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-freedom-madeira.glb', texMadeira: 'kf/madeiras/imbuia.jpg', inverteX: true, espelha: { corte: -0.52 },   /* fica o módulo com braço (invertido para a esquerda) e a sua cópia espelhada */ partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [208,228,248], tamanhoBloco: 248, estica: { base: 2.47, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-freedom-2-modulos-com-chaise': { nome: 'Sofá Retrátil Freedom 2 Módulos com Chaise', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-freedom-madeira.glb', texMadeira: 'kf/madeiras/imbuia.jpg', recompoe: { tira: [-0.52, 0.51] }, inverteX: true, partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [207,227,247], tamanhoBloco: 247, estica: { base: 2.47, braco: 0.25, rigido: 0.5, porMalha: true } },
  'bur-sofa-pluma-bipartido': { nome: 'Sofá Pluma Bipartido', sobre: 'Buriti', marca: 'bur', glb: 'bur/modelos/sofa-pluma.glb', texMadeira: 'kf/madeiras/imbuia.jpg',  partes: { '*': 'tecido' }, regras: BUR_REGRAS, tamanhos: [280,300], tamanhoBloco: 280, estica: { base: 2.72, braco: 0.25, rigido: 0.5, porMalha: true } },
  'kf-jades-sofa': { nome: 'Sofá Jades', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/jades-sofa.glb',
    // Bloco "KF - Sofá Jades" (b487174c…): traz um módulo com braço + um módulo chaise. O anúncio é o sofá reto de
    // 2 módulos com braço: fica só o módulo com braço (x < 0,30 m), repetido espelhado do outro lado (Matheus, 13/11/2026).
    partes: { 'SOFA DE CANTO PAGGINI_TECIDO_SOFA': 'tecido', '#8': 'metal', '#9': 'metal' },   // #8 #9 = base e pés de metal do módulo com braço
    espelha: { corte: 0.30, zMax: 0.06 },
    tamanhos: [220, 260, 300, 380, 420], tamanhoBloco: 260,
    estica: { base: 2.68, braco: 0.12, rigido: 0.45, porMalha: true } },
  'kf-aura-sofa': { nome: 'Sofá Retrátil Aura', sobre: 'KF Mobiliário', marca: 'kf', glb: ['kf/modelos/aura-sofa-1.glb', 'kf/modelos/aura-sofa-2.glb'],   // bloco de 15 MB regravado sem texturas e dividido em dois
    // Bloco "KF - AURA" (27e73a58…): 3 módulos, um assento aberto, 322 cm de braço a braço; confere com a foto.
    // #0 = rodapé (escuro); #10 = as duas almofadas soltas sobre os braços. O anúncio só tem tecido e tamanho.
    partes: { '*': 'tecido', '#0': 'preto' },
    tamanhos: [270, 300, 330, 360, 390], tamanhoBloco: 330,
    estica: { base: 3.22, braco: 0.17, rigido: 0.6 } },
  'kf-vitta-sofa': { nome: 'Sofá Retrátil Vitta', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/vitta-sofa.glb',
    // Bloco "KF - VITTA" (89de285d…): 2 módulos, assentos abertos, 250 cm; confere com a foto. O bloco traz 6 almofadas
    // soltas e a foto do anúncio mostra 2 (uma junto de cada braço): as 4 do meio ficam ocultas. #30 a #33 = pés.
    partes: { '*': 'tecido', '#0': 'oculto', '#1': 'oculto', '#2': 'oculto', '#3': 'oculto', '#18': 'oculto', '#19': 'oculto', '#28': 'oculto', '#29': 'oculto',
      '#30': 'metal', '#31': 'metal', '#32': 'metal', '#33': 'metal' },
    tamanhos: [210, 230, 250, 270, 290], tamanhoBloco: 250,
    estica: { base: 2.50, braco: 0.25, rigido: 0.6, porMalha: true } },
  'kf-alva-sofa': { nome: 'Sofá Alva', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/alva-sofa.glb',
    // Montado em 07/12/2026 (pedido de Matheus) com as peças do módulo reto do bloco "KF - Sofá Alva com Mesa" (2f718ee8…):
    // assento, base, encosto com rolo e duas almofadas. O braço foi feito a partir da caixa do encosto e a mesa lateral
    // (60 × 20 × 90, tabela KF) a partir do painel de freijó do bloco; requadro de alumínio sob o assento e a mesa.
    // Largura do anúncio = sofá + mesa de 60 cm. Só a faixa do encosto estica; alongamento de 60 cm, braço e mesa mantêm a medida.
    partes: { TECIDO: 'tecido', MADEIRA: 'madeira', ACO: 'metal' },
    // Mesa, requadros e pés são peças retas geradas aqui (retas), conforme as fotos do anúncio: tampo de madeira de 6 cm com
    // quinas vivas sobre requadro fino, quatro pés afilados próprios, separada do sofá por 1 cm; requadro do sofá só no
    // contorno (como no Portos e no Jades — Matheus, 07/12/2026), com pés nas quatro pontas.
    retasY: -0.16,   // o arquivo só tem o estofado, com a base em y = 0; as alturas abaixo são contadas do chão
    retas: [
      { papel: 'metal', caixa: [[-1.09, 0.14, 0.43], [1.09, 0.16, 0.46]] }, { papel: 'metal', caixa: [[-1.09, 0.14, -0.46], [1.09, 0.16, -0.43]] },
      { papel: 'metal', caixa: [[-1.09, 0.14, -0.43], [-1.06, 0.16, 0.43]] }, { papel: 'metal', caixa: [[1.06, 0.14, -0.43], [1.09, 0.16, 0.43]] },
      ...[[-1.075, 0.445], [-1.075, -0.445], [1.075, 0.445], [1.075, -0.445]].map(([x, z]) => ({ papel: 'metal', pe: [x, z, 0.14, 0.03, 0.018] })),
      { papel: 'madeira', caixa: [[1.1075, 0.14, -0.455], [1.7075, 0.20, 0.455]] },
      { papel: 'metal', caixa: [[1.1125, 0.125, 0.42], [1.7025, 0.14, 0.45]] }, { papel: 'metal', caixa: [[1.1125, 0.125, -0.45], [1.7025, 0.14, -0.42]] },
      { papel: 'metal', caixa: [[1.1125, 0.125, -0.42], [1.1425, 0.14, 0.42]] }, { papel: 'metal', caixa: [[1.6725, 0.125, -0.42], [1.7025, 0.14, 0.42]] },
      ...[[1.1275, 0.435], [1.1275, -0.435], [1.6875, 0.435], [1.6875, -0.435]].map(([x, z]) => ({ papel: 'metal', pe: [x, z, 0.125, 0.03, 0.018] }))
    ],
    inverteX: true,   // montado com o braço à esquerda; a foto do anúncio tem o braço à direita e a mesa à esquerda
    tamanhos: [260, 280, 300, 320, 340, 360], tamanhoBloco: 280,
    estica: { base: 2.795, zona: [-0.19, 1.17], rigido: 0.6 } },
  'kf-verona-sofa': { nome: 'Sofá Verona', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/verona-sofa.glb',
    // Bloco "KF - Sofa ALVA com Mesa 2" (81772623…; nome errado na Warehouse, é o Verona — Matheus, 13/11/2026), 276 cm.
    // Vem com o braço e a mesa em lados trocados em relação à foto do anúncio: invertido aqui. Só a parte estofada
    // estica; a mesa (59 cm) e o braço mantêm a medida.
    partes: { '*': 'tecido', '[0135_DarkGray]': 'metal', 'madeira': 'madeira' },
    inverteX: true,
    divide: { '#74': 2 },   // o bloco traz um assento inteiro; a peça real (foto) tem dois, um por módulo
    tamanhos: [257, 277, 297], tamanhoBloco: 277,
    estica: { base: 2.76, zona: [-1.21, 0.79], rigido: 0.6, porMalha: true } },
  'kf-flow-sofa': { nome: 'Sofá Flow', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/flow-poltrona.glb',
    // Não há bloco do sofá: montado a partir da Poltrona Flow (Matheus, 13/11/2026). A base estica, os braços e os pés
    // vão para as pontas, e a almofada do assento (#5) e a do encosto (#0) viram duas, como na foto do anúncio.
    partes: { 'POLTRONA FLOW_TEC': 'tecido', 'POLTRONA FLOW_MAD': 'madeira' },
    tamanhos: [185, 205, 225, 245, 265, 285], tamanhoBloco: 225,
    estica: { base: 1.20, braco: 0.30, rigido: 0.35, porMalha: true },
    duplica: { vao: 0.60, pecas: { '#5': 1.2, '#0': 1.02 } } },
  'kf-portos-sofa': {
    nome: 'Sofá Portos', sobre: 'KF Mobiliário', marca: 'kf', glb: 'kf/modelos/portos-sofa.glb',
    // bloco de 210 cm (um dos tamanhos do anúncio); Material.001 = estofado, Material.002 = pés
    partes: { 'SOFÁ MENDONZA_Material.001': 'tecido', 'SOFÁ MENDONZA_Material.002': 'metal' },
    tamanhos: [190, 210, 230, 250, 270], tamanhoBloco: 210,
    estica: { base: 2.10, braco: 0.25 }
  },
  // T-284: blocos do perfil oficial (TECIDO = assento; na Noma, a concha)
  ...Object.fromEntries([['cervo-cadeira', 'Cadeira Cervo'], ['cervo-banqueta', 'Banqueta Cervo'], ['darco-cadeira', 'Cadeira Darco'], ['noma-cadeira', 'Cadeira Noma']]
    .map(([k, nome]) => [k, { nome, sobre: 'Alma Mobília', glb: 'alma/modelos/' + k + '.glb', partes: { TECIDO: 'tecido', MADEIRA: 'madeira', PRETO: 'preto' } }])),
  'mestre-cadeira': { nome: 'Cadeira Mestre', sobre: 'Alma Mobília', glb: 'alma/modelos/mestre-cadeira.glb',
    // #0 a #3 pernas, #5 #6 travessas do assento, #7 régua de madeira sob o encosto; #4 assento e #8 faixa do encosto/braços (tecido)
    partes: { '4ba03d1a7754a6e93869e27b148a06ad1': 'madeira', '*28': 'tecido' } },
  'dragao-cadeira': { nome: 'Cadeira Dragão do Mar', sobre: 'Alma Mobília', glb: 'alma/modelos/dragao-cadeira.glb', corPreto: '#8A7E72',   // T-284. PRETO = corda do encosto, cor fixa (o anúncio não deixa escolher)
    partes: { TECIDO: 'tecido', MADEIRA: 'madeira', PRETO: 'preto' } },
  'ivo-cadeira': { nome: 'Cadeira Ivo', sobre: 'Alma Mobília', glb: 'alma/modelos/ivo-cadeira.glb',
    // sem anúncio no site em 12/11/2026. #2 estrutura; #1 assento e #3 encosto (tecido); #0 filete de metal no encosto; #4 plano solto no chão (escondido)
    partes: { '*': 'madeira', '[Suede Green]': 'tecido', '[Steel Brushed Stainless]': 'metal', 'mat0': 'oculto' } },
  'ivo-banqueta': { nome: 'Banqueta Ivo', sobre: 'Alma Mobília', glb: 'alma/modelos/ivo-banqueta.glb',
    // sem anúncio no site em 12/11/2026
    partes: { '*': 'madeira', '[Suede Green]': 'tecido', '[Steel Brushed Stainless]': 'metal', 'mat0': 'metal' } },
  'maracaja-cadeira': { nome: 'Cadeira Maracajá Assento Estofado', sobre: 'Alma Mobília', glb: 'alma/modelos/maracaja-cadeira.glb',
    // #0 estrutura; #1 assento estofado; #3 e #4 as duas faces do encosto em palha; #2 sapatas
    partes: { 'Material #79': 'madeira', 'Material #77': 'tecido', 'Material #78': 'palha', 'Material #80': 'oculto', 'Material #81': 'preto' } },
  'maracaja-banqueta': { nome: 'Banqueta Maracajá', sobre: 'Alma Mobília', glb: 'alma/modelos/maracaja-banqueta.glb',
    // sem anúncio no site em 12/11/2026
    partes: { 'Material #79': 'madeira', 'Material #77': 'tecido', 'Material #78': 'palha', 'Material #80': 'oculto', 'Material #81': 'preto' } },
  'dragao-banqueta': { nome: 'Banqueta Dragão do Mar', sobre: 'Alma Mobília', glb: 'alma/modelos/dragao-banqueta.glb',
    // sem anúncio no site em 12/11/2026 (só existe o da cadeira). #1 é a rede de corda do encosto
    partes: { 'Material #89': 'madeira', 'Material #87': 'tecido', 'Material #88': 'vivo' } },
  'ollie-cadeira': { nome: 'Cadeira Ollie', sobre: 'Alma Mobília', glb: 'alma/modelos/ollie-cadeira.glb',
    // sem anúncio no site em 12/11/2026
    partes: { 'PRETO': 'madeira', 'Fabric_Velvet_Nuts': 'tecido' } },
  'origami-cadeira': { nome: 'Cadeira Origami', sobre: 'Alma Mobília', glb: 'alma/modelos/origami-cadeira.glb',
    // #0 assento e encosto (tecido); #1 a #4 travessas e #5 pernas (madeira)
    partes: { '*1': 'tecido', '*3': 'madeira', '*': 'madeira' } },
  'origami-cadeira-palha': { nome: 'Cadeira Origami Assento em Palha', sobre: 'Alma Mobília', glb: 'alma/modelos/origami-cadeira-palha.glb',
    // #0 a #4 estrutura e quadro do assento (madeira); #5 encosto estofado; #6 tela de palha do assento
    partes: { '*': 'madeira', '*2': 'tecido', '*1': 'palha' } },
  'origami-banqueta': { nome: 'Banqueta Origami', sobre: 'Alma Mobília', glb: 'alma/modelos/origami-banqueta.glb',
    // O bloco da fábrica é o da versão em palha. No anúncio a banqueta é toda estofada:
    // #4 (quadro do assento) e #5 (tela) viram a almofada do assento; #6 encosto estofado; o resto é madeira
    partes: { '*': 'madeira', '*3': 'tecido', '*2': 'tecido', '*1': 'tecido' } },
  'cassa-cadeira': {
    nome: 'Cadeira Cassa', sobre: 'Alma Mobília', glb: 'alma/modelos/cassa-cadeira.glb',
    escala: 0.1,   // o bloco veio 10× maior (5,4 m de largura)
    corMetal: '#C8A35A',   // botões de latão atrás do encosto (foto de detalhe do anúncio)
    // #0 quadro do assento, #3 pernas (madeira); #1 assento e encosto (tecido); #2 dois botões atrás do encosto (metal)
    partes: { '*3': 'madeira', '*1': 'tecido', '*4': 'metal' }
  },
  'cassa-banqueta': {
    nome: 'Banqueta Cassa', sobre: 'Alma Mobília', glb: 'alma/modelos/cassa-banqueta.glb',
    corMetal: '#C8A35A',
    // #0 pernas, #1 quadro e travessas (madeira); #2 assento e encosto (tecido); #3 dois botões atrás do encosto (metal)
    partes: { '*': 'madeira', '*1': 'tecido', '*2': 'metal' }
  },
  'cartier-cadeira': {
    nome: 'Cadeira Cartier', sobre: 'Alma Mobília',
    glb: 'alma/modelos/cartier-cadeira.glb',
    // trama da palha: a mesma da Pivot (padrão 0,054). Matheus confirmou em 12/11/2026; não usar palhaTile aqui.
    // #2 é o aro em volta da palha do assento (o vivo); #3 palha do assento; #4 palha do encosto
    partes: { '*1': 'madeira', '#2': 'vivo', '*': 'palha', '*2': 'palha' },
    forro: ['#3'],   // na foto real o assento não é vazado: fundo liso atrás da palha
    vivoMinY: 0.475, // abaixo disso a palha entra atrás do assento
    corteY: { '#4': 0.415 },   // sobras da palha do encosto que apareciam ao lado do assento
    vivo: ['#4'],  // cordão de acabamento em volta da palha do encosto (não existe no bloco)
    // Correção do bloco: o encosto veio em arco; na peça real é um retângulo de cantos arredondados, um pouco mais largo em cima
    encostoReto: { pecas: ['#0', '#4'], yBase: 0.45, y0: 0.66, topo: 0.785, a: 0.203, n: 4.5, abre: 0.05 }
  },
  // Marcobin — chave = endereço do anúncio sem o "-marcobin"
  'mcb-banqueta-bosque': MCB_P('Banqueta Bosque', 'banqueta-bosque', MCB_T(/^8207a903/)),
  'mcb-cadeira-bosque': MCB_P('Cadeira Bosque', 'cadeira-bosque', MCB_T(/^8207a903/)),
  'mcb-banqueta-moara-encosto-estofado': MCB_P('Banqueta Moara', 'banqueta-moara'),
  'mcb-cadeira-moara-encosto-estofado': MCB_P('Cadeira Moara', 'cadeira-moara'),
  'mcb-banqueta-natura-estofada': MCB_P('Banqueta Natura Estofada', 'banqueta-natura-estofada', { metal: true, giraY: 180 }),
  'mcb-cadeira-natura-estofada': MCB_P('Cadeira Natura Estofada', 'cadeira-natura-estofada', { metal: true, giraY: 180 }),
  'mcb-banqueta-natura-palha': MCB_P('Banqueta Natura Palha', 'banqueta-natura-palha', { metal: true }),
  // T-284: Musa (encosto em palha fixa e barra dourada)
  ...Object.fromEntries([['cadeira-musa', 'Cadeira Musa'], ['banqueta-musa', 'Banqueta Musa']].map(([k, n]) => ['mcb-' + k, MCB_P(n, k, { partes: { TECIDO: 'tecido', PALHA: 'palha', PRETO: 'preto', ACO: 'aco' }, corAco: '#B08D4C' })])),
  'mcb-cadeira-natura-palha': MCB_P('Cadeira Natura Palha', 'cadeira-natura-palha', { metal: true, giraY: 180 }),
  'mcb-banqueta-nubia-giratoria': MCB_P('Banqueta Nubia Giratória', 'banqueta-nubia', MCB_T(/Material #27/)),
  'mcb-banqueta-prince-giratoria': MCB_P('Banqueta Prince Giratória', 'banqueta-prince'),
  'mcb-banqueta-sara-fixa': MCB_P('Banqueta Sara', 'banqueta-sara'),
  'mcb-banqueta-tria': MCB_P('Banqueta Tria', 'banqueta-tria', MCB_T(/^150d292c/)),
  'mcb-cadeira-tria': MCB_P('Cadeira Tria', 'cadeira-tria', MCB_T(/^6a1ac119/)),
  'mcb-cadeira-tria-com-braco': MCB_P('Cadeira Tria com braço', 'cadeira-tria-braco', MCB_T(/^6a1ac119/)),
  'mcb-cadeira-agata-encosto-estofado': MCB_P('Cadeira Ágata', 'cadeira-agata'),
  'mcb-cadeira-aida-giratoria': MCB_P('Cadeira Aida Giratória', 'cadeira-aida-giratoria'),
  'mcb-cadeira-anne-fixa': MCB_P('Cadeira Anne', 'cadeira-anne-fixa'),
  'mcb-cadeira-anne-giratoria': MCB_P('Cadeira Anne Giratória', 'cadeira-anne-giratoria'),
  'mcb-cadeira-atenas-com-braco': MCB_P('Cadeira Atenas com braço', 'cadeira-atenas'),
  'mcb-cadeira-laura-encosto-estofado': MCB_P('Cadeira Laura', 'cadeira-laura'),
  'mcb-cadeira-laura-com-braco-encosto-estofado': MCB_P('Cadeira Laura com braço', 'cadeira-laura-braco'),
  'mcb-cadeira-quaddra': MCB_P('Cadeira Quaddra', 'cadeira-quaddra'),
  'mcb-cadeira-quaddra-com-braco': MCB_P('Cadeira Quaddra com braço', 'cadeira-quaddra-braco'),
  'mcb-cadeira-sofia-giratoria': MCB_P('Cadeira Sofia Giratória', 'cadeira-sofia'),
  'mcb-poltrona-galho': MCB_P('Poltrona Galho', 'poltrona-galho', { giraY: 180 }),
  'mcb-poltrona-oasis': MCB_P('Poltrona Oasis', 'poltrona-oasis', { ...MCB_T(/^x3gpl_default$/), giraY: 180 }),
  'mcb-poltrona-oca': MCB_P('Poltrona Oca', 'poltrona-oca', MCB_T(/^835c9db6/)),
  'mcb-puff-oasis': MCB_P('Puff Oasis', 'puff-oasis'),
  'mcb-bistro-doha-tampo-em-lamina-de-madeira': MCB_P('Bistrô Doha', 'bistro-doha'),
  'mcb-bistro-doha-tampo-em-vidro': MCB_P('Bistrô Doha tampo em vidro', 'bistro-doha', { separa: { 'Madeira': b => b.min[1] > 0.98 ? 'laca' : 'madeira' } }),
  'mcb-mesa-de-centro-jaspe': MCB_P('Mesa de Centro Jaspe', 'mesa-centro-jaspe'),
  'zom-mesa-de-jantar-alpendre': ZOM_P('Mesa de Jantar Alpendre', 'mesa-de-jantar-alpendre', { escala: [1, 0.9657, 1], tamanhos: [220, 240, 260, 274, 300, 320, 350, 400], tamanhoBloco: 240, fundos: [110, 120, 120, 120, 120, 120, 120, 120], tamanhoRotulos: ['220 × 110 cm', '240 × 120 cm', '260 × 120 cm', '274 × 120 cm', '300 × 120 cm', '320 × 120 cm', '350 × 120 cm', '400 × 120 cm'], estica: { base: 2.40, braco: 0.02, rigido: 0.3 }, tampoGerado: { esp: 0.084, labio: 0.008, bisel: [0.0075, 0.013], recuo: 0.254, placa: [0.008, 0.004] } }),
  'zom-mesa-de-jantar-beiral': ZOM_P('Mesa de Jantar Beiral', 'mesa-de-jantar-beiral', { ...ZOM_T7, tamanhoBloco: 240, estica: { base: 2.40, braco: 0.02, rigido: 0.0001 }, tampoGerado: { esp: 0.058, ...ZOM_FINA }, zx: { formatos: ['Retangular', 'Modelado', 'Ovalizado'], formato: 'Retangular', bordas: true, canto: true } }),
  'zom-mesa-de-jantar-soleira': ZOM_P('Mesa de Jantar Soleira', 'mesa-de-jantar-soleira', { ...ZOM_T7, veioEmPe: true, tamanhoBloco: 240, estica: { base: 2.40, braco: 0.02, rigido: 0.0001 }, tampoGerado: { esp: 0.058, ...ZOM_FINA }, facetado: false, zx: { formatos: ['Retangular', 'Modelado', 'Ovalizado'], formato: 'Ovalizado', abre: 'madeira', bordas: true, canto: true } }),
  'zom-mesa-de-jantar-varanda': ZOM_P('Mesa de Jantar Varanda', 'mesa-de-jantar-varanda', { ...ZOM_T9, escala: [1, 1.0326, 1], tamanhoBloco: 240, estica: { base: 2.47, braco: 0.02, rigido: 0.6 }, tampoGerado: { esp: 0.072, ...ZOM_FINA }, zx: { formatos: ['Retangular', 'Modelado', 'Ovalizado'], formato: 'Modelado', abre: 'madeira' } }),
  'zom-mesa-de-jantar-quintal': ZOM_P('Mesa de Jantar Quintal', 'mesa-de-jantar-quintal', { ...ZOM_T9, escala: [1, 0.9763, 1], tamanhoBloco: 260, estica: { base: 2.60, braco: 0.02, rigido: 0.6 }, tampoGerado: { esp: 0.07, ...ZOM_FINA }, zx: { formato: 'Modelado' } }),
  ...ZOM_39,
  // MDL-INI
  'mdl-abajur-parelha': MDL_P('Abajur Parelha', { glb: 'mdl/modelos/abajur-parelha.glb', madeiras: ['Castanho', 'Nogueira', 'Preto'], metais: ['Dourado', 'Preto'], partes: { ACO: 'metal' } }),   // 51 × 13 × 53 cm
  'mdl-mesa-lateral-quaresmeira': MDL_P('Mesa Lateral Quaresmeira', { veioBase: 1, madeiras: ['Castanho', 'Nogueira', 'Preto'], tamanhos: [55, 60, 65], tamanhoBloco: 55, tamanhoNomes: ['Altura 55 cm', 'Altura 60 cm', 'Altura 65 cm'], glbTam: [55, 60, 65].map(h => 'mdl/modelos/mesa-quaresmeira-' + h + '.glb'), ...MDL_VID }),   // 31 cm de diâmetro
  'mdl-pendente-ciranda': MDL_P('Pendente Ciranda', { pendente: true, cilindro: true, corPreto: '#85776A', madeiras: ['Castanho', 'Nogueira'], tecidoFixo: true, linhas: [['Tecido', ['Linho da cúpula']]], ...MDL_T('pendente-ciranda-', [60, 90, 120], d => d + ' cm de diâmetro') }),   // cúpula de 35, 50 e 65 cm de altura; o cabo é ilustrativo
  // lote, bloco A1
  'mdl-luminaria-de-piso-cruzeiro': MDL_L('Luminária de Piso Cruzeiro', 'luminaria-de-piso-cruzeiro', ['Castanho', 'Imbuia', 'Nogueira', 'Preto'], [80, 83, 84, 88], { tecAbre: 'Linho Cru 83' }),   // 50 × 50 × 170 cm
  'mdl-luminaria-de-piso-plenilunio': MDL_L('Luminária de Piso Plenilúnio', 'luminaria-de-piso-plenilunio', ['Castanho', 'Imbuia', 'Nogueira', 'Preto'], null, { metais: ['Champagne', 'Dourado', 'Preto'] }),   // 40 × 40 × 170 cm
  'mdl-luminaria-de-piso-palmeira': MDL_L('Luminária de Piso Palmeira', 'luminaria-de-piso-palmeira', ['Castanho', 'Nogueira'], [83, 84, 88, 89]),   // 21 × 21 × 151 cm
  'mdl-luminaria-de-piso-bem-te-vi': MDL_L('Luminária de Piso Bem-te-vi', 'luminaria-de-piso-bem-te-vi', ['Castanho', 'Nogueira'], null, { metais: ['Champagne', 'Dourado', 'Preto'] }),   // 18 × 36 × 168 cm
  'mdl-luminaria-de-piso-manaca': MDL_L('Luminária de Piso Manacá', 'luminaria-de-piso-manaca', ['Castanho', 'Nogueira'], [83, 88, 89]),   // 38 × 38 × 175 cm
  'mdl-luminaria-de-piso-parelha': MDL_L('Luminária de Piso Parelha', 'luminaria-de-piso-parelha', ['Castanho', 'Preto'], [93, 97], { metais: ['Dourado', 'Preto'] }),   // 51 × 20 × 156 cm
  'mdl-abajur-plenilunio': MDL_L('Abajur Plenilúnio', 'abajur-plenilunio', ['Castanho', 'Imbuia', 'Nogueira']),   // 20 × 20 × 44 cm
  'mdl-abajur-manaca': MDL_L('Abajur Manacá', 'abajur-manaca', ['Castanho', 'Imbuia', 'Nogueira'], [83, 88, 89]),   // 38 × 38 × 98 cm
  'mdl-abajur-umbela': MDL_L('Abajur Umbela', null, ['Castanho', 'Imbuia', 'Nogueira'], null, MDL_T('abajur-umbela-', [23, 31], h => 'Altura ' + h + ' cm')),   // 20 cm de diâmetro
  'mdl-pendente-tonel': MDL_L('Pendente Tonel', null, ['Castanho', 'Imbuia', 'Nogueira'], null, { pendente: true, cilindroMad: true, corAco: '#C9C9C6', ...MDL_T('pendente-tonel-', [53, 65], d => d + ' cm de diâmetro') }),   // cúpula de 25 cm de altura; o cabo é ilustrativo
  // lote, blocos A2 e A3
  'mdl-luminaria-de-piso-veleiro': MDL_L('Luminária de Piso Veleiro', null, MDL_3, null, { cilindroMad: true, ...MDL_V('luminaria-de-piso-veleiro-', [['Cúpula de tecido', 'Tecido', 'tecido', 'Escolha o tecido da cúpula (MDL):', [80, 83, 84, 88, 89], 83], ['Cúpula de madeira', 'Madeira', 'madeira'], ['Cúpula em tela sintética', 'Tela sintética', 'tela', '', [87]], ['Cúpula em MDF e tecido', 'MDF e tecido', 'mdf', 'Escolha o tecido da cúpula em MDF (MDF2):', [93, 97]]]) }),   // 65 cm de diâmetro, 175 cm (madeira: 170)
  'mdl-abajur-morro': MDL_L('Abajur Morro', null, MDL_4, null, MDL_V('abajur-morro-', [['Cúpula de tecido', 'Tecido', 'tecido', 'Escolha o tecido da cúpula (MDL):', [80, 83, 84, 88, 89], 83], ['Cúpula em MDF e tecido', 'MDF e tecido', 'mdf', 'Escolha o tecido da cúpula em MDF (MDL):', [93, 94]], ['Cúpula em tela sintética', 'Tela sintética', 'tela', '', [87]]])),   // 30 × 50 (tecido) e 32 × 53 cm
  'mdl-luminaria-de-piso-acorde': MDL_L('Luminária de Piso Acorde', 'luminaria-de-piso-acorde', ['Castanho', 'Preto'], null, { metais: ['Champagne', 'Preto'] }),   // 32 × 32 × 164 cm
  'mdl-luminaria-de-piso-neblina': MDL_L('Luminária de Piso Neblina', 'luminaria-de-piso-neblina', MDL_BM, null, MDL_BASE),   // 30 × 30 × 150 cm
  'mdl-abajur-vigia': MDL_L('Abajur Vigia', 'abajur-vigia', MDL_BM, null, MDL_BASE),   // 15 cm de base, 42 cm de altura
  'mdl-garrafa-decorativa-adega-baixa': MDL_L('Garrafa Decorativa Adega Baixa', 'garrafa-decorativa-adega-baixa', ['Castanho'], null, { soVer: true, texMadeira: 'mdl/madeiras/natural.jpg', vidroClaro: [0.80, 0.80, 0.79, 0.16] }),   // 14 × 30 cm
  'mdl-vaso-olaria-trapezio': MDL_L('Vaso Olaria Trapézio', 'vaso-olaria-trapezio', ['Castanho', 'Nogueira'], null, MDL_VM), 'mdl-vaso-olaria-bojo': MDL_L('Vaso Olaria Bojo', 'vaso-olaria-bojo', ['Castanho', 'Nogueira'], null, MDL_VM), 'mdl-vaso-olaria-solitario': MDL_L('Vaso Olaria Solitário', 'vaso-olaria-solitario', ['Castanho', 'Nogueira'], null, MDL_VM),
  'mdl-mesa-lateral-chapadao': MDL_L('Mesa Lateral Chapadão', null, ['Castanho', 'Nogueira'], null, { metais: ['Champagne', 'Dourado', 'Preto'], ...MDL_CA, ...MDL_T('mesa-lateral-chapadao-', [60, 65], h => 'Altura ' + h + ' cm') }),   // 40 cm de diâmetro
  'mdl-pendente-telheiro': MDL_L('Pendente Telheiro', 'pendente-telheiro', MDL_4, [87], { telaAlfa: 1, luzTecido: true, pendente: true, tecidoFixo: true }),   // 120 × 59 × 10 cm
  'mdl-pendente-tubinho': MDL_L('Pendente Tubinho', 'pendente-tubinho', ['Castanho'], [87], { telaAlfa: 0.88, pendente: true, tecidoFixo: true, soVer: true }),   // 15 × 20 cm
  'mdl-lustre-enxame': MDL_L('Lustre Enxame', 'lustre-enxame', ['Castanho'], [87], { telaAlfa: 0.88, pendente: true, tecidoFixo: true, soVer: true, corAco: '#C9B9A6' }),   // 160 cm de diâmetro
  'mdl-pendente-zabumba': MDL_L('Pendente Zabumba', null, MDL_4, [87], { pendente: true, tecidoFixo: true, cilindroMad: true, ...MDL_T('pendente-zabumba-', [32, 42, 65], d => d + ' cm de diâmetro') }),   // cúpula de 56, 65 e 51 cm de altura
  'mdl-pendente-travessa': MDL_L('Pendente Travessa', 'pendente-travessa', MDL_4, null, { pendente: true, corAco: '#C9C9C6' }),   // 130 × 6,5 × 7 cm
  'mdl-pendente-coreto': MDL_L('Pendente Coreto', 'pendente-coreto', ['Castanho', 'Nogueira'], null, { pendente: true, tecidoFixo: true, corPreto: '#85776A', linhas: [['Tecido', ['Linho da cúpula']]] }),   // 90 × 27 cm
  'mdl-pendente-pandeiro': MDL_L('Pendente Pandeiro', 'pendente-pandeiro', ['Castanho', 'Nogueira'], [92, 93], { pendente: true, tecAbre: 'Linho Square 93' }),   // 121 × 60 × 25 cm
  'mdl-lustre-quermesse': MDL_L('Lustre Quermesse', 'lustre-quermesse', ['Castanho', 'Imbuia', 'Preto'], [80, 83], { pendente: true, tecAbre: 'Linho Cru 83' }),   // 70 cm de diâmetro
  'mdl-abajur-garimpo': MDL_L('Abajur Garimpo', 'abajur-garimpo', ['Castanho'], null, { soVer: true, corPreto: '#96430F', vidroClaro: [0.80, 0.79, 0.77, 0.13] }),   // 30 × 47 cm
  // lote, grupo B
  'mdl-abajur-chuvisco': MDL_L('Abajur Chuvisco', null, MDL_3, null, MDL_T('abajur-chuvisco-', [26, 36], h => 'Altura ' + h + ' cm')),   // 21 e 31 cm de diâmetro
  'mdl-pendente-barcaca': MDL_L('Pendente Barcaça', null, MDL_4, [87], { telaAlfa: 0.88, pendente: true, tecidoFixo: true, ...MDL_T('pendente-barcaca-', [46, 105], d => d + ' cm de comprimento') }),   // 46 × 16,5 × 25 e 105 × 25 × 32 cm
  'mdl-pendente-tamborim': MDL_L('Pendente Tamborim', null, ['Castanho'], null, { pendente: true, cilindroMad: true, ...MDL_V('pendente-tamborim-', [...[32, 40, 53, 65].map(d => [['Cúpula em tela sintética', d + ' cm de diâmetro'], d + ' cm, tela sintética', 'tela-' + d, '', [87]]), ...[40, 53, 65].map(d => [['Cúpula em MDF e tecido', d + ' cm de diâmetro'], d + ' cm, MDF e tecido', 'mdf-' + d, '', [94]])], 'Tamanho e cúpula') }),   // cúpula de 25, 28 (MDF: 25), 32 e 39 cm de altura
  'mdl-lustre-carreiro': MDL_L('Lustre Carreiro', null, ['Castanho'], null, { pendente: true, texMadeira: 'mdl/madeiras/nogueira.jpg', corPreto: '#673F2A', ...MDL_T('lustre-carreiro-', [3, 5], n => n + ' lâmpadas') }),   // 85 e 115 cm de diâmetro
  'mdl-pendente-badalo': MDL_L('Pendente Badalo', null, ['Castanho'], null, { pendente: true, metais: ['Cobre', 'Dourado', 'Preto'], corCupula: '#8C827A', vidroClaro: [0.80, 0.80, 0.79, 0.16], ...MDL_T('pendente-badalo-', [20, 21, 30, 31], d => (d - d % 10) + ' cm de diâmetro' + (d % 10 ? ', cabo de 4 m' : '')), glbTam: [20, 20, 30, 30].map(d => 'mdl/modelos/pendente-badalo-' + d + '.glb') }),   // o cabo é ilustrativo nas quatro versões
  'mdl-pendente-chapeu': MDL_L('Pendente Chapéu', null, ['Castanho'], null, { pendente: true, metais: ['Branco', 'Cobre', 'Preto', 'Titânio'], corCupula: '#ECEAE5', caboMetal: { Preto: '#161514' }, texMadeira: 'mdl/madeiras/natural.jpg', ...MDL_T('pendente-chapeu-', [30, 45], d => (d === 45 ? '45,5' : d) + ' cm de diâmetro') }),   // 14 e 17 cm de altura
  // lote, grupo C (bloco ajustado à medida do anúncio)
  'mdl-luminaria-de-piso-lampiao': MDL_L('Luminária de Piso Lampião', 'luminaria-de-piso-lampiao', ['Castanho'], null, { soVer: true }),   // 37 × 37 × 145 cm
  'mdl-luminaria-de-piso-campanario': MDL_L('Luminária de Piso Campanário', 'luminaria-de-piso-campanario', ['Castanho', 'Nogueira'], null, { tecidoFixo: true, corPreto: '#B7A083', linhas: [['Tecido', ['Linho da cúpula']]] }),   // 60 × 184 cm
  'mdl-abajur-campanario': MDL_L('Abajur Campanário', 'abajur-campanario', ['Castanho', 'Nogueira'], null, { tecidoFixo: true, corPreto: '#B7A083', linhas: [['Tecido', ['Linho da cúpula']]] }),   // 60 × 85 cm
  'mdl-luminaria-de-piso-palmito': MDL_L('Luminária de Piso Palmito', 'luminaria-de-piso-palmito', ['Castanho'], [93, 94, 97], { tecAbre: 'Bouclê Natural 94' }),   // 31 × 145 cm
  'mdl-abajur-arquipelago': MDL_L('Abajur Arquipélago', null, MDL_4, null, MDL_V('abajur-arquipelago-', [['Cúpula de tecido', 'Tecido', 'tecido', 'Escolha o tecido da cúpula (MDT4):', [83, 84, 88, 89]], ['Cúpula em tela sintética', 'Tela sintética', 'tela', '', [87]], ['Cúpula em MDF e tecido', 'MDF e tecido', 'mdf', 'Escolha o tecido da cúpula em MDF (MDF3):', [93, 94, 97]]])),   // 46 × 17 × 38 cm
  'mdl-mesa-lateral-bau': MDL_L('Mesa Lateral Baú', null, ['Castanho', 'Nogueira', 'Preto'], null, { ...MDL_T('mesa-lateral-bau-', [51, 61], h => 'Altura ' + h + ' cm'), ...MDL_VID }),   // 40 cm de diâmetro
  'mdl-pendente-correnteza': MDL_L('Pendente Correnteza', null, MDL_4, null, { telaAlfa: 0.88, pendente: true, ...MDL_V('pendente-correnteza-', [['Cúpula em MDF e tecido', 'MDF e tecido', 'mdf', 'Escolha o tecido da cúpula em MDF (MDF6):', [83, 88], 88], ['Cúpula em tela sintética', 'Tela sintética', 'tela', '', [87]]]) }),   // 100 × 55 × 32 cm
  // MDL-FIM
  // MSL-INI Msul (T-297, 29/12/2026): blocos públicos da conta oficial da fábrica na 3D Warehouse (GLB), sem upload novo. Receitas em outputs/t297-msul-3d/ferramentas/l1.js
  'msl-cadeira-guara': MSL_P('Cadeira Guará', 'cadeira-guara'),   // bloco Cadeira Bulbo: 64 × 62 × 79 cm
  'msl-mesa-de-jantar-curicaca': MSL_M('Mesa de Jantar Curicaca', 'mesa-de-jantar-curicaca-', [218, 240, 270, 300], t => t + ' cm x 77 cm x 118 cm (L x A x P)', t => t + ' × 118 cm'),   // bloco Mesa Jantar Serena (240, 270 e 300); a de 218 é a de 240 com o vão encurtado
  // lote de assentos (29/12/2026): tecido e madeira mudam; corda e tela (Cru), couro do detalhe e metal (Preto) ficam em cor fixa, a escolha deles é feita na página
  'msl-cadeira-tangara-madeira': MSL_P('Cadeira Tangará Madeira', 'cadeira-tangara-madeira', MSL_X),   // bloco Cadeira Ayla Madeira: 58 × 64 × 80 cm
  'msl-cadeira-tangara-tela': MSL_P('Cadeira Tangará Tela', 'cadeira-tangara-tela', MSL_X),   // bloco Cadeira Ayla Tela: 58 × 64 × 80 cm
  'msl-cadeira-saira': MSL_P('Cadeira Saíra', 'cadeira-saira', MSL_X),   // bloco Cadeira Isis Tecido: 60 × 62 × 83 cm
  'msl-cadeira-araponga': MSL_P('Cadeira Araponga', 'cadeira-araponga', MSL_X),   // bloco Cadeira Viena: 61 × 65 × 75 cm
  'msl-cadeira-macuco': MSL_P('Cadeira Macuco', 'cadeira-macuco', MSL_X),   // bloco Cadeira Persa: 58 × 57 × 77 cm
  'msl-cadeira-juriti': MSL_P('Cadeira Juriti', 'cadeira-juriti', { ...MSL_X, corAco: '#A88B5A' }),   // haste de metal dourada como na foto (o anúncio não tem escolha de metal);   // bloco Cadeira Mid: 56 × 56 × 80 cm
  'msl-cadeira-jacana': MSL_P('Cadeira Jaçanã', 'cadeira-jacana', MSL_X),   // bloco Cadeira Cozy: 55 × 58 × 80 cm
  'msl-cadeira-azulao-madeira': MSL_P('Cadeira Azulão Madeira', 'cadeira-azulao-madeira', MSL_X),   // bloco Cadeira Voga: 55 × 56 × 78 cm
  'msl-cadeira-azulao-tecido': MSL_P('Cadeira Azulão Drapeada', 'cadeira-azulao-tecido', MSL_X),   // bloco Cadeira Voga Tecido: 55 × 56 × 78 cm
  'msl-poltrona-jacana': MSL_P('Poltrona Jaçanã', 'poltrona-jacana', MSL_X),   // bloco Poltrona Cozy: 70 × 63 × 70 cm
  'msl-poltrona-guara': MSL_P('Poltrona Guará', 'poltrona-guara', MSL_X),   // bloco Poltrona Bulbo: 81 × 71 × 71 cm
  'msl-poltrona-acaua': MSL_P('Poltrona Acauã', 'poltrona-acaua', MSL_X),   // bloco Poltrona Brava: 85 × 72 × 71 cm
  'msl-poltrona-jandaia': MSL_P('Poltrona Jandaia', 'poltrona-jandaia', MSL_X),   // bloco Poltrona Vanda: 70 × 74 × 85 cm
  'msl-cadeira-rendeira': MSL_P('Cadeira Rendeira', 'cadeira-rendeira', MSL_X),   // bloco Cadeira Zara: 48 × 48 × 83 cm
  'msl-banqueta-rendeira': MSL_P('Banqueta Rendeira', 'banqueta-rendeira', MSL_X),   // bloco Banqueta Zara: 49 × 57 × 94 cm
  'msl-banqueta-juriti': MSL_P('Banqueta Juriti', 'banqueta-juriti', { ...MSL_X, corAco: '#A88B5A' }),   // haste de metal dourada como na foto (o anúncio não tem escolha de metal);   // bloco Banqueta Mid: 56 × 54 × 93 cm
  'msl-banqueta-jacana': MSL_P('Banqueta Jaçanã', 'banqueta-jacana', MSL_X),   // bloco Banqueta Cozy: 55 × 58 × 90 cm
  'msl-mesa-de-jantar-curicaca-redonda': MSL_M('Mesa de Jantar Curicaca Redonda', 'mesa-de-jantar-curicaca-redonda-', [150, 165, 180], t => t + ' cm x 77 cm x ' + t + ' cm (L x A x P)', t => 'Ø ' + t + ' cm'),   // bloco Mesa Jantar Serena Redonda: 150, 165 e 180 × 77 cm
  // lote de mesas e complementos (29/12/2026): tampo e base separados por geometria (ferramentas/prepara.py); tamanhos, etapas e campos conferidos na página de cada anúncio
  'msl-mesa-de-jantar-saracura': MSL_J("Mesa de Jantar Saracura", ["mesa-de-jantar-saracura-180", "mesa-de-jantar-saracura-200", "mesa-de-jantar-saracura-218", "mesa-de-jantar-saracura-240"], ["180 cm x 77 cm x 100 cm (L x A x P)", "200 cm x 77 cm x 100 cm (L x A x P)", "218 cm x 77 cm x 110 cm (L x A x P)", "240 cm x 77 cm x 110 cm (L x A x P)"], ["180 × 100 cm", "200 × 100 cm", "218 × 110 cm", "240 × 110 cm"], [{ sel: 'Escolha a madeira da base (MSL):', lista: 'madeira' }], { laminas: ["lam", "vidro", "metz"], tituloMetal: "Base" }),   // bloco Mesa Jantar Flow: 200.0x100.0x76.7 (ajustado -10%/+0%/+0%) ; 200.0x100.0x76.7 ; 218.0x110.0x76.7 ; 240.0x110.0x76.7 · fora do 3D: 320 x 118 (sem peça no bloco; a mais próxima é 240 x 110)
  'msl-mesa-de-jantar-cisne-redonda': MSL_J("Mesa de Jantar Cisne Redonda", ["mesa-de-jantar-cisne-redonda-118", "mesa-de-jantar-cisne-redonda-137"], ["118 cm x 77 cm x 118 cm (L x A x P)", "137 cm x 77 cm x 137 cm (L x A x P)"], ["Ø 118 cm", "Ø 137 cm"], MSL_PES('Escolha a lâmina da base (MSL):'), { laminas: ["lam", "vidro", "metz"], tituloMetal: "Base" }),   // bloco Mesa Ceia: 118.0x118.0x78.6 ; 137.0x137.0x78.6
  'msl-mesa-de-jantar-cisne-oval': MSL_J("Mesa de Jantar Cisne Oval", ["mesa-de-jantar-cisne-oval-218", "mesa-de-jantar-cisne-oval-240", "mesa-de-jantar-cisne-oval-270"], ["218 cm x 77 cm x 118 cm (L x A x P)", "240 cm x 77 cm x 118 cm (L x A x P)", "270 cm x 77 cm x 118 cm (L x A x P)"], ["218 × 118 cm", "240 × 118 cm", "270 × 118 cm"], MSL_PES('Escolha a lâmina da base (MSL):'), { laminas: ["lam", "vidro", "metz"], tituloMetal: "Base" }),   // bloco Mesa Ceia: 218.0x118.0x78.6 ; 240.0x118.0x78.6 ; 270.0x118.0x78.5
  'msl-mesa-de-jantar-urutau-retangular': MSL_J("Mesa de Jantar Urutau Retangular", ["mesa-de-jantar-urutau-retangular-200", "mesa-de-jantar-urutau-retangular-218", "mesa-de-jantar-urutau-retangular-240"], ["200 cm x 77 cm x 100 cm (L x A x P)", "218 cm x 77 cm x 110 cm (L x A x P)", "240 cm x 77 cm x 110 cm (L x A x P)"], ["200 × 100 cm", "218 × 110 cm", "240 × 110 cm"], MSL_PES('Escolha a lâmina da base (MSL):'), { laminas: ["lam", "vidro", "metz"], tituloMetal: "Base" }),   // bloco Mesa Moon Retangular: 200.3x100.0x77.1 ; 217.8x110.0x77.2 ; 240.0x110.0x77.5
  'msl-mesa-de-jantar-urutau-redonda': MSL_J("Mesa de Jantar Urutau Redonda", ["mesa-de-jantar-urutau-redonda-137", "mesa-de-jantar-urutau-redonda-150"], ["137 cm x 77 cm x 137 cm (L x A x P)", "150 cm x 77 cm x 150 cm (L x A x P)"], ["Ø 137 cm", "Ø 150 cm"], MSL_PES('Escolha a lâmina da base (MSL):'), { laminas: ["lam", "vidro", "metz"], tituloMetal: "Base" }),   // bloco Mesa Moon Redonda: 150.0x150.0x77.7 (ajustado -9%/-9%/-1%) ; 150.0x150.0x77.7
  'msl-mesa-de-jantar-canario': MSL_J("Mesa de Jantar Canário", ["mesa-de-jantar-canario-180", "mesa-de-jantar-canario-200", "mesa-de-jantar-canario-218", "mesa-de-jantar-canario-240", "mesa-de-jantar-canario-270", "mesa-de-jantar-canario-300"], ["180 cm x 77 cm x 100 cm (L x A x P)", "200 cm x 77 cm x 100 cm (L x A x P)", "218 cm x 77 cm x 110 cm (L x A x P)", "240 cm x 75 cm x 110 cm (L x A x P)", "270 cm x 76 cm x 118 cm (L x A x P)", "300 cm x 77 cm x 118 cm (L x A x P)"], ["180 × 100 cm", "200 × 100 cm", "218 × 110 cm", "240 × 110 cm", "270 × 118 cm", "300 × 118 cm"], MSL_PES('Escolha a madeira da base (MSL):'), { corAco: "#6E6253", laminas: ["lam", "vidro", "metz"], tituloMetal: "Pés", semTam: [["vidro", 5], ["metz", 5]] }),   // bloco Mesa Jantar Betty: 200.0x100.0x76.9 (ajustado -10%/+0%/+0%) ; 200.0x100.0x76.9 ; 218.0x110.0x76.9 ; 240.0x110.0x76.9 ; 271.0x110.0x76.9 (ajustado -0%/+7%/-1%) ; 300.0x110.0x76.9 (ajustado +0%/+7%/+0%)
  'msl-mesa-de-jantar-anaca': MSL_J("Mesa de Jantar Anacã", ["mesa-de-jantar-anaca-150x77", "mesa-de-jantar-anaca-150x66"], ["150 cm x 77 cm x 137 cm (L x A x P)", "150 cm x 66 cm x 137 cm (L x A x P)"], ["150 × 137 cm · altura 77 cm", "150 × 137 cm · altura 66 cm"], MSL_PES('Escolha a lâmina da base (MSL):'), { laminas: ["lam", "vidro", "metz"], tituloMetal: "Base" }),   // bloco Mesa Conversação/Jantar Serra: 149.9x137.0x78.5 ; 149.9x137.0x66.0
  'msl-mesa-de-jantar-arara-organica': MSL_J("Mesa de Jantar Arara Orgânica", ["mesa-de-jantar-arara-organica-350"], null, null, MSL_PES('Escolha a lâmina da base (MSL):'), { laminas: ["lam", "metz"], tituloMetal: "Base" }),   // bloco Mesa Jantar Suprema Orgânica: 349.4x120.8x77.0
  'msl-mesa-de-jantar-anhuma': MSL_J("Mesa de Jantar Anhuma", ["mesa-de-jantar-anhuma-137", "mesa-de-jantar-anhuma-150", "mesa-de-jantar-anhuma-165"], ["137 cm x 77 cm x 137 cm (L x A x P)", "150 cm x 77 cm x 150 cm (L x A x P)", "165 cm x 77 cm x 165 cm (L x A x P)"], ["Ø 137 cm", "Ø 150 cm", "Ø 165 cm"], MSL_PES('Escolha a lâmina da base (MSL):'), { laminas: ["lam", "vidro", "metz"], tituloMetal: "Base" }),   // bloco Mesa Jantar Florence: 150.0x150.0x76.0 (ajustado -9%/-9%/+1%) ; 150.0x150.0x76.0 ; 165.9x166.0x76.0
  'msl-mesa-de-jantar-anhuma-organica': MSL_J("Mesa de Jantar Anhuma Orgânica", ["mesa-de-jantar-anhuma-organica-175"], null, null, MSL_PES('Escolha a lâmina da base (MSL):'), { laminas: ["lam", "vidro", "metz"], tituloMetal: "Base" }),   // bloco Mesa Jantar Florence Orgânica: 176.9x150.7x77.4
  'msl-mesa-de-jantar-cambacica': MSL_J("Mesa de Jantar Cambacica", ["mesa-de-jantar-cambacica-218", "mesa-de-jantar-cambacica-240", "mesa-de-jantar-cambacica-270"], ["218 cm x 77 cm x 140 cm (L x A x P)", "240 cm x 77 cm x 140 cm (L x A x P)", "270 cm x 77 cm x 140 cm (L x A x P)"], ["218 × 140 cm", "240 × 140 cm", "270 × 140 cm"], MSL_PES('Escolha a lâmina da base (MSL):'), { laminas: ["lam", "vidro", "metz"], tituloMetal: "Base" }),   // bloco Mesa Jantar Aurora: 240.0x140.0x75.5 (ajustado -9%/+0%/+2%) ; 240.0x140.0x75.5 ; 270.0x140.0x75.5
  'msl-mesa-de-jantar-mutum': MSL_J("Mesa de Jantar Mutum", ["mesa-de-jantar-mutum-200", "mesa-de-jantar-mutum-218", "mesa-de-jantar-mutum-240", "mesa-de-jantar-mutum-270", "mesa-de-jantar-mutum-300"], ["200 cm x 77 cm x 100 cm (L x A x P)", "218 cm x 77 cm x 110 cm (L x A x P)", "240 cm x 77 cm x 110 cm (L x A x P)", "270 cm x 77 cm x 118 cm (L x A x P)", "300 cm x 77 cm x 118 cm (L x A x P)"], ["200 × 100 cm", "218 × 110 cm", "240 × 110 cm", "270 × 118 cm", "300 × 118 cm"], MSL_PES('Escolha a madeira da base (MSL):'), { laminas: ["lam", "vidro", "metz"], tituloMetal: "Pés", semTam: [["vidro", 4]] }),   // bloco Mesa Jantar Torna: 200.0x100.0x77.0 ; 218.0x100.0x77.0 (ajustado +0%/+10%/+0%) ; 240.0x100.0x77.0 (ajustado +0%/+10%/+0%) ; 270.0x118.0x77.0 ; 300.0x118.0x77.0
  'msl-mesa-de-jantar-suindara': MSL_J("Mesa de Jantar Suindara", ["mesa-de-jantar-suindara-180", "mesa-de-jantar-suindara-200", "mesa-de-jantar-suindara-218", "mesa-de-jantar-suindara-240"], ["180 cm x 77 cm x 100 cm (L x A x P)", "200 cm x 77 cm x 100 cm (L x A x P)", "218 cm x 77 cm x 110 cm (L x A x P)", "240 cm x 77 cm x 110 cm (L x A x P)"], ["180 × 100 cm", "200 × 100 cm", "218 × 110 cm", "240 × 110 cm"], MSL_PES('Escolha a lâmina da base (MSL):'), { corAco: "#5A4A3C", laminas: ["lam", "metz"], tituloMetal: "Base" }),   // bloco Mesa Jantar Onna: 200.0x99.8x76.5 (ajustado -10%/+0%/+1%) ; 200.0x99.8x76.5 ; 218.2x109.7x76.5 ; 239.6x109.8x76.5
  'msl-mesa-de-jantar-aracari-organica': MSL_J("Mesa de Jantar Araçari Orgânica", ["mesa-de-jantar-aracari-organica-218", "mesa-de-jantar-aracari-organica-240", "mesa-de-jantar-aracari-organica-270"], ["218 cm x 77 cm x 118 cm (L x A x P)", "240 cm x 77 cm x 118 cm (L x A x P)", "270 cm x 77 cm x 118 cm (L x A x P)"], ["218 × 118 cm", "240 × 118 cm", "270 × 118 cm"], MSL_PES('Escolha a lâmina da base (MSL):'), { corPreto: "#221E1B", laminas: ["lam", "metz"], tituloMetal: "Base" }),   // bloco Mesa Jantar Lugano (2 Bases) Orgânica: 217.0x118.0x76.9 ; 240.0x118.0x76.9 ; 270.0x118.0x76.9
  'msl-mesa-de-jantar-aracari-retangular': MSL_J("Mesa de Jantar Araçari Retangular", ["mesa-de-jantar-aracari-retangular-200", "mesa-de-jantar-aracari-retangular-218", "mesa-de-jantar-aracari-retangular-240", "mesa-de-jantar-aracari-retangular-270", "mesa-de-jantar-aracari-retangular-300"], ["200 cm x 77 cm x 100 cm (L x A x P)", "218 cm x 77 cm x 110 cm (L x A x P)", "240 cm x 77 cm x 110 cm (L x A x P)", "270 cm x 77 cm x 118 cm (L x A x P)", "300 cm x 77 cm x 118 cm (L x A x P)"], ["200 × 100 cm", "218 × 110 cm", "240 × 110 cm", "270 × 118 cm", "300 × 118 cm"], MSL_PES('Escolha a lâmina da base (MSL):'), { corPreto: "#221E1B", laminas: ["lam", "vidro", "metz"], tituloMetal: "Base", semTam: [["vidro", 4]] }),   // bloco Mesa Jantar Lugano (2 Bases) Retangular: 218.0x110.0x77.0 (ajustado -8%/-9%/+0%) ; 218.0x110.0x77.0 ; 240.0x110.0x77.0 ; 270.0x118.0x77.0 ; 300.0x118.0x77.0
  'msl-mesa-de-jantar-aracari-redonda': MSL_J("Mesa de Jantar Araçari Redonda", ["mesa-de-jantar-aracari-redonda-137", "mesa-de-jantar-aracari-redonda-150", "mesa-de-jantar-aracari-redonda-165"], ["137 cm x 77 cm x 137 cm (L x A x P)", "150 cm x 77 cm x 150 cm (L x A x P)", "165 cm x 77 cm x 165 cm (L x A x P)"], ["Ø 137 cm", "Ø 150 cm", "Ø 165 cm"], MSL_PES('Escolha a lâmina da base (MSL):'), { corPreto: "#221E1B", laminas: ["lam", "metz"], tituloMetal: "Base" }),   // bloco Mesa Jantar Lugano (1 Base) Redonda: 137.2x137.2x77.0 ; 149.5x149.5x77.0 ; 164.7x164.7x77.0
  'msl-mesa-de-jantar-xexeu': MSL_J("Mesa de Jantar Xexéu", ["mesa-de-jantar-xexeu-218", "mesa-de-jantar-xexeu-240", "mesa-de-jantar-xexeu-270"], ["218 cm x 77 cm x 118 cm (L x A x P)", "240 cm x 77 cm x 118 cm (L x A x P)", "270 cm x 77 cm x 118 cm (L x A x P)"], ["218 × 118 cm", "240 × 118 cm", "270 × 118 cm"], MSL_PES('Escolha a lâmina da base (MSL):'), { laminas: ["lam", "metz"], tituloMetal: "Base" }),   // bloco Mesa Jantar Clara: 217.9x118.0x77.0 ; 239.9x118.0x77.0 ; 269.9x118.0x77.0
  'msl-mesa-de-jantar-jacutinga': MSL_J("Mesa de Jantar Jacutinga", ["mesa-de-jantar-jacutinga-200", "mesa-de-jantar-jacutinga-218", "mesa-de-jantar-jacutinga-240", "mesa-de-jantar-jacutinga-270"], ["200 cm x 77 cm x 100 cm (L x A x P)", "218 cm x 77 cm x 110 cm (L x A x P)", "240 cm x 77 cm x 110 cm (L x A x P)", "270 cm x 77 cm x 118 cm (L x A x P)"], ["200 × 100 cm", "218 × 110 cm", "240 × 110 cm", "270 × 118 cm"], [{ linha: '223:Couro sintético', sel: 'Escolha o couro sintético da base (MSL):', lista: 'couro' }, ...MSL_PES('Escolha a lâmina da base (MSL):').slice(1)], { laminas: ["lam", "vidro", "metz"], tituloMetal: "Base" }),   // bloco Mesa Jantar Célia: 200.0x98.2x77.0 ; 218.0x102.0x77.0 (ajustado +0%/+8%/+0%) ; 240.0x108.7x77.0 ; 270.0x118.6x77.0
  'msl-mesa-de-jantar-tacha': MSL_J("Mesa de Jantar Tachã", ["mesa-de-jantar-tacha-180", "mesa-de-jantar-tacha-200", "mesa-de-jantar-tacha-218", "mesa-de-jantar-tacha-240"], ["180 cm x 77 cm x 100 cm (L x A x P)", "200 cm x 77 cm x 100 cm (L x A x P)", "218 cm x 77 cm x 110 cm (L x A x P)", "240 cm x 77 cm x 110 cm (L x A x P)"], ["180 × 100 cm", "200 × 100 cm", "218 × 110 cm", "240 × 110 cm"], MSL_PES('Escolha a lâmina da base (MSL):'), { laminas: ["lam", "vidro", "metz"], tituloMetal: "Base" }),   // bloco Mesa Jantar Wing: 200.3x100.0x77.1 (ajustado -10%/+0%/-0%) ; 200.3x100.0x77.1 ; 217.8x110.0x77.2 ; 240.0x110.0x77.2
  'msl-mesa-de-jantar-calhandra': MSL_J("Mesa de Jantar Calhandra", ["mesa-de-jantar-calhandra-180", "mesa-de-jantar-calhandra-200", "mesa-de-jantar-calhandra-218"], ["180 cm x 78 cm x 100 cm (L x A x P)", "200 cm x 78 cm x 100 cm (L x A x P)", "218 cm x 78 cm x 110 cm (L x A x P)"], ["180 × 100 cm", "200 × 100 cm", "218 × 110 cm"], MSL_PES('Escolha a lâmina da base (MSL):'), { laminas: ["lam", "vidro", "metz"], tituloMetal: "Base" }),   // bloco Mesa de jantar Teodora: 200.3x100.0x77.0 (ajustado -10%/+0%/+1%) ; 200.3x100.0x77.0 ; 217.8x110.0x77.0
  'msl-mesa-de-jantar-irauna': MSL_J("Mesa de Jantar Iraúna", ["mesa-de-jantar-irauna-200", "mesa-de-jantar-irauna-218", "mesa-de-jantar-irauna-240"], ["200 cm x 78 cm x 100 cm (L x A x P)", "218 cm x 78 cm x 110 cm (L x A x P)", "240 cm x 78 cm x 110 cm (L x A x P)"], ["200 × 100 cm", "218 × 110 cm", "240 × 110 cm"], MSL_PES('Escolha a lâmina da base (MSL):'), { laminas: ["lam", "vidro", "metz"], tituloMetal: "Base" }),   // bloco Mesa Jantar Tiana: 220.0x110.0x76.8 (ajustado -9%/-9%/+1%) ; 220.0x110.0x76.8 ; 220.0x110.0x76.8 (ajustado +9%/+0%/+1%) · fora do 3D: 180 x 100 (o bloco só traz 220 x 110: 18% de diferença)
  'msl-mesa-de-jantar-guaracava': MSL_J("Mesa de Jantar Guaracava", ["mesa-de-jantar-guaracava-137", "mesa-de-jantar-guaracava-150"], ["137 cm x 77 cm x 137 cm (L x A x P)", "150 cm x 77 cm x 150 cm (L x A x P)"], ["Ø 137 cm", "Ø 150 cm"], MSL_PES('Escolha a lâmina da base (MSL):'), { laminas: ["lam", "vidro", "metz"], tituloMetal: "Base" }),   // bloco Mesa Jantar Cora: 150.0x150.0x76.0 (ajustado -9%/-9%/+1%) ; 150.0x150.0x76.0
  'msl-mesa-de-jantar-gralha': MSL_J("Mesa de Jantar Gralha", ["mesa-de-jantar-gralha-109", "mesa-de-jantar-gralha-118", "mesa-de-jantar-gralha-137", "mesa-de-jantar-gralha-150"], ["109 cm x 77 cm x 109 cm (L x A x P)", "118 cm x 77 cm x 118 cm (L x A x P)", "137 cm x 77 cm x 137 cm (L x A x P)", "150 cm x 77 cm x 150 cm (L x A x P)"], ["Ø 109 cm", "Ø 118 cm", "Ø 137 cm", "Ø 150 cm"], MSL_PES('Escolha a madeira da base (MSL):'), { laminas: ["lam", "vidro", "metz"], tituloMetal: "Base" }),   // bloco Mesa de jantar Torre: 109.8x109.8x77.8 ; 119.7x119.7x79.0 ; 137.7x137.7x80.6 (ajustado -1%/-1%/-5%) ; 151.5x151.5x80.4 (ajustado -1%/-1%/-4%)
  'msl-carrinho-bar-macarico': MSL_C("Carrinho Bar Maçarico", ["carrinho-bar-macarico-137"], null, null, { corAco: "#5B4535", laminas: ["cl", "cc", "cz"] }),   // bloco Carro Bar Aura: 139.9x48.6x72.7
  'msl-carrinho-bar-suiriri': MSL_C("Carrinho Bar Suiriri", ["carrinho-bar-suiriri-118"], null, null, { corAco: "#1E1E1E", laminas: ["cl", "cc", "cz"] }),   // bloco Carro Bar Kyo: 120.0x56.7x80.4 (ajustado -2%/+4%/+1%)
  'msl-carrinho-bar-gaturamo': MSL_C("Carrinho Bar Gaturamo", ["carrinho-bar-gaturamo-137"], null, null, { corAco: "#B9AE98", laminas: ["cl", "cc", "cz"] }),   // bloco Carro Bar Amaro: 137.0x54.6x83.6
  'msl-aparador-mutum': MSL_C("Aparador Mutum", ["aparador-mutum-180", "aparador-mutum-218"], ["180 cm x 77 cm x 55 cm (L x A x P)", "218 cm x 77 cm x 55 cm (L x A x P)"], ["180 × 55 × 77 cm", "218 × 55 × 77 cm"], { laminas: ["cl", "cc", "cz"] }),   // bloco Aparador Torna: 180.1x54.5x77.1 ; 218.1x54.5x77.1
  'msl-mesa-de-centro-mutum': MSL_C("Mesa de Centro Mutum", ["mesa-de-centro-mutum-100x30", "mesa-de-centro-mutum-100x25", "mesa-de-centro-mutum-120x30", "mesa-de-centro-mutum-120x25"], ["100 cm x 30 cm x 100 cm (L x A x P)", "100 cm x 25 cm x 100 cm (L x A x P)", "120 cm x 30 cm x 120 cm (L x A x P)", "120 cm x 25 cm x 120 cm (L x A x P)"], ["100 × 100 × 30 cm", "100 × 100 × 25 cm", "120 × 120 × 30 cm", "120 × 120 × 25 cm"], { laminas: ["cl", "cc", "cz"] }),   // bloco Mesa Centro Torna: 103.4x103.4x30.0 (ajustado -3%/-3%/+0%) ; 103.4x103.4x25.0 (ajustado -3%/-3%/+0%) ; 119.4x119.4x30.0 ; 119.4x119.4x25.0
  'msl-mesa-de-centro-tesourinha': MSL_C("Mesa de Centro Tesourinha", ["mesa-de-centro-tesourinha-145"], ["145 cm x 34 cm x 100 cm (L x A x P)"], ["145 × 100 × 34 cm"], { laminas: ["cl", "cc", "cz"] }),   // bloco Mesa Centro Punta: 144.6x99.8x34.0 · fora do 3D: 175 x 100 x 29 (no bloco essa peça tem 174 x 80: 20% na profundidade)
  'msl-mesa-lateral-atoba-redonda': MSL_C("Mesa Lateral Atobá Redonda", ["mesa-lateral-atoba-redonda-34x55", "mesa-lateral-atoba-redonda-34x50"], ["34 cm x 55 cm x 34 cm (L x A x P)", "34 cm x 50 cm x 34 cm (L x A x P)"], ["34 × 34 × 55 cm", "34 × 34 × 50 cm"], { laminas: ["cl", "cc", "cz"] }),   // bloco Mesa Lateral Nala Redonda: 34.0x33.9x55.0 ; 34.0x33.9x50.0
  'msl-mesa-lateral-quiriquiri': MSL_C("Mesa Lateral Quiriquiri", ["mesa-lateral-quiriquiri-37x55", "mesa-lateral-quiriquiri-37x50"], ["37 cm x 55 cm x 37 cm (L x A x P)", "37 cm x 50 cm x 37 cm (L x A x P)"], ["37 × 37 × 55 cm", "37 × 37 × 50 cm"], { laminas: ["cm", "cc", "cz"] }),   // bloco Mesa Lateral Tuki: 36.6x36.6x55.1 ; 36.6x36.6x50.1
  'msl-mesa-lateral-jacutinga': MSL_C("Mesa Lateral Jacutinga", ["mesa-lateral-jacutinga-60x65", "mesa-lateral-jacutinga-60x60"], ["60 cm x 65 cm x 55 cm (L x A x P)", "60 cm x 60 cm x 55 cm (L x A x P)"], ["60 × 55 × 65 cm", "60 × 55 × 60 cm"], { corAco: "#9A958C", corCupula: "#7B6B5A", laminas: ["cl", "cc", "cz"] }),   // bloco Mesa Lateral Célia: 59.8x55.7x65.0 ; 59.8x55.7x60.0
  'msl-mesa-lateral-marianinha': MSL_C("Mesa Lateral Marianinha", ["mesa-lateral-marianinha-35x54", "mesa-lateral-marianinha-35x49"], ["35 cm x 54,5 cm x 35 cm (L x A x P)", "35 cm x 49,5 cm x 35 cm (L x A x P)"], ["35 × 35 × 54,5 cm", "35 × 35 × 49,5 cm"], { laminas: ["cm", "cc", "cz"] }),   // bloco Mesa Lateral Duo: 35.9x35.9x51.1 (ajustado -3%/-3%/+7%) ; 35.9x35.9x51.1 (ajustado -3%/-3%/-3%)
  'msl-mesa-de-centro-tietinga-porcelanato': MSL_C("Mesa de Centro Tietinga Porcelanato", ["mesa-de-centro-tietinga-porcelanato-110"], null, null, { corCupula: "#E9E5DC", laminas: ["cl", "cc", "cz"] }),   // bloco Mesa lateral Ciranda (versão mármore): 110.0x110.0x30.0
  'msl-mesa-de-centro-tietinga-couro': MSL_C("Mesa de Centro Tietinga Couro", ["mesa-de-centro-tietinga-couro-110"], null, null, { laminas: ["cl", "cc", "cz"] }),   // bloco Mesa lateral Ciranda (versão couro): 110.0x110.0x30.0
  'msl-mesa-de-centro-tapera': MSL_C("Mesa de Centro Taperá", ["mesa-de-centro-tapera-150"], null, null, { laminas: ["cl", "cc", "cz"] }),   // bloco Mesa centro Quadra: 150.0x80.0x25.0
  'msl-mesa-de-centro-ararajuba': MSL_C("Mesa de Centro Ararajuba", ["mesa-de-centro-ararajuba-145"], null, null, { laminas: ["cm", "cc", "cz"] }),   // bloco Mesa centro Lótus: 145.0x82.0x27.0
  // MSL-FIM
  // fora: Bistrô Flux (3 anúncios) e Mesa Lateral Agave — anúncios sem personalização; blocos reduzidos em outputs/configurador3d-mcb/recebido
};
