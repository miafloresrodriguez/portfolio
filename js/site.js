{
  const raiz = document.documentElement;
  const guardar = (k, v) => { try { localStorage.setItem(k, v) } catch {} };
  const leer = k => { try { return localStorage.getItem(k) } catch { return null } };
  const $ = (s, d = document) => d.querySelector(s), $$ = (s, d = document) => [...d.querySelectorAll(s)];

  /* ---- Selección de proyectos ----
     Para agregar uno: copia un bloque, cambia los textos (es/en) y pon la imagen en img/. */
  const seleccion = [
    { img: 'unitec-reel', w: 672, h: 1096, alt: { es: 'Fotograma del reel: un estudiante pide pasar en la garita y arriba se lee «Antes de entrar a un sitio web»', en: 'Reel still: a student asks to be let through at the gate, under the caption “Before entering a website”' },
      titulo: { es: 'Lanzamiento del nuevo sitio web de UNITEC', en: 'UNITEC’s new website launch' },
      texto: { es: 'Reel del plan de comunicación propuesto para el lanzamiento del nuevo sitio web de la universidad.', en: 'A reel from the communication plan proposed for the launch of the university’s new website.' },
      rol: { es: 'Concepto, producción y edición final', en: 'Concept, production and final edit' },
      estado: { es: 'Publicado en marzo de 2026', en: 'Published March 2026' },
      url: 'https://www.instagram.com/reel/DWCB7SLkW3r/', enlace: { es: 'Ver el reel en Instagram', en: 'Watch the reel on Instagram' } },
    { img: 'animador-reel', w: 672, h: 1096, alt: { es: 'Fotograma del video: Rommel Bonilla, estudiante de Animación Digital, habla a cámara', en: 'Video still: Rommel Bonilla, a Digital Animation student, speaks to camera' },
      titulo: { es: 'Animador destacado', en: 'Featured animator' },
      texto: { es: 'Pieza sobre Rommel Bonilla, estudiante de Animación Digital en UNITEC: su proceso creativo y el uso ético de la inteligencia artificial en su arte.', en: 'A piece on Rommel Bonilla, a Digital Animation student at UNITEC: his creative process and the ethical use of AI in his art.' },
      rol: { es: 'Conceptualización, producción y edición', en: 'Concept, production and editing' },
      estado: { es: 'Publicado en junio de 2026', en: 'Published June 2026' },
      url: 'https://www.instagram.com/reel/DZ2i0HmADJ9/', enlace: { es: 'Ver el video en Instagram', en: 'Watch the video on Instagram' } },
    { img: 'corto-2323', w: 709, h: 880, alt: { es: 'Afiche de 23:23: varias manos asoman por una puerta entreabierta', en: '23:23 poster: several hands reach around a half-open door' },
      titulo: { es: '23:23', en: '23:23' },
      texto: { es: 'Ejercicio audiovisual académico basado en el cortometraje «Shut the door at 10:04», realizado por un equipo de diez personas para el curso Producción Audiovisual I.', en: 'An academic film exercise based on the short “Shut the door at 10:04”, made by a team of ten for the course Audiovisual Production I.' },
      rol: { es: 'Productora: planificación, coordinación y gestión', en: 'Producer: planning, coordination and management' },
      estado: { es: 'Trabajo académico', en: 'Academic work' },
      url: 'https://www.youtube.com/watch?v=hHCwtcmdRPQ', enlace: { es: 'Ver el corto en YouTube', en: 'Watch the short on YouTube' } },
  ];

  let idioma = leer('mf-idioma') || 'es';
  const traducibles = $$('[data-en]').map(e => ({ e, es: e.innerHTML, en: e.dataset.en }));
  const atributos = $$('[data-en-label]').map(e => ({ e, a: e.hasAttribute('alt') ? 'alt' : 'aria-label', en: e.dataset.enLabel })).map(o => ({ ...o, es: o.e.getAttribute(o.a) }));
  const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  function pintarSeleccion() {
    const t = o => esc(o[idioma]);
    $('#seleccion-lista').innerHTML = seleccion.map(p => `
      <li>
        <div class="pegada"><img src="img/${p.img}.webp" width="${p.w}" height="${p.h}" loading="lazy" alt="${t(p.alt)}"></div>
        <div class="txt">${p.estado ? `<span class="sello">${t(p.estado)}</span>` : ''}<h3>${t(p.titulo)}</h3><p>${t(p.texto)}</p>
        ${p.rol ? `<p class="rol"><b>${idioma === 'es' ? 'Mi rol' : 'My role'}</b> ${t(p.rol)}</p>` : ''}
        ${p.nota ? `<span class="nota">${t(p.nota)}</span>` : ''}
        ${p.url ? `<a href="${p.url}" target="_blank" rel="noopener">${t(p.enlace)}</a>` : ''}</div>
      </li>`).join('');
  }
  function ponerIdioma(l) {
    idioma = l === 'en' ? 'en' : 'es'; raiz.lang = idioma; guardar('mf-idioma', idioma);
    traducibles.forEach(o => o.e.innerHTML = o[idioma]);
    atributos.forEach(o => o.e.setAttribute(o.a, o[idioma]));
    $$('.idioma button').forEach(b => b.setAttribute('aria-pressed', b.value === idioma));
    pintarSeleccion(); observar();
  }
  $$('.idioma button').forEach(b => b.addEventListener('click', () => ponerIdioma(b.value)));

  /* ---- Subrayados que se trazan ---- */
  const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const ojo = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.remove('espera'); ojo.unobserve(x.target) } }), { rootMargin: '0px 0px -18% 0px' });
  function observar() { if (!quieto) $$('mark:not([data-visto])').forEach(m => { m.dataset.visto = 1; m.classList.add('espera'); ojo.observe(m) }) }

  /* ---- Vistas: portada y casos, según el # de la dirección ---- */
  const vistas = $$('.vista'), nombre = document.title;
  function ruta(primera) {
    const id = location.hash.slice(1); const caso = vistas.find(v => v.id === id && v.classList.contains('caso'));
    vistas.forEach(v => v.hidden = caso ? v !== caso : v.classList.contains('caso'));
    document.title = caso ? $('h1', caso).textContent.trim() + ' | Mía Flores' : nombre;
    $$('.cab nav a').forEach(a => a.toggleAttribute('aria-current', caso ? a.hash === '#proyectos' : a.hash === '#' + id));
    const destino = caso ? null : id && document.getElementById(id);
    if (destino) destino.scrollIntoView({ behavior: 'instant' });
    else if (!primera || caso) { scrollTo({ top: 0, behavior: 'instant' }); if (!primera && caso) $('h1', caso).focus({ preventScroll: true }) }
  }
  addEventListener('hashchange', () => ruta(false));
  $$('.cab nav a, .cab .logo').forEach(a => a.addEventListener('click', () => { if (a.hash === location.hash) ruta(false) }));

  /* ---- Carruseles ---- */
  $$('.tira').forEach(t => {
    const lista = $('ul', t), mover = d => lista.scrollBy({ left: d * (lista.firstElementChild.offsetWidth + 20), behavior: quieto ? 'auto' : 'smooth' });
    $('.ant', t).addEventListener('click', () => mover(-1)); $('.sig', t).addEventListener('click', () => mover(1));
    lista.addEventListener('keydown', e => { if (e.key === 'ArrowRight') { e.preventDefault(); mover(1) } if (e.key === 'ArrowLeft') { e.preventDefault(); mover(-1) } });
  });

  /* ---- Ampliar piezas ---- */
  const visor = $('#visor');
  document.addEventListener('click', e => {
    const b = e.target.closest('.ampliar'); if (!b) return;
    const i = $('img', b), v = $('img', visor); v.src = i.src; v.alt = i.alt; visor.showModal();
  });
  visor.addEventListener('click', e => { if (e.target.tagName !== 'IMG') visor.close() });

  /* ---- Copiar correo ---- */
  $('#copiar').addEventListener('click', async e => {
    const b = e.currentTarget, si = idioma === 'es' ? 'Correo copiado' : 'Email copied', no = idioma === 'es' ? 'Selecciona el correo para copiarlo' : 'Select the address to copy it';
    const antes = b.textContent; try { await navigator.clipboard.writeText($('#correo').textContent.trim()); b.textContent = si } catch { b.textContent = no }
    setTimeout(() => b.textContent = antes, 2200);
  });

  raiz.classList.add('js');
  ponerIdioma(idioma);
  ruta(true);
}
