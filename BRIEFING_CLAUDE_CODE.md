# BRIEFING – Landing page da Dra. Claudenice Corrêa

Você vai construir a landing page da **Dra. Claudenice Corrêa (Dra. Clau)**, cirurgiã-dentista com atuação em odontologia e harmonização orofacial no Norte de Minas. Leia este arquivo e o `CLAUDE.md` por inteiro antes de começar. Primeiro me mostre um **plano** (estrutura de pastas, seções, animações e como vai fazer as camadas). Depois implemente **seção por seção**, testando no navegador (desktop e celular) a cada etapa.

Existe um site anterior em `reference/site-atual/` com capturas em `reference/capturas/`. Ele serve de base de **conteúdo e estrutura**, não de código: refaça do zero, mais bonito, mais leve e com o conceito de camadas.

---

## 1. Objetivo
- Fazer a pessoa **agendar uma avaliação pelo WhatsApp**.
- Passar confiança (mais de 20 anos, CRO, três unidades) e mostrar a doutora como uma pessoa próxima e cuidadosa.
- Ser encontrada no Google e em assistentes de IA para buscas como "dentista em Pirapora", "harmonização orofacial Pirapora", "botox Pirapora", "preenchimento labial Norte de Minas", "dentista em São Romão", "dentista em Ibiaí".

## 2. Quem é
- **Nome:** Dra. Claudenice Corrêa. Pode chamar de **Dra. Clau** em títulos afetivos.
- **Profissão:** cirurgiã-dentista · **CRO-MG 31416** · mais de 20 anos de experiência.
- **Instagram:** @consultorioclaudenicecorrea e @dra.claucorrea · Linktree: https://linktr.ee/dra.claucorrea
- **Domínio previsto:** https://www.draclaudenicecorrea.com.br (confirmar; ver Pendências).

### Unidades (dados do Google Meu Negócio)
| Unidade | Endereço | Horário | WhatsApp | Mapa |
| --- | --- | --- | --- | --- |
| Pirapora | R. João Pinheiro, 428 – Santo Antônio, Pirapora – MG, 39270-000 | Seg a sex, 8h às 18h | (38) 99909-8592 · 5538999098592 | https://maps.google.com/maps?cid=15361157135347432465 |
| Ibiaí | Av. 1º de Maio – Ibiaí – MG, 39350-000 | Seg a qui, 9h às 19h · Sex, 9h às 18h | (38) 99909-8592 · 5538999098592 | https://maps.google.com/maps?cid=5175356114582438248 |
| São Romão | Av. Newton Gonçalves Pereira, 520 – Centro, São Romão – MG, 39290-000 | Seg a sex, 8h às 18h | (38) 99912-5855 · 5538999125855 | https://maps.google.com/maps?cid=16348259510086885865 |

Coordenadas (para o schema): Pirapora −17.3396296, −44.9408862 · Ibiaí −16.8591027, −44.9092521 · São Romão −16.3680638, −45.0716692.
Pagamento: cartão de crédito, débito e por aproximação (Ibiaí também aceita cheque e parcelamento).

## 3. Identidade visual
Tudo está em `brand/tokens.css`.
- **Cores:** fundo rosa-claro `--blush`, cor da marca **vinho** `--wine`, rosé `--rose` para a letra cursiva e destaques, `--rose-lt` para texto sobre vinho. Dourado `--gold` só em detalhes pequenos (estrelinhas). Seções alternam claro (blush) e escuro (vinho com gradiente).
- **Fontes:** Playfair Display (títulos e palavras grandes em camada), Great Vibes (acento cursivo de 1 a 3 palavras, ex.: "Muito prazer", "Agende sua"), Poppins (texto, botões).
- **Logo:** `assets/logos/logo-dra-claudenice-correa-cor.png` em fundo claro; `...-branco.png` em fundo vinho/foto escura. Sem caixa atrás, com respiro.
- **Estética:** elegante, feminina, clínica e acolhedora. Muito respiro, cantos arredondados, cartões de vidro, arcos (formato de janela arqueada) e linhas finas.

