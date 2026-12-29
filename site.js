{
  const $ = id => document.getElementById(id);
  const TOTAL = LOJA.lugaresNoPote;
  const CHAVE = 'pote-bolachas';
  const porId = id => LOJA.bolachas.find(b => b.id === id);
  const cria = (tag, props = {}, ...filhos) => {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...filhos);
    return e;
  };
  const imagem = b => cria('img', { src: `assets/${b.id}.svg`, alt: '', width: 240, height: 240 });

  // O pote é a lista das bolachas, pela ordem em que entraram.
  let pote = [];
  try {
    const guardada = JSON.parse(localStorage.getItem(CHAVE)) || [];
    pote = guardada.filter(porId).slice(0, TOTAL);
  } catch { /* sem armazenamento, começa vazia */ }

  const quantas = id => pote.filter(x => x === id).length;

  // Lugares: filas encostadas, de baixo para cima, como num pote a sério.
  const colunas = Math.max(2, Math.round(Math.sqrt(TOTAL * 0.8)));
  const filas = Math.ceil(TOTAL / colunas);
  const largura = 92 / colunas;                 // em % da largura do pote por dentro
  const PROPORCAO = 0.88;                       // largura / altura do interior
  const subida = Math.min(largura * PROPORCAO * 0.94, (100 - largura * PROPORCAO) / Math.max(1, filas - 1));
  const lugares = Array.from({ length: TOTAL }, (_, i) => {
    const fila = Math.floor(i / colunas);
    const b = cria('button', { type: 'button', className: 'lugar' });
    b.style.width = `${largura * 1.04}%`;
    b.style.left = `${(i % colunas) * largura + (fila % 2 ? 7 : 0)}%`;
    b.style.bottom = `${fila * subida}%`;
    b.style.setProperty('--r', `${(i * 67) % 90 - 45}deg`);
    b.addEventListener('click', () => { if (pote[i]) { pote.splice(i, 1); mostra(); } });
    $('lugares').append(b);
    return b;
  });

  const linhas = LOJA.bolachas.map(b => {
    const menos = cria('button', { type: 'button', textContent: '−', ariaLabel: `Tirar ${b.nome}` });
    const mais = cria('button', { type: 'button', textContent: '+', ariaLabel: `Juntar ${b.nome}` });
    const n = cria('output');
    menos.addEventListener('click', () => { pote.splice(pote.lastIndexOf(b.id), 1); mostra(); });
    mais.addEventListener('click', () => junta(b.id));
    $('escolha').append(cria('li', {}, imagem(b), cria('b', { textContent: b.titulo }),
      cria('div', { className: 'passos' }, menos, n, mais)));

    const juntar = cria('button', { type: 'button', className: 'botao' });
    juntar.addEventListener('click', () => { abre(); junta(b.id); });
    const texto = cria('div', {}, cria('h3', { textContent: b.titulo }), cria('p', { textContent: b.texto }));
    if (b.preco) texto.append(cria('p', { className: 'preco', textContent: b.preco }));
    texto.append(juntar);
    $('receitas').append(cria('article', {}, cria('img', { src: `assets/${b.cena}.svg`, alt: '', width: 560, height: 400 }), texto));
    return { b, menos, mais, n, juntar };
  });

  function junta(id) {
    if (pote.length < TOTAL) { pote.push(id); mostra(); }
  }

  function abre() {
    $('pote').classList.add('aberta');
    $('fechada').hidden = true;
    $('aberta').hidden = false;
  }

  function mensagem() {
    const linhasTexto = LOJA.bolachas.filter(b => quantas(b.id)).map(b => `${quantas(b.id)} × ${b.nome}`);
    if (!linhasTexto.length) return '';
    const partes = ['Olá! Queria encomendar um pote com:', ...linhasTexto];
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
    $('mensagem').textContent = texto || 'O pote ainda está vazio. Junta bolachas para veres aqui a mensagem.';
    $('envio').hidden = !texto;
    $('estado').textContent = '';
    const t = encodeURIComponent(texto);
    if (LOJA.whatsapp) $('envio').querySelector('[data-w]').href = `https://wa.me/${LOJA.whatsapp}?text=${t}`;
    if (LOJA.email) $('envio').querySelector('[data-e]').href = `mailto:${LOJA.email}?subject=Encomenda%20de%20bolachas&body=${t}`;
  }

  function mostra() {
    lugares.forEach((el, i) => {
      const id = pote[i] || '';
      if (el.dataset.id === id) return;
      el.dataset.id = id;
      el.classList.toggle('cheio', !!id);
      el.disabled = !id;
      el.replaceChildren(...(id ? [imagem(porId(id))] : []));
      el.ariaLabel = id ? `Tirar ${porId(id).nome} do pote` : 'Lugar vazio';
    });
    const cheia = pote.length >= TOTAL;
    linhas.forEach(({ b, menos, mais, n, juntar }) => {
      n.textContent = quantas(b.id);
      menos.disabled = !quantas(b.id);
      mais.disabled = cheia;
      juntar.disabled = cheia;
      juntar.textContent = cheia ? 'O pote está cheio'
        : quantas(b.id) ? `Pôr mais uma (${quantas(b.id)} no pote)` : 'Pôr no pote';
    });
    $('conta').textContent = cheia ? 'Pote cheio. Está pronto a encomendar.' : `${pote.length} de ${TOTAL} bolachas no pote`;
    $('sortido').hidden = cheia;
    $('esvaziar').hidden = !pote.length;
    try { localStorage.setItem(CHAVE, JSON.stringify(pote)); } catch { /* ignora */ }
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
  $('esvaziar').addEventListener('click', () => { pote = []; mostra(); });
  $('sortido').addEventListener('click', () => {
    // Junta sempre a bolacha que está em menor número.
    while (pote.length < TOTAL) {
      pote.push(LOJA.bolachas.reduce((a, b) => (quantas(b.id) < quantas(a.id) ? b : a)).id);
    }
    mostra();
  });

  if (pote.length) abre();
  mostra();
}
