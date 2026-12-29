{
  const $ = id => document.getElementById(id);
  const LUGARES = 12;   // bolachas desenhadas no pote, só ilustração
  const MAXIMO = 20;    // levas de cada bolacha por encomenda
  const CHAVE = 'levas-bolachas';
  const porId = id => LOJA.bolachas.find(b => b.id === id);
  const cria = (tag, props = {}, ...filhos) => {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...filhos);
    return e;
  };
  const imagem = b => cria('img', { src: `assets/${b.id}.svg`, alt: '', width: 240, height: 240 });

  // Quantas levas de cada bolacha: { manteiga: 1, cookie: 2 }
  let levas = {};
  try {
    const guardadas = JSON.parse(localStorage.getItem(CHAVE)) || {};
    for (const b of LOJA.bolachas) {
      const n = Math.trunc(Number(guardadas[b.id]));
      if (n > 0) levas[b.id] = Math.min(n, MAXIMO);
    }
  } catch { /* sem armazenamento, começa vazia */ }

  const quantas = id => levas[id] || 0;
  const total = () => LOJA.bolachas.reduce((t, b) => t + quantas(b.id), 0);
  const frase = b => `${quantas(b.id)} ${quantas(b.id) === 1 ? 'leva' : 'levas'} de ${b.titulo.toLowerCase()}`;

  // Lugares: filas encostadas, de baixo para cima, como num pote a sério.
  const colunas = Math.max(2, Math.round(Math.sqrt(LUGARES * 0.8)));
  const filas = Math.ceil(LUGARES / colunas);
  const largura = 92 / colunas;                 // em % da largura do pote por dentro
  const PROPORCAO = 0.88;                       // largura / altura do interior
  const subida = Math.min(largura * PROPORCAO * 0.94, (100 - largura * PROPORCAO) / Math.max(1, filas - 1));
  const lugares = Array.from({ length: LUGARES }, (_, i) => {
    const fila = Math.floor(i / colunas);
    const b = cria('div', { className: 'lugar' });
    b.style.width = `${largura * 1.04}%`;
    b.style.left = `${(i % colunas) * largura + (fila % 2 ? 7 : 0)}%`;
    b.style.bottom = `${fila * subida}%`;
    b.style.setProperty('--r', `${(i * 67) % 90 - 45}deg`);
    b.style.setProperty('--espera', `${i * 35}ms`);
    $('lugares').append(b);
    return b;
  });

  const linhas = LOJA.bolachas.map(b => {
    const menos = cria('button', { type: 'button', textContent: '−', ariaLabel: `Tirar uma leva de ${b.titulo.toLowerCase()}` });
    const mais = cria('button', { type: 'button', textContent: '+', ariaLabel: `Juntar uma leva de ${b.titulo.toLowerCase()}` });
    const n = cria('output');
    menos.addEventListener('click', () => muda(b.id, -1));
    mais.addEventListener('click', () => muda(b.id, 1));
    $('escolha').append(cria('li', {}, imagem(b), cria('b', { textContent: b.titulo }),
      cria('div', { className: 'passos' }, menos, n, mais)));

    const juntar = cria('button', { type: 'button', className: 'botao' });
    juntar.addEventListener('click', () => { abre(); muda(b.id, 1); });
    const texto = cria('div', {}, cria('h3', { textContent: b.titulo }), cria('p', { textContent: b.texto }));
    if (b.porLeva) texto.append(cria('p', { textContent: `Cada leva traz ${b.porLeva}.` }));
    if (b.preco) texto.append(cria('p', { className: 'preco', textContent: `${b.preco} por leva` }));
    texto.append(juntar);
    $('receitas').append(cria('article', {}, cria('img', { src: `assets/${b.cena}.svg`, alt: '', width: 560, height: 400 }), texto));
    return { b, menos, mais, n, juntar };
  });

  function muda(id, passo) {
    levas[id] = Math.min(MAXIMO, Math.max(0, quantas(id) + passo));
    mostra();
  }

  // O pote enche com a primeira leva e mistura as bolachas na proporção pedida.
  function recheio() {
    if (!total()) return [];
    const postas = {};
    return Array.from({ length: LUGARES }, (_, i) => {
      const falta = b => (quantas(b.id) / total()) * (i + 1) - (postas[b.id] || 0);
      const { id } = LOJA.bolachas.reduce((a, b) => (falta(b) > falta(a) + 1e-9 ? b : a));
      postas[id] = (postas[id] || 0) + 1;
      return id;
    });
  }

  function abre() {
    $('pote').classList.add('aberta');
    $('fechada').hidden = true;
    $('aberta').hidden = false;
  }

  function mensagem() {
    if (!total()) return '';
    const partes = ['Olá! Queria encomendar:', ...LOJA.bolachas.filter(b => quantas(b.id)).map(frase)];
    const dia = $('dia').value;
    if (dia) partes.push('', `Para o dia ${dia.split('-').reverse().join('/')}`);
    const notas = $('notas').value.trim();
    if (notas) partes.push('', `Notas: ${notas}`);
    const nome = $('nome').value.trim();
    if (nome) partes.push('', nome);
    return partes.join('\n');
  }

  function mostraMensagem() {
    const texto = mensagem();
    $('mensagem').textContent = texto || 'Ainda não escolheste nenhuma leva. Escolhe pelo menos uma para veres aqui a mensagem.';
    $('envio').hidden = !texto;
    $('estado').textContent = '';
    const t = encodeURIComponent(texto);
    if (LOJA.whatsapp) $('envio').querySelector('[data-w]').href = `https://wa.me/${LOJA.whatsapp}?text=${t}`;
    if (LOJA.email) $('envio').querySelector('[data-e]').href = `mailto:${LOJA.email}?subject=Encomenda%20de%20bolachas&body=${t}`;
  }

  function mostra() {
    const pote = recheio();
    lugares.forEach((el, i) => {
      const id = pote[i] || '';
      if ((el.dataset.id || '') === id) return;
      el.dataset.id = id;
      el.replaceChildren(...(id ? [imagem(porId(id))] : []));
    });
    linhas.forEach(({ b, menos, mais, n, juntar }) => {
      n.textContent = quantas(b.id);
      menos.disabled = !quantas(b.id);
      mais.disabled = juntar.disabled = quantas(b.id) >= MAXIMO;
      juntar.textContent = quantas(b.id) ? `Juntar outra leva (já tens ${quantas(b.id)})` : 'Encomendar uma leva';
    });
    const escolhidas = LOJA.bolachas.filter(b => quantas(b.id)).map(frase);
    $('conta').textContent = escolhidas.length ? escolhidas.join(' e ') : 'Escolhe quantas levas queres de cada.';
    $('rever').hidden = $('esvaziar').hidden = !escolhidas.length;
    try { localStorage.setItem(CHAVE, JSON.stringify(levas)); } catch { /* ignora */ }
    mostraMensagem();
  }

  // Envio: só aparecem os canais preenchidos em config.js.
  if (LOJA.whatsapp) {
    const a = cria('a', { className: 'botao', textContent: 'Enviar por WhatsApp' });
    a.dataset.w = '';
    $('envio').append(a);
  }
  if (LOJA.email) {
    const a = cria('a', { className: LOJA.whatsapp ? 'ligeiro' : 'botao', textContent: 'Enviar por email' });
    a.dataset.e = '';
    $('envio').append(a);
  }
  const copiar = cria('button', { type: 'button', className: LOJA.whatsapp || LOJA.email ? 'ligeiro' : 'botao', textContent: 'Copiar mensagem' });
  copiar.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(mensagem());
      $('estado').textContent = 'Mensagem copiada.';
    } catch {
      getSelection().selectAllChildren($('mensagem'));
      $('estado').textContent = 'Não foi possível copiar. O texto ficou selecionado: copia-o à mão.';
    }
  });
  $('envio').append(copiar);

  const contacto = (texto, href) => $('contactos').append(cria('li', {}, href ? cria('a', { href, textContent: texto }) : texto));
  if (LOJA.morada) contacto(LOJA.morada);
  if (LOJA.horario) contacto(LOJA.horario);
  if (LOJA.telefone) contacto(LOJA.telefone, `tel:${LOJA.telefone.replace(/\s/g, '')}`);
  if (LOJA.email) contacto(LOJA.email, `mailto:${LOJA.email}`);
  if (LOJA.instagram) contacto(`Instagram: ${LOJA.instagram}`, `https://www.instagram.com/${LOJA.instagram}/`);

  const hoje = new Date();
  $('dia').min = [hoje.getFullYear(), hoje.getMonth() + 1, hoje.getDate()].map(n => String(n).padStart(2, '0')).join('-');
  $('form').addEventListener('input', mostraMensagem);
  $('form').addEventListener('submit', e => e.preventDefault());
  $('abrir').addEventListener('click', () => { abre(); $('escolha').querySelector('button:not(:disabled)')?.focus({ preventScroll: true }); });
  $('esvaziar').addEventListener('click', () => { levas = {}; mostra(); });

  if (total()) abre();
  mostra();
}