### 3.1 Conceito de camadas (obrigatório – é a assinatura do projeto)
Veja `reference/camadas/` (conheca-dra-clau, final-carrossel-agende, post-20-anos, capa-seguranca). Foi o que a cliente mais gostou. A sensação é de **profundidade, com a doutora à frente**:
1. **Fundo:** foto real (ou gradiente vinho) + assets atrás dela (arco rosé translúcido, contorno de arco em linha fina, brilho radial suave, poucas estrelinhas douradas).
2. **Texto:** palavra grande em Playfair (ex.: "CONHEÇA", "AVALIAÇÃO", "SORRISOS", "20") e, colado nela, um acento em Great Vibes ("a Dra. Clau", "Agende sua").
3. **Frente:** o recorte PNG da doutora, **alinhado pixel a pixel** com a foto de fundo, por cima do texto. O cabelo/ombro dela cobre só a **base** das letras (mais ou menos 15 a 25% da altura). A palavra tem que continuar legível.
4. Elementos de interface (botão, cartão de vidro) podem ficar na frente dela **somente na altura do tronco/braços, nunca no rosto**.

Como montar sem desalinhar:
- `assets/fotos-dra/dra-claudenice-em-pe.jpg` (900×1600) e `dra-claudenice-em-pe-recorte.png` (900×1600, transparente) têm **o mesmo enquadramento**. O mesmo vale para `dra-claudenice-sentada.jpg` e `dra-claudenice-sentada-recorte.png`.
- Coloque foto e recorte em um mesmo contêiner com as mesmas regras de `object-fit`/`object-position` e o texto entre os dois (`z-index`). Assim o recorte sempre cai em cima da pessoa, em qualquer tamanho de tela.
- Alternativa sem foto de fundo: só o recorte sobre o gradiente vinho com arco atrás (como no "final-carrossel-agende"), com o corte na borda inferior da seção para ela não flutuar.
- Gere versões WebP otimizadas (o PNG é a matriz). Use `fetchpriority="high"` na imagem do hero.

### 3.2 Regras de foto (a cliente pediu e reclamou quando não foi seguido)
- Só as duas fotos reais em `assets/fotos-dra/`. **Nada de imagem de IA da doutora.**
- **Nada de quadro de vídeo como foto.** Os vídeos são só vídeo.
- **Sem degradê por cima dela.** Sobre fotos de ambiente/procedimento use cartão de vidro e deixe a foto inteira.
- Ela **centralizada** quando é a protagonista.
- `assets/procedimentos/` traz fotos de procedimentos (algumas do Instagram dela, outras de banco). `assets/fundos/` traz fundos gerados por IA (sem pessoas). `consultorio-prateleiras.jpg` é um detalhe real do consultório.

## 4. Tom de voz
- Primeira pessoa da doutora no hero e no "Sobre" ("Sou a Dra. Claudenice..."); no resto, terceira pessoa ou "você".
- Acolhedor, claro, sem termos técnicos sem explicação, sem exagero. Frases curtas.
- Expressões da marca: "realçar a sua beleza natural", "cuidar do seu sorriso", "resultados naturais", "atendimento humanizado".
- Nunca prometer resultado. Sempre "após avaliação".

## 5. Estrutura e copy (seção por seção)

### 0. Loader
Fundo vinho, logo branca surgindo com máscara de baixo para cima e uma linha fina rosé crescendo. Até 1,6s, e só na primeira visita (sessionStorage). Sai com uma cortina subindo.

### 1. Cabeçalho
Pílula de vidro fixa (fundo blush translúcido com blur, cantos 999px), com a logo à esquerda, os links (Sobre, Harmonização, Odontologia, Ortodontia, Unidades, Dúvidas) e o botão vinho "Agendar avaliação". Ao rolar, a pílula fica mais opaca. No celular vira menu em tela cheia com animação.

