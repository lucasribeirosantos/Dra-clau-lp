// Monta a pasta publicar/ só com o que vai para a hospedagem. Não envia nada para a internet.
// Uso: node ferramentas/publicar.mjs                        (mantém o domínio que está nos arquivos)
//      node ferramentas/publicar.mjs https://www.outro.com.br  (troca o domínio só na cópia)
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SAIDA = path.join(RAIZ, 'publicar');
const ATUAL = 'https://www.draclaudenicecorrea.com.br';
const ARQUIVOS = ['index.html', '404.html', 'politica-de-privacidade.html', 'robots.txt', 'sitemap.xml', 'llms.txt', 'site.webmanifest', 'favicon.ico', '.htaccess', '_headers'];
const PASTAS = ['css', 'js', 'img', 'video', 'fonts'];

const dominio = (process.argv[2] || ATUAL).replace(/\/+$/, '');
if (!/^https:\/\/[a-z0-9.-]+\.[a-z]{2,}$/i.test(dominio)) { console.error('Domínio inválido. Exemplo: https://www.exemplo.com.br'); process.exit(1); }

await fs.rm(SAIDA, { recursive: true, force: true }); // só esta pasta, que é sempre gerada aqui
await fs.mkdir(path.join(SAIDA, 'brand'), { recursive: true });
for (const p of PASTAS) await fs.cp(path.join(RAIZ, p), path.join(SAIDA, p), { recursive: true });
await fs.copyFile(path.join(RAIZ, 'brand/tokens.css'), path.join(SAIDA, 'brand/tokens.css'));
for (const a of ARQUIVOS) {
  if (a.endsWith('.ico')) { await fs.copyFile(path.join(RAIZ, a), path.join(SAIDA, a)); continue; }
  const t = await fs.readFile(path.join(RAIZ, a), 'utf8');
  await fs.writeFile(path.join(SAIDA, a), t.replaceAll(ATUAL, dominio));
}
console.log(`Pronto: publicar/ com o domínio ${dominio}`);
