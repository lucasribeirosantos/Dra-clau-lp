// Gera as imagens otimizadas de img/ a partir das matrizes em assets/.
// Uso (só quando trocar uma foto):  cd ferramentas && npm install sharp && node gerar-imagens.mjs
import sharp from 'sharp';
import path from 'node:path';
import fs from 'node:fs/promises';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const A = (p) => path.join(RAIZ, 'assets', p);
const OUT = (p) => path.join(RAIZ, 'img', p);
await fs.mkdir(OUT(''), { recursive: true });

// CAMADAS: foto e recorte recebem SEMPRE o mesmo corte, para continuarem alinhados.
// Se mudar um corte aqui, ajuste os números equivalentes no css/styles.css (seção "Camadas").
const CORTES = {
  hero:    { left: 300, top: 130, width: 600, height: 1200 },
  cuidado: { left: 55,  top: 170, width: 800, height: 1060 },
  cta:     { left: 142, top: 440, width: 640, height: 767 },
};

// Restos de fundo no recorte da foto sentada: só a transparência é corrigida, a foto não muda.
const RESTOS = [
  '287,640 326,640 327,773 322,778 310,786 298,791 282,795 275,790',
  '707,1038 715,1035 730,1055 730,1071 706,1074 707,1055',
  '695,1101 706,1096 713,1094 735,1091 735,1165 702,1165 705,1152 704,1145 708,1132 707,1123 700,1116 695,1111',
];
async function limpar(arq) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="1600">${RESTOS.map((p) => `<polygon points="${p}"/>`).join('')}</svg>`;
  return sharp(arq).composite([{ input: Buffer.from(svg), blend: 'dest-out' }]).png().toBuffer();
}

async function salvar(entrada, nome, larguras, { corte, q = 78 } = {}) {
  const base = corte ? await sharp(entrada).extract(corte).png().toBuffer() : entrada;
  await Promise.all(larguras.map((w) =>
    sharp(base).resize({ width: w }).webp({ quality: q, alphaQuality: 85, effort: 6 }).toFile(OUT(`${nome}-${w}.webp`))));
}

const pe = A('fotos-dra/dra-claudenice-em-pe'), sen = A('fotos-dra/dra-claudenice-sentada');
const sentada = await limpar(`${sen}-recorte.png`);
await salvar(`${pe}.jpg`, 'dra-em-pe', [400, 600], { corte: CORTES.hero });
await salvar(`${pe}-recorte.png`, 'dra-em-pe-recorte', [400, 600], { corte: CORTES.hero });
await salvar(`${sen}.jpg`, 'dra-sentada', [480, 800], { corte: CORTES.cuidado });
await salvar(sentada, 'dra-sentada-recorte', [480, 800], { corte: CORTES.cuidado });
await salvar(sentada, 'dra-agende-recorte', [480, 640], { corte: CORTES.cta });
// Fotos de dez/2026: só luz e cor são corrigidas (o original puxa para o azul/cinza).
const luz = (f, corte, m, b) => sharp(A(`fotos-dra/${f}.jpg`)).extract(corte).linear(m, b).png().toBuffer();
await salvar(await luz('dra-claudenice-atendimento', { left: 60, top: 170, width: 800, height: 1240 }, [1.1, 1.06, 1.05], [2, 0, 0]), 'dra-atendimento', [480, 800]);
await salvar(await luz('dra-claudenice-mesa', { left: 65, top: 330, width: 800, height: 918 }, [1.2, 1.13, 1.08], [6, 4, 2]), 'dra-mesa', [400, 640]);
await salvar(A('fotos-dra/consultorio-prateleiras.jpg'), 'consultorio-prateleiras', [235], { corte: { left: 180, top: 100, width: 235, height: 720 } });

// Carrossel: a Resolução CFO-196/2019 (Art. 3º) proíbe imagem do procedimento sendo feito.
// Por isso as fotos com seringa entram recortadas, sem agulha nem mão aplicando. Não volte às originais inteiras.
const PROC = {
  'toxina-botulinica-botox': ['procedimentos/toxina-botulinica-botox.webp', { left: 360, top: 240, width: 540, height: 720 }],
  'preenchimento-olheiras': ['procedimentos/preenchimento-olheiras.webp', { left: 193, top: 514, width: 513, height: 684 }],
  'contorno-mandibula-mento': ['procedimentos/contorno-mandibula-mento.webp', { left: 340, top: 564, width: 477, height: 636 }],
  'bigode-chines-sulco-nasogeniano': ['procedimentos/preenchimento-olheiras.webp', { left: 243, top: 640, width: 412, height: 549 }],
  'preenchimento-labial-acido-hialuronico': ['procedimentos/skinbooster-hidratacao.webp'],
  'skinbooster-hidratacao': ['fundos/fundo-gel-acido-hialuronico.jpg', { left: 45, top: 0, width: 832, height: 1109 }],
  'microagulhamento': ['procedimentos/toxina-botulinica-botox.webp', { left: 420, top: 560, width: 480, height: 640 }],
  'bioestimulador-de-colageno': ['procedimentos/bioestimulador-de-colageno.webp'],
  'rinomodelacao': ['procedimentos/rinomodelacao.webp'],
};
for (const [nome, [f, corte]] of Object.entries(PROC)) await salvar(A(f), nome, [400, 640], { corte, q: 74 });
await salvar(A('fundos/fundo-marmore.jpg'), 'fundo-marmore', [480, 895], { q: 70 });
await salvar(A('logos/logo-dra-claudenice-correa-cor.png'), 'logo-cor', [420], { q: 88 });
await salvar(A('logos/logo-dra-claudenice-correa-branco.png'), 'logo-branco', [480], { q: 88 });
await salvar(A('logos/logo-lucasribeiro-dev.png'), 'logo-lucasribeiro-dev', [320], { q: 88 });
console.log('Imagens geradas em img/');