### 2. Hero (com camadas)
- Foto: `dra-claudenice-em-pe.jpg` + recorte por cima, **ela centralizada**.
- Atrás dela: "Muito prazer," em Great Vibes e a palavra grande **"SORRISOS"** (ou "CONHEÇA", ver referência), com a base escondida atrás do cabelo.
- H1 (pode ficar abaixo ou ao lado, sem cobrir o rosto): **"Odontologia e Harmonização Orofacial no Norte de Minas"**
- Texto: "Sou a Dra. Claudenice Corrêa, cirurgiã-dentista há mais de 20 anos. Cuido do seu sorriso e realço a sua beleza natural em Pirapora, Ibiaí e São Romão."
- Botões: "Agende sua avaliação" (WhatsApp) e "Ver tratamentos" (âncora).
- Animação: a palavra grande sobe e ganha espaçamento, a doutora entra com leve zoom-out e o texto revela linha por linha. No scroll, parallax leve: a palavra anda mais devagar que a doutora.
- Celular: mesma composição em vertical, palavra menor, doutora centralizada, texto embaixo.

### 3. Números (faixa)
"+20 anos de experiência" · "3 unidades no Norte de Minas" · "CRO-MG 31416". Contadores animados ao entrar na tela.
(O site antigo mostrava "5,0 ★ no Google (Pirapora)". Só mantenha se a nota for confirmada; ver Pendências.)

### 4. Manifesto
Fundo vinho. Em Great Vibes, "Meu propósito". Texto grande em Playfair que vai "acendendo" palavra por palavra no scroll: "Há mais de 20 anos cuidando de sorrisos e realçando a beleza natural de cada paciente, com escuta, segurança e resultados que respeitam quem você é." Assinatura: "Dra. Claudenice Corrêa · CRO-MG 31416".

### 5. Sobre a doutora
- Rótulo: "No consultório" · Título: **"Cuidar do sorriso é também cuidar de você"**
- Texto: "A Dra. Claudenice Corrêa é cirurgiã-dentista (CRO-MG 31416) com mais de duas décadas de experiência. Atende em Pirapora, Ibiaí e São Romão, unindo a odontologia completa à harmonização orofacial para cuidar da saúde do sorriso e da estética do rosto de forma integrada. O atendimento é humanizado, personalizado e seguro: cada tratamento começa com uma conversa para entender o que você deseja e planejar só o que faz sentido para o seu caso, com resultados naturais."
- Três pilares: **Humanizado** (Escuta sem pressa e cuidado em cada detalhe) · **Natural** (Quantidades planejadas, que respeitam seus traços) · **Seguro** (Avaliação individual e produtos de procedência).
- Mídia: o vídeo `dra-claudenice-apresentacao.mp4` dentro de um arco, tocando mudo em loop, com botão para ativar o som. Use o primeiro frame só como `poster` do vídeo.

### 6. Por que escolher (diferenciais)
Título: **"Um cuidado que vai além do sorriso"** · Subtítulo: "Experiência, escuta e um consultório pensado para você se sentir à vontade do primeiro contato ao resultado."
Camada: `dra-claudenice-sentada.jpg` + recorte, com a palavra "CUIDADO" atrás dela. Seis cartões em grade de 2 colunas (1 no celular):
1. Mais de 20 anos de experiência – Duas décadas cuidando de sorrisos, com atualização constante em odontologia e harmonização orofacial.
2. Atendimento humanizado – Escuta sem pressa, explicação clara de cada etapa e um plano feito para você, não para um padrão.
3. Odontologia e harmonização juntas – Saúde bucal e estética do rosto avaliadas em conjunto, por quem entende das duas áreas.
4. Três cidades, mais perto de você – Unidades em Pirapora, Ibiaí e São Romão, com atendimento sempre com hora marcada.
5. Ambiente acolhedor e inclusivo – Um consultório liderado por mulher, onde todas as pessoas são bem-vindas e tratadas com respeito.
6. Pagamento facilitado – Cartão de crédito, débito e pagamento por aproximação. Consulte as condições de parcelamento.

