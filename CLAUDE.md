# CLAUDE.md – Regras fixas do projeto (site da Dra. Claudenice Corrêa)

Leia junto com `BRIEFING_CLAUDE_CODE.md`. Estas regras valem para toda tarefa neste repositório.

## Idioma e público
- Todo o conteúdo do site é em português do Brasil. Comentários de código podem ser em português.
- Público: mulheres e homens de 25 a 60 anos do Norte de Minas (Pirapora, Ibiaí, São Romão), acessando principalmente pelo celular. Pense mobile-first.

## Stack
- HTML + CSS + JavaScript, sem framework. Um site estático que roda abrindo `index.html` ou em qualquer hospedagem simples.
- Animação: GSAP 3 + ScrollTrigger e Lenis (smooth scroll). Carregue de CDN (cdnjs / jsdelivr) com `defer`.
- Use `brand/tokens.css` como fonte única de cores, fontes, espaços e curvas. Não crie cores novas.
- Imagens em WebP (e AVIF se quiser), com `width`/`height`, `loading="lazy"` fora da primeira dobra e `srcset` para celular.

## Imagens: regras inegociáveis
1. **Só fotos reais da doutora** de `assets/fotos-dra/`. Nunca gere, desenhe ou use imagem de IA dela.
2. **Nunca use quadros (prints) de vídeo como foto.** Os vídeos de `assets/video/` só entram como vídeo.
3. **Nunca coloque degradê, sombra escura ou cartão por cima do rosto ou do corpo da doutora.** O texto vai onde ela não está.
4. Sobre fotos de fundo, não use degradê que "come" a imagem. Use **cartão de vidro** (`--glass-*`) e deixe a foto inteira visível.
5. **Conceito de camadas** (assinatura visual do projeto): palavra grande em Playfair **atrás** da doutora, com o cabelo ou os ombros dela passando por cima da base das letras, e ela sempre **à frente**. Técnica: foto de fundo → texto → recorte PNG alinhado pixel a pixel por cima (ver `reference/camadas/` e o briefing).
6. A doutora sempre **bem centralizada** quando for a protagonista da seção. Nada de recorte "solto, encostado no nada".
7. Fundos de `assets/fundos/` são gerados por IA e servem só como ambiente (sem pessoas).

## Conteúdo e conformidade (CFO / publicidade em saúde)
- Nunca escreva "especialista em harmonização orofacial". Use "cirurgiã-dentista" e "atuação em harmonização orofacial". (A especialidade foi anulada pelo TRF-1 em 2026 e o CFO recorreu.)
- Sempre exibir "Dra. Claudenice Corrêa – Cirurgiã-dentista – CRO-MG 31416" no rodapé (responsável técnica).
- Não invente depoimentos, números, notas, preços, promoções, "avaliação grátis" nem resultados garantidos. Não use antes e depois.
- Use linguagem cuidadosa: "pode ajudar", "após avaliação", "depende de cada caso".
- Ortodontia: falar de forma geral (o que é e quando avaliar). Não prometer aparelho ou tipo de tratamento.

## Conversão
- O objetivo da página é levar ao WhatsApp. Todo CTA abre `https://wa.me/<número>?text=<mensagem pronta>`.
- Pirapora e Ibiaí: 5538999098592 · (38) 99909-8592. São Romão: 5538999125855 · (38) 99912-5855.
- Botão de WhatsApp: vinho (`--wine`) com ícone branco, nunca verde.

## Qualidade
- Lighthouse no celular: Performance ≥ 90, Acessibilidade ≥ 95, SEO 100.
- Contraste AA, foco visível, `alt` descritivo em português, navegação por teclado, `prefers-reduced-motion` desliga as animações.
- Sem rolagem horizontal em 360px. Teste em 360, 390, 768, 1280 e 1440px.
- Antes de dizer que terminou: abra no navegador, role a página inteira no desktop e no celular, e corrija o que estiver sobreposto, cortado ou ilegível.

## Créditos
- Rodapé: "Desenvolvido por" + `assets/logos/logo-lucasribeiro-dev.png` com link para https://lucasribeirodev.com.br.
