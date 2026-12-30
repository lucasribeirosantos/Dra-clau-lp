# Site da Dra. Claudenice Corrêa

Site estático (HTML, CSS e JavaScript). Abra `index.html` no navegador ou publique em qualquer hospedagem simples.

## O que publicar
Rode `node ferramentas/publicar.mjs https://www.dominio-certo.com.br`. Ele monta a pasta `publicar/` só com o necessário e com o domínio trocado. Envie o **conteúdo** dela para a raiz da hospedagem, incluindo o arquivo oculto `.htaccess`.
**Não** envie `assets/`, `reference/`, `ferramentas/`, `BRIEFING_CLAUDE_CODE.md`, `CLAUDE.md` e `LEIA-ME.md`: são material de trabalho.

## Como trocar
| O quê | Onde |
|---|---|
| Textos | `index.html`. Cada seção tem um comentário numerado (`<!-- 5. SOBRE -->`). |
| Perguntas frequentes | `index.html`, em **dois lugares**: na seção 13 e no bloco `FAQPage` do JSON-LD, no topo. Os textos precisam ser iguais. |
| Endereço e horário | `index.html`: cartões da seção 12, resposta da FAQ e blocos `Dentist` do JSON-LD. |
| Números de WhatsApp | Busque `5538999098592` (Pirapora e Ibiaí) e `5538999125855` (São Romão) em `index.html` e em `js/main.js` (formulário). Troque também a versão escrita, `(38) 99909-8592` e `(38) 99912-5855`, e a do JSON-LD, `+55-38-...`. |
| Cores e fontes | `brand/tokens.css`. |
| Foto de uma unidade | Hoje os cartões não têm foto. Quando houver, peça para incluir uma imagem no topo de cada cartão da seção 12. |

### Fotos da doutora (camadas)
A foto e o recorte PNG precisam ter **o mesmo enquadramento**. Para trocar:
1. Substitua a foto e o recorte em `assets/fotos-dra/`, com os mesmos nomes.
2. Em `ferramentas/`, rode `npm install sharp` e `node gerar-imagens.mjs`.
3. Se o enquadramento mudou, ajuste os cortes (`CORTES`) e as áreas de limpeza (`RESTOS`) nesse arquivo. No `css/styles.css`, nas seções "Camadas", ajuste a altura do topo do cabelo (hero: recorte 600x1200, y=286; "Por que escolher": 40.1cqw; CTA final: 51).

## Depois de publicar (o que mais pesa no Google)
1. **Google Search Console**: verificar o domínio e enviar `sitemap.xml`.
2. **Perfil da Empresa no Google**, um por unidade: colocar o site, conferir nome, endereço, telefone e horário iguais aos do site, escolher a categoria "Dentista" e pedir avaliações reais aos pacientes, sem oferecer nada em troca.
3. Colocar o endereço do site na bio do Instagram e no Linktree.
4. Testar os dados estruturados em https://search.google.com/test/rich-results e abrir um endereço que não existe para conferir a página 404.

O `llms.txt` é um resumo para assistentes de IA. É opcional, e o efeito dele não é comprovado. Se mudar endereço, horário, telefone ou FAQ, atualize também esse arquivo.

## Medição
Cada clique no WhatsApp envia `whatsapp_click` para `window.dataLayer`, com `unit` e `section`. Falta só instalar o GA4 ou o Tag Manager. O Meta Pixel pode ser ligado na função `medir`, em `js/main.js`. **Antes** de instalar qualquer um, atualize `politica-de-privacidade.html`, que hoje afirma que o site não rastreia a navegação, e inclua o aviso de cookies.

## Pendências
- [ ] **Domínio**: confirmar `www.draclaudenicecorrea.com.br`. Se for outro, basta passar o certo ao `publicar.mjs`.
- [ ] **Política de privacidade**: a doutora precisa ler e aprovar `politica-de-privacidade.html`.
- [ ] **Nota do Google**: a nota 5,0 (Pirapora) não é exibida até ser confirmada.
- [ ] **Mais fotos da doutora**, de preferência em alta resolução. As atuais têm 900 px de largura.
- [ ] **Foto do atendimento** (`img/dra-atendimento-*.webp`, seção "Tudo começa com uma boa avaliação"): confirmar o TCLE da paciente e se a doutora considera a cena avaliação, e não procedimento (o Art. 3º da Resolução CFO-196/2019 proíbe imagens do procedimento sendo realizado).
- [ ] **Microagulhamento**: a imagem é um recorte de pele de outra foto do carrossel. Trocar quando houver uma própria, sem mostrar o procedimento sendo feito. A doutora precisa conferir os textos do Radiesse e do microagulhamento.
- [ ] **Depoimentos**: só com autorização por escrito. A seção não existe.
- [ ] **Casos** (seção 11C): o Lucas informou em 29/12/2026 que há autorização dos pacientes. Antes de publicar, a doutora precisa confirmar, caso a caso: TCLE assinado que inclua uso no site, tratamento feito por ela e já concluído, e o nome certo do tratamento (clareamento nos casos 1 e 2, preenchimento no 3).

## Regras da seção de casos (Resolução CFO-196/2019)
- Só casos feitos pela própria doutora, com TCLE assinado (Art. 2º). Se o paciente retirar a autorização, apague a `<figure>` e as duas imagens.
- Só diagnóstico e conclusão. Nada do procedimento em andamento (Art. 3º).
- O carrossel de procedimentos segue a mesma regra: as cinco fotos com seringa foram recortadas ou trocadas em 29/12/2026 (cortes em `ferramentas/gerar-imagens.mjs`). As matrizes em `assets/procedimentos/` não mudaram.
- Nome e CRO em toda imagem (Art. 4º). Já estão gravados nos arquivos `img/caso-*.webp` e na legenda.
- Sem promessa, frase de efeito, preço ou retoque nas fotos (Art. 2º, § 1º).
- O `CLAUDE.md` ainda diz "Não use antes e depois". Esta seção é uma exceção pedida pelo Lucas.

## Observações sobre os arquivos recebidos
- `dra-claudenice-apresentacao.mp4` não tem áudio. O botão "Ouvir a Dra." abre `video/dra-claudenice-com-som.mp4`, versão comprimida do vídeo original.
- `assets/fundos/fundo-consultorio-largo.webp` mostra uma pessoa desfocada, por isso não foi usado.
- O vídeo da campanha da Festa de Outubro não foi usado: é datado e mostra procedimentos em andamento (Art. 3º).
- Duas fotos recebidas (segurando caixas de toxina e frascos) têm sinais de imagem de IA, como rótulos e bordado ilegíveis. Não foram usadas.
- `assets/fotos-dra/dra-claudenice-mesa-2.jpg` está de reserva.
- No recorte da foto sentada, restos do fundo foram apagados só na versão do site. A foto e o PNG original não mudaram.