### 7. Harmonização orofacial
Rótulo "Harmonização orofacial" · Título **"Realce o que já é lindo em você"** · "Procedimentos minimamente invasivos para suavizar marcas, devolver sustentação e equilibrar as proporções do rosto, sempre após avaliação individual."
Rolagem horizontal presa (pin) no desktop, com cartões de foto inteira e texto em cartão de vidro; no celular, carrossel com scroll-snap. Cartões (imagem em `assets/procedimentos/` com o mesmo nome):
- Toxina botulínica (botox) – Rugas de expressão – Suaviza as rugas de expressão da testa, entre as sobrancelhas e ao redor dos olhos, para um semblante leve e descansado.
- Preenchimento labial – Ácido hialurônico – Contorno, definição e volume na medida certa, com lábios proporcionais ao rosto.
- Bioestimuladores de colágeno – Firmeza e sustentação – Estimulam o próprio organismo a produzir colágeno, melhorando firmeza e qualidade da pele.
- Bigode chinês – Sulco nasogeniano – Suaviza as linhas que vão do nariz ao canto da boca.
- Mandíbula e mento – Contorno facial – Define o contorno da mandíbula e projeta o queixo, trazendo equilíbrio ao perfil.
- Rinomodelação – Sem cirurgia – Corrige pequenas imperfeições do nariz com ácido hialurônico.
- Olheiras – Olhar descansado – Reduz o aspecto de cansaço abaixo dos olhos, quando há indicação.
- Skinbooster – Pele hidratada – Hidratação profunda com ácido hialurônico, para uma pele com mais viço.
Cada cartão tem "Quero avaliar" → WhatsApp com mensagem "Olá, Dra. Claudenice! Quero agendar uma avaliação para [procedimento]."

### 8. Dúvida de paciente: "1 mL de ácido hialurônico nos lábios é muito?"
Resposta: "Não. 1 mL é o conteúdo de uma seringa, e essa quantidade é dividida entre os dois lábios." Infográfico animado: ½ mL lábio superior + ½ mL lábio inferior = 1 mL (as metades se encaixam no scroll). "Em muitos casos, é a medida ideal para um lábio harmonizado, bonito e bem definido, sempre com o material correto e após avaliação." Ao lado, o vídeo `demo-1ml-consultorio.mp4` ("Demonstração no consultório").

### 9. Conteúdo / Instagram
Título **"Informação de verdade, direto do consultório"**. "A Dra. Claudenice responde às dúvidas mais comuns dos pacientes em vídeos curtos, com demonstrações reais feitas no consultório." Moldura de celular com `reel-1ml-labios.mp4` em loop. Temas: "1 mL de ácido hialurônico nos lábios é muito?", "Sinais de que está na hora de uma avaliação", "Por que o botox não dura para sempre?". Botões para @consultorioclaudenicecorrea e @dra.claucorrea.

### 10. Odontologia
Título **"Saúde bucal é investimento na sua qualidade de vida"** · "Da prevenção à reabilitação: um consultório completo para cuidar dos seus dentes e da sua gengiva, com o mesmo olhar estético da harmonização." Grade de 9 cartões com ícone de linha fina (desenhe os ícones em SVG):
Clínica geral · Limpeza e prevenção · Odontologia estética (resina e clareamento) · Endodontia (canal) · Periodontia (gengiva) · Próteses fixas e removíveis · Reabilitação oral · Pequenas cirurgias · Clareamento dental. Use os textos curtos do site antigo.

### 11. Ortodontia (fala geral)
Título **"Dentes alinhados e mordida equilibrada"**. "A ortodontia é a área da odontologia que cuida da posição dos dentes e do encaixe entre as arcadas. Dentes bem posicionados facilitam a higiene, melhoram a mastigação e trazem harmonia ao sorriso e ao rosto. O primeiro passo é sempre uma avaliação." Lista "Sinais de que vale uma avaliação": dentes tortos, apinhados ou com espaços · dentes que não se encaixam · dificuldade para mastigar ou desgaste · dificuldade para limpar entre os dentes · incômodo com a aparência do sorriso.

