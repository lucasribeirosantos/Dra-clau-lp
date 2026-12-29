/* Site da Dra. Claudenice Corrêa. Sem JS (ou sem CDN) todo o conteúdo continua visível. */
(() => {
  'use strict';
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const reduzido = matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Medição: pronto para GA4 / Meta Pixel (sem IDs) ---------- */
  window.dataLayer = window.dataLayer || [];
  const medir = (unit, section) => window.dataLayer.push({ event: 'whatsapp_click', unit, section });
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[data-unit]');
    if (a) medir(a.dataset.unit, a.dataset.section);
  });

  /* ---------- Rolagem suave ---------- */
  let lenis = null;
  if (window.Lenis && !reduzido) {
    lenis = new Lenis({ anchors: { offset: -96 } });
    if (window.gsap) {
      gsap.ticker.add((t) => lenis.raf(t * 1000));
      gsap.ticker.lagSmoothing(0);
    } else {
      const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
      requestAnimationFrame(raf);
    }
  }

  // "Harmonização" fica presa na tela: a âncora mira o início do trecho preso, venha de cima ou de baixo
  $$('a[href="#harmonizacao"]').forEach((a) => a.addEventListener('click', (e) => {
    const alvo = $('.hof').closest('.pin-spacer');
    if (!alvo) return;
    e.preventDefault();
    e.stopPropagation();
    const y = alvo.getBoundingClientRect().top + scrollY + 1;
    lenis ? lenis.scrollTo(y) : scrollTo(0, y);
  }));

  /* ---------- Cabeçalho e menu ---------- */
  const topo = $('.topo'), menu = $('#menu'), botao = $('.topo__menu');
  const zap = $('.zap');
  const aoRolar = () => {
    topo.classList.toggle('visivel', scrollY > innerHeight * 0.3); // a primeira dobra é só da hero
    topo.classList.toggle('rolou', scrollY > 40);
    zap.classList.toggle('visivel', scrollY > 200); // no celular, não cobre o texto da primeira tela
  };
  addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();
  // no celular, o botão flutuante some enquanto o CTA final e o formulário (que já têm WhatsApp) estão na tela
  const comCta = new Set();
  const recuo = new IntersectionObserver((es) => {
    es.forEach((e) => (e.isIntersecting ? comCta.add(e.target) : comCta.delete(e.target)));
    zap.classList.toggle('recuado', comCta.size > 0);
  }, { rootMargin: '0px 0px -35% 0px' });
  [$('.cta'), $('.form')].forEach((s) => recuo.observe(s));

  const abrirMenu = (abrir) => {
    menu.classList.toggle('aberto', abrir);
    menu.inert = !abrir;
    $('#conteudo').inert = $('.rodape').inert = $('.zap').inert = abrir;
    botao.setAttribute('aria-expanded', abrir);
    botao.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
    document.documentElement.style.overflow = abrir ? 'hidden' : '';
    if (lenis) abrir ? lenis.stop() : lenis.start();
  };
  const menuAberto = () => menu.classList.contains('aberto');
  botao.addEventListener('click', () => abrirMenu(!menuAberto()));
  // captura: libera a rolagem antes de o Lenis tratar o clique na âncora
  menu.addEventListener('click', (e) => { if (e.target.closest('a')) abrirMenu(false); }, true);
  $('.topo__logo').addEventListener('click', () => { if (menuAberto()) abrirMenu(false); }, true);
  matchMedia('(min-width: 1100px)').addEventListener('change', () => { if (menuAberto()) abrirMenu(false); });

  /* ---------- WhatsApp flutuante ---------- */
  const zapB = $('.zap__b'), zapOp = $('#zap-op');
  const abrirZap = (abrir) => { zapOp.hidden = !abrir; zapB.setAttribute('aria-expanded', abrir); };
  zapB.addEventListener('click', () => abrirZap(zapOp.hidden));
  document.addEventListener('click', (e) => { if (!e.target.closest('.zap')) abrirZap(false); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (!zapOp.hidden) { abrirZap(false); zapB.focus(); }
    if (menuAberto()) { abrirMenu(false); botao.focus(); }
  });

  /* ---------- Formulário: monta a mensagem e abre a unidade certa ---------- */
  const UNIDADES = {
    pirapora: ['Pirapora', '5538999098592'],
    ibiai: ['Ibiaí', '5538999098592'],
    'sao-romao': ['São Romão', '5538999125855'],
  };
  $('#form-agendar').addEventListener('submit', (e) => {
    e.preventDefault();
    const f = new FormData(e.target);
    const [cidade, numero] = UNIDADES[f.get('cidade')];
    const interesse = f.get('interesse') === 'Outro' ? 'outro assunto' : f.get('interesse').toLowerCase();
    const msg = `Olá, Dra. Claudenice! Meu nome é ${f.get('nome').trim()}. Quero agendar uma avaliação na unidade de ${cidade}. Meu interesse: ${interesse}.`;
    medir(f.get('cidade'), 'formulario');
    const url = `https://wa.me/${numero}?text=${encodeURIComponent(msg)}`;
    if (!window.open(url, '_blank')) location.href = url;
  });

  /* ---------- FAQ: uma resposta aberta por vez ---------- */
  const perguntas = $$('.faq details');
  perguntas.forEach((d) => d.addEventListener('toggle', () => {
    if (d.open) perguntas.forEach((o) => { if (o !== d) o.open = false; });
    if (window.ScrollTrigger) ScrollTrigger.refresh();
  }));

  /* ---------- Vídeos: só baixam perto da tela; pausam fora dela ---------- */
  const icone = (b, nome) => $('use', b).setAttribute('href', `#i-${nome}`);
  const obs = new IntersectionObserver((es) => es.forEach(({ isIntersecting, target: v }) => {
    if (isIntersecting) { if (!reduzido && !v.dataset.pausado) tocar(v); } else v.pause();
  }), { threshold: 0.25 });
  const tocar = (v) => {
    if (!v.src) v.src = v.dataset.src;
    v.play().catch(() => {});
  };
  $$('.vid').forEach((c) => {
    const v = $('video', c), bp = $('[data-play]', c), bs = $('[data-som]', c);
    const rotulo = bs && $('span', bs).textContent;
    v.addEventListener('play', () => { icone(bp, 'pause'); bp.setAttribute('aria-label', 'Pausar vídeo'); });
    v.addEventListener('pause', () => { icone(bp, 'play'); bp.setAttribute('aria-label', 'Reproduzir vídeo'); });
    bp.addEventListener('click', () => {
      if (v.paused) { delete v.dataset.pausado; tocar(v); } else { v.dataset.pausado = '1'; v.pause(); }
    });
    const som = (ligar) => {
      if (ligar) $$('video').forEach((o) => { if (o !== v && !o.muted) o.dispatchEvent(new Event('silenciar')); });
      if (v.dataset.somSrc) { v.src = ligar ? v.dataset.somSrc : v.dataset.src; v.loop = !ligar; }
      else if (ligar) { if (!v.src) v.src = v.dataset.src; v.currentTime = 0; }
      v.muted = !ligar;
      bs.setAttribute('aria-pressed', ligar);
      icone(bs, ligar ? 'som' : 'mudo');
      $('span', bs).textContent = ligar ? 'Desligar som' : rotulo;
      delete v.dataset.pausado;
      if (ligar || !reduzido) tocar(v);
    };
    if (bs) {
      bs.addEventListener('click', () => som(v.muted));
      v.addEventListener('silenciar', () => som(false));
      v.addEventListener('ended', () => som(false));
    }
    obs.observe(v);
  });

  /* ---------- Procedimentos: linha de progresso do carrossel ---------- */
  const barra = $('.hof__barra'), carrossel = $('.hof__lista');
  carrossel.addEventListener('scroll', () => {
    const max = carrossel.scrollWidth - carrossel.clientWidth;
    if (max > 0) barra.style.setProperty('--p', Math.max(0.125, carrossel.scrollLeft / max));
  }, { passive: true });

  /* ---------- Link da seção atual ---------- */
  const links = $$('.topo__nav a');
  const secoes = new IntersectionObserver((es) => es.forEach((e) => {
    if (!e.isIntersecting) return;
    links.forEach((a) => a.hash === `#${e.target.id}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current'));
  }), { rootMargin: '-45% 0px -50%' });
  $$('main > section[id]').forEach((s) => secoes.observe(s));

  /* =========================================================
     Animações (GSAP). Daqui para baixo, só com movimento liberado.
     ========================================================= */
  if (!window.gsap || !window.ScrollTrigger || reduzido) return;
  gsap.registerPlugin(ScrollTrigger);
  $('.ml__trilho').classList.add('anima');
  if (lenis) lenis.on('scroll', ScrollTrigger.update);
  ScrollTrigger.config({ ignoreMobileResize: true });
  const ease = 'expo.out';
  const mm = gsap.matchMedia();

  /* Rolagem horizontal presa. Criada primeiro para as seções abaixo medirem certo. */
  mm.add('(min-width: 1000px) and (min-height: 620px)', () => {
    const sec = $('.hof'), fila = $('.hof__fila');
    sec.classList.add('preso');
    const dist = () => fila.scrollWidth - innerWidth;
    const tw = gsap.to(fila, {
      x: () => -dist(), ease: 'none',
      scrollTrigger: { trigger: sec, start: 'top top', end: () => `+=${dist()}`, pin: true, scrub: true, invalidateOnRefresh: true, onUpdate: (s) => barra.style.setProperty('--p', Math.max(0.125, s.progress)) },
    });
    const fundo = gsap.to('.hof__fundo', { x: () => innerWidth - $('.hof__fundo').offsetWidth, ease: 'none', scrollTrigger: { trigger: sec, start: 'top top', end: () => `+=${dist()}`, scrub: true, invalidateOnRefresh: true } });
    // teclado: leva a rolagem até o cartão que recebeu foco
    const foco = (e) => {
      const card = e.target.closest('.proc');
      if (!card || !e.target.matches(':focus-visible')) return;
      sec.scrollLeft = 0;
      const st = tw.scrollTrigger;
      const x = Math.min(dist(), Math.max(0, card.offsetLeft + card.offsetWidth / 2 - innerWidth / 2));
      const y = st.start + x;
      lenis ? lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y);
    };
    sec.addEventListener('focusin', foco);
    return () => { fundo.kill(); sec.classList.remove('preso'); sec.removeEventListener('focusin', foco); };
  });

  /* Hero: a palavra anda mais devagar que a doutora */
  gsap.to('.hero__palavra', { y: () => innerHeight * 0.12, ease: 'none', scrollTrigger: { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: true } });
  gsap.fromTo('.cam .gigante', { y: -22 }, { y: 6, ease: 'none', scrollTrigger: { trigger: '.cam', start: 'top bottom', end: 'center center', scrub: true } });
  gsap.fromTo('.cta__palavra', { y: -50 }, { y: 0, ease: 'none', scrollTrigger: { trigger: '.cta', start: 'top bottom', end: 'top top', scrub: true } });

  /* Títulos: linha a linha. O texto original volta quando a animação acaba. */
  $$('[data-linhas]').forEach((h) => {
    gsap.set(h, { opacity: 0 });
    ScrollTrigger.create({
      trigger: h, start: 'top 86%', once: true,
      onEnter: () => {
        const original = h.innerHTML;
        const partir = (no) => [...no.childNodes].forEach((n) => {
          if (n.nodeType === 1) return partir(n);
          const fr = document.createDocumentFragment();
          n.textContent.split(/(\s+)/).forEach((p) => {
            if (!p.trim()) return fr.append(p);
            const fora = document.createElement('span'), dentro = document.createElement('span');
            fora.style.cssText = 'display:inline-block;overflow:hidden;vertical-align:top;padding:.08em .06em .2em;margin:-.08em -.06em -.2em';
            dentro.style.display = 'inline-block';
            dentro.textContent = p;
            fora.append(dentro);
            fr.append(fora);
          });
          n.replaceWith(fr);
        });
        partir(h);
        const palavras = $$('span > span', h);
        let topoAnt = null, linha = -1;
        const linhas = palavras.map((p) => {
          const t = p.parentNode.getBoundingClientRect().top;
          if (topoAnt === null || Math.abs(t - topoAnt) > 8) { linha++; topoAnt = t; }
          return linha;
        });
        gsap.set(h, { opacity: 1 });
        gsap.from(palavras, { yPercent: 120, duration: 1.1, ease, delay: (i) => linhas[i] * 0.1, onComplete: () => { h.innerHTML = original; } });
      },
    });
  });

  /* Textos e cartões sobem de leve */
  gsap.set('[data-sobe]', { y: 26, opacity: 0 });
  ScrollTrigger.batch('[data-sobe]', { start: 'top 90%', once: true, onEnter: (els) => gsap.to(els, { y: 0, opacity: 1, duration: 0.9, ease, stagger: 0.07, clearProps: 'transform' }) });

  /* Máscaras abrindo */
  $$('[data-mascara]').forEach((el) => gsap.from(el, {
    clipPath: 'inset(100% 0% 0% 0%)', duration: 1.4, ease: 'expo.inOut', clearProps: 'clipPath',
    scrollTrigger: { trigger: el.parentNode, start: 'top 80%', once: true },
  }));

  /* Contadores */
  $$('[data-contar]').forEach((el) => {
    const fim = +el.dataset.contar, o = { v: 0 };
    ScrollTrigger.create({ trigger: el, start: 'top 92%', once: true, onEnter: () => gsap.to(o, { v: fim, duration: 1.6, ease: 'power3.out', onUpdate: () => { el.textContent = Math.round(o.v); } }) });
  });

  /* Manifesto: acende palavra por palavra */
  const man = $('[data-acender]');
  man.innerHTML = man.textContent.trim().split(/\s+/).map((p) => `<span>${p}</span>`).join(' ');
  gsap.from(man.children, { opacity: 0.45, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: man, start: 'top 78%', end: 'bottom 48%', scrub: true } });

  /* 1 mL: a seringa esvazia e cada metade enche um lábio */
  const passos = $$('.ml__passos li');
  const ml = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: '.ml__trilho', start: 'top top', end: 'bottom bottom', scrub: 0.5 } });
  ml.fromTo('.gel', { attr: { y: 132, height: 130 } }, { attr: { y: 197, height: 65 }, duration: 1 }, 0.35)
    .to('.gel', { attr: { y: 262, height: 0 }, duration: 1 }, 1.6)
    .fromTo('.embolo', { y: 0 }, { y: 65, duration: 1 }, 0.35)
    .to('.embolo', { y: 130, duration: 1 }, 1.6)
    .fromTo('.nivel-sup', { attr: { y: 423 } }, { attr: { y: 325 }, duration: 1 }, 0.35)
    .fromTo('.nivel-inf', { attr: { y: 510 } }, { attr: { y: 404 }, duration: 1 }, 1.6)
    .fromTo('.meio-sup', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 1.05)
    .fromTo('.meio-inf', { opacity: 0 }, { opacity: 1, duration: 0.3 }, 2.3)
    .fromTo(passos[1], { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.4 }, 0.6)
    .fromTo(passos[2], { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.4 }, 1.85)
    .to({}, { duration: 0.35 });
  // entrada: a cena chega crescendo
  gsap.from('.ml__grade', { scale: 0.86, y: 90, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.ml__trilho', start: 'top 85%', end: 'top 10%', scrub: true } });

  /* Ortodontia: os dentes se alinham */
  const giros = [-11, 8, -6, 10, -9, 7, -10, 9];
  gsap.from('.dente', { transformOrigin: '50% 50%', rotation: (i) => giros[i], y: (i) => (i % 2 ? 11 : -7), ease: 'power2.inOut', stagger: 0.04, scrollTrigger: { trigger: '.dentes', start: 'top 90%', end: 'top 45%', scrub: 0.8 } });

  /* Botões: efeito magnético leve no desktop */
  mm.add('(hover: hover) and (pointer: fine)', () => {
    $$('.btn').forEach((b) => {
      const x = gsap.quickTo(b, 'x', { duration: 0.5, ease: 'power3' }), y = gsap.quickTo(b, 'y', { duration: 0.5, ease: 'power3' });
      b.addEventListener('pointermove', (e) => {
        const r = b.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * 0.14);
        y((e.clientY - r.top - r.height / 2) * 0.22);
      });
      b.addEventListener('pointerleave', () => { x(0); y(0); });
    });
  });

  document.fonts.ready.then(() => ScrollTrigger.refresh());
  addEventListener('load', () => ScrollTrigger.refresh());
})();