### 12. Unidades
Título **"Três unidades no Norte de Minas"** · "Atendimento com hora marcada. Escolha a unidade mais perto de você e agende pelo WhatsApp." Três cartões (dados da tabela do item 2) com: cidade, bairro, endereço, horário, botões "Agendar nesta unidade" (WhatsApp com a cidade na mensagem) e "Como chegar" (link do mapa). Mapa estático leve ou ilustração; não carregue iframe do Google Maps antes de clicar.

### 13. Perguntas frequentes (FAQ, também para AEO)
Acordeão acessível. Perguntas e respostas:
1. **1 mL de ácido hialurônico nos lábios é muito?** Não. 1 mL é o conteúdo de uma seringa e é dividido entre os dois lábios: cerca de meio mL no lábio superior e meio mL no inferior. Em muitos casos é a quantidade ideal para um lábio harmonizado, bonito e bem definido, sempre com o material correto e após avaliação.
2. **Quanto tempo dura o botox (toxina botulínica)?** Em geral, o efeito dura de 3 a 4 meses e pode chegar a cerca de 6 meses. A duração varia conforme a dose, a região tratada e o organismo de cada paciente.
3. **Quanto tempo dura o preenchimento labial?** O ácido hialurônico é absorvido aos poucos pelo organismo. A duração vai de alguns meses a cerca de um ano, conforme o produto, a quantidade e o metabolismo de cada pessoa.
4. **A harmonização orofacial deixa o rosto artificial?** Não precisa deixar. O objetivo é realçar os traços que você já tem, com quantidades bem planejadas e respeito à proporção do rosto. Tudo começa com uma avaliação individual.
5. **Quais tratamentos odontológicos a Dra. Claudenice faz?** Clínica geral, limpeza e prevenção, restaurações estéticas, clareamento, endodontia (tratamento de canal), periodontia (tratamento da gengiva), próteses fixas e removíveis, reabilitação oral e pequenas cirurgias.
6. **Em quais cidades a Dra. Claudenice Corrêa atende?** Em Pirapora (R. João Pinheiro, 428 – Santo Antônio), em Ibiaí (Av. 1º de Maio) e em São Romão (Av. Newton Gonçalves Pereira, 520 – Centro), em Minas Gerais. O atendimento é com hora marcada.
7. **Como agendar uma avaliação?** Pelo WhatsApp (38) 99909-8592 para Pirapora e Ibiaí, ou (38) 99912-5855 para São Romão. Na avaliação, a Dra. entende o que você deseja e indica o tratamento mais adequado.
8. **Quais formas de pagamento são aceitas?** Cartão de crédito, cartão de débito e pagamento por aproximação. Em Ibiaí também cheque e parcelamento. Consulte as condições.
9. **O que é o PMMA e por que ele não é usado aqui?** (nova) O PMMA é um preenchedor permanente. Em julho de 2026 o Conselho Federal de Odontologia proibiu o uso do PMMA para fins só estéticos na odontologia (Resolução CFO-SEC-297/2026). A Dra. Claudenice trabalha com ácido hialurônico, que é absorvido pelo organismo e pode ser desfeito com enzima quando necessário.

### 14. CTA final (com camadas)
Fundo vinho com arco rosé e brilho. Recorte de `dra-claudenice-sentada-recorte.png` centralizado, cortado na base da seção. Atrás dela: "Agende sua" (Great Vibes, branco) + **"AVALIAÇÃO"** (Playfair grande, `--rose-lt`), com a base escondida atrás do cabelo (igual a `reference/camadas/final-carrossel-agende.jpg`). Na frente, na altura do tronco, um cartão de vidro vinho com: "Conte o que você deseja melhorar. A Dra. Claudenice vai te ouvir e indicar o melhor caminho para o seu sorriso e o seu rosto." + botão grande "Agende pelo WhatsApp (38) 99909-8592" + "São Romão (38) 99912-5855".
**Formulário rápido opcional** (sem backend): nome, cidade (select das 3 unidades), interesse (select: harmonização, botox, preenchimento, odontologia, ortodontia, outro). Ao enviar, monta a mensagem e abre o WhatsApp da unidade certa.

### 15. Rodapé
Fundo `--deep`. Logo branca, frase "Odontologia e harmonização orofacial com atendimento humanizado, personalizado e seguro.", navegação, as três unidades com telefone, links do Instagram, "Responsável técnica: Dra. Claudenice Corrêa – Cirurgiã-dentista – CRO-MG 31416", © 2027, e "Desenvolvido por" + logo Lucas Ribeiro Dev (link https://lucasribeirodev.com.br).

### 16. Botão flutuante de WhatsApp
Círculo vinho de 60px (52px no celular), ícone oficial do WhatsApp em branco (SVG), anel pulsando suave. Ao clicar no celular, abre opções "Pirapora e Ibiaí" / "São Romão".

## 6. Movimento
- Lenis no scroll suave (desligar no `prefers-reduced-motion`).
- GSAP + ScrollTrigger: títulos revelados linha a linha (SplitText não é obrigatório; faça split manual por linha/palavra), imagens com máscara (clip-path) abrindo, contadores, rolagem horizontal da harmonização, manifesto palavra a palavra, parallax nas camadas (palavra grande mais lenta que a doutora).
- Botões com efeito magnético leve no desktop e hover que preenche de baixo para cima.
- Nada piscando, nada girando sem motivo. Curva padrão `--ease`.

## 7. SEO e AEO
- `<title>`: "Dra. Claudenice Corrêa | Dentista e Harmonização Orofacial em Pirapora, Ibiaí e São Romão – MG"
- Meta description (até 155 caracteres) com dentista, harmonização, botox, preenchimento e as três cidades.
- Um único H1. Hierarquia H2/H3 correta. Âncoras com ids em português (#sobre, #harmonizacao etc.).
- JSON-LD em `@graph`: `Person` (Dra., CRO, knowsAbout), três `Dentist` (um por unidade, com endereço, geo, horário, telefone, `hasMap`, `paymentAccepted`), `WebSite` e `FAQPage` com as perguntas do item 13. Pode partir do JSON-LD do `reference/site-atual/index.html`.
- Open Graph e Twitter Card com imagem 1200×630 (crie a partir da foto em pé + logo, em camadas). Favicon (dente/monograma) em SVG + PNG 180px.
- `sitemap.xml`, `robots.txt`, `lang="pt-BR"`, canonical.
- Eventos de clique no WhatsApp com `data-unit` e `data-section` (deixe pronto para GA4/Meta Pixel, sem IDs reais).

## 8. Critérios de aceite
- [ ] Hero, "Por que escolher" e CTA final usam o conceito de camadas, com a doutora à frente e a palavra legível.
- [ ] Nenhuma foto da doutora com degradê, sombra ou cartão no rosto. Nenhum quadro de vídeo usado como foto. Nenhuma imagem de IA dela.
- [ ] Ela centralizada no hero e no CTA final, em 360px e em 1440px.
- [ ] Todos os CTAs abrem o WhatsApp certo com mensagem pronta.
- [ ] Lighthouse mobile: Performance ≥ 90, Acessibilidade ≥ 95, Boas práticas ≥ 95, SEO 100.
- [ ] Sem rolagem horizontal, sem texto cortado ou sobreposto em 360, 390, 768, 1280 e 1440px.
- [ ] `prefers-reduced-motion` respeitado. Foco visível. Alt em português.
- [ ] Nenhuma promessa de resultado, nenhum depoimento ou número inventado, sem "especialista em HOF".
- [ ] README.md explicando como trocar fotos, números e textos, e as pendências abaixo.

## 9. Pendências (deixe placeholder visível e liste no README)
- Confirmar o domínio (www.draclaudenicecorrea.com.br?).
- Confirmar se a nota 5,0 do Google (Pirapora) continua valendo antes de exibir.
- Fotos reais em alta resolução das três unidades (fachada e sala), para a seção Unidades.
- Mais fotos da doutora (retratos, atendimento, bastidores) para variar as camadas.
- Depoimentos reais **com autorização por escrito**, se ela quiser a seção (hoje não existe).
- Fotos de antes e depois só se autorizadas e dentro das regras do CFO (hoje não usar).
