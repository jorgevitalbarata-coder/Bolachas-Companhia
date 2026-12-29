{
  const $ = id => document.getElementById(id);
  const MINIMO = LOJA.minimo;
  const COLUNAS = 3;      // por qualidade, dentro da lata
  const DESENHADAS = 60;  // daqui para cima as bolachas são um padrão repetido, para a lata não ter fim
  const LIMITE = 9999;
  const CHAVE = 'caixa-bolachas';
  const cria = (tag, props = {}, ...filhos) => {
    const e = Object.assign(document.createElement(tag), props);
    e.append(...filhos);
    return e;
  };
  const imagem = b => cria('img', { src: `assets/${b.id}.svg`, alt: '', width: 240, height: 240 });
  const acerta = n => Math.min(LIMITE, Math.max(0, Math.trunc(Number(n)) || 0));

  // Quantas bolachas de cada qualidade: { manteiga: 12, cookie: 15 }
  const caixa = {};
  try {
    const guardada = JSON.parse(localStorage.getItem(CHAVE)) || {};
    for (const b of LOJA.bolachas) caixa[b.id] = acerta(guardada[b.id]);
  } catch { /* sem armazenamento, começa vazia */ }

  const quantas = b => caixa[b.id] || 0;
  const conta = (n, b) => `${n} ${n === 1 ? b.uma : b.titulo.toLowerCase()}`;
  const escolhidas = () => LOJA.bolachas.filter(quantas);
  const euros = v => `${v.toFixed(2).replace('.', ',')}\u00a0€`;
  const custo = b => Math.round(quantas(b) * b.preco * 100 / MINIMO) / 100;
  const comPreco = LOJA.bolachas.every(b => b.preco > 0);
  const soma = () => euros(escolhidas().reduce((t, b) => t + custo(b), 0));
  // Cada qualidade ou não vai, ou leva pelo menos o mínimo.
  const emFalta = () => escolhidas().filter(b => quantas(b) < MINIMO);
  const pronta = () => escolhidas().length > 0 && !emFalta().length;

  const linhas = LOJA.bolachas.map(b => {
    const nome = b.titulo.toLowerCase();
    const menos = cria('button', { type: 'button', textContent: '−', ariaLabel: `Tirar uma: ${nome}` });
    const mais = cria('button', { type: 'button', textContent: '+', ariaLabel: `Pôr uma: ${nome}` });
    const doze = cria('button', { type: 'button', className: 'doze', textContent: `+${MINIMO}`, ariaLabel: `Pôr ${MINIMO}: ${nome}` });
    const numero = cria('input', { type: 'number', id: `n-${b.id}`, min: 0, max: LIMITE, inputMode: 'numeric', ariaLabel: `Quantidade de ${nome}` });
    menos.addEventListener('click', () => muda(b, quantas(b) - 1));
    mais.addEventListener('click', () => muda(b, quantas(b) + 1));
    doze.addEventListener('click', () => muda(b, quantas(b) + MINIMO));
    numero.addEventListener('input', () => muda(b, numero.value));
    numero.addEventListener('focus', () => numero.select());
    numero.addEventListener('blur', () => { numero.value = quantas(b); });
    $('escolha').append(cria('li', {}, imagem(b), cria('div', {}, cria('b', { textContent: b.titulo }), ...(b.preco ? [cria('span', { textContent: `${euros(b.preco)} cada ${MINIMO}` })] : [])),
      cria('div', { className: 'passos' }, menos, numero, mais, doze)));

    const juntar = cria('button', { type: 'button', className: 'botao' });
    juntar.addEventListener('click', () => { abre(); muda(b, quantas(b) + MINIMO); });
    const texto = cria('div', {}, cria('h2', { textContent: b.titulo }), cria('p', { textContent: b.texto }));
    if (b.preco) texto.append(cria('p', { className: 'preco', textContent: `${euros(b.preco)} cada ${MINIMO}` }));
    texto.append(juntar);
    $('receitas').append(cria('article', {}, b.foto
      ? cria('img', { className: 'foto', src: `assets/${b.foto}`, alt: b.titulo })
      : cria('img', { src: `assets/${b.cena}.svg`, alt: '', width: 560, height: 400 }), texto));

    const divisao = cria('div', { className: 'divisao', tabIndex: 0, role: 'group', ariaLabel: `Na lata: ${b.titulo.toLowerCase()}` });
    $('dentro').append(divisao);
    return { b, menos, mais, numero, juntar, divisao };
  });

  function muda(b, n) {
    const antes = quantas(b);
    caixa[b.id] = acerta(n);
    mostra();
    if (quantas(b) > antes) mostraUltima(b);
  }

  // Desce o lado até à última bolacha que entrou.
  function mostraUltima(b) {
    const { divisao } = linhas.find(l => l.b === b);
    const fila = divisao.clientWidth / COLUNAS;
    const fundo = Math.ceil(quantas(b) / COLUNAS) * fila;
    divisao.scrollTo({ top: Math.max(0, fundo + fila * 0.6 - divisao.clientHeight) });
  }

  function arruma({ b, divisao }) {
    const n = quantas(b);
    const soltas = Math.min(n, DESENHADAS);
    // Há sempre lugares vazios à espera: os que faltam para o mínimo, ou mais uma fila.
    const lugares = Math.max(MINIMO, Math.ceil((n + 1) / COLUNAS) * COLUNAS);
    const vazios = lugares - n;
    let padrao = divisao.querySelector('.padrao');
    padrao?.remove();
    divisao.querySelectorAll('.vazio').forEach(v => v.remove());
    const postas = divisao.querySelectorAll('.bolacha');
    for (let i = postas.length - 1; i >= soltas; i--) postas[i].remove();
    for (let i = postas.length; i < soltas; i++) {
      const el = cria('div', { className: 'bolacha' }, imagem(b));
      el.style.setProperty('--r', `${(i * 67) % 90 - 45}deg`);
      el.style.setProperty('--espera', `${Math.min(i - postas.length, 12) * 30}ms`);
      divisao.append(el);
    }
    const filasPadrao = Math.floor((n - soltas) / COLUNAS);
    if (filasPadrao) {
      padrao = cria('div', { className: 'padrao' });
      padrao.style.aspectRatio = `${COLUNAS} / ${filasPadrao}`;
      padrao.style.backgroundImage = `url(assets/${b.id}.svg)`;
      divisao.append(padrao);
    }
    const resto = n - soltas - filasPadrao * COLUNAS;
    for (let i = 0; i < resto; i++) {
      const el = cria('div', { className: 'vazio cheia' }, imagem(b));
      divisao.append(el);
    }
    for (let i = 0; i < vazios; i++) divisao.append(cria('div', { className: 'vazio' }));
  }

  const CONVITE = $('convite').textContent;
  function abre(sim = true) {
    const lata = $('caixa');
    if (lata.classList.contains('aberta') === sim) return;
    lata.classList.toggle('aberta', sim);
    lata.classList.toggle('fechada', !sim);
    $('dentro').inert = !sim;
    $('fechada').hidden = sim;
    $('aberta').hidden = !sim;
    const n = LOJA.bolachas.reduce((t, b) => t + quantas(b), 0);
    $('convite').textContent = n ? `A tua lata tem ${escolhidas().map(b => conta(quantas(b), b)).join(' e ')}. Abre-a para mudares o que lá está.` : CONVITE;
  }

  function aviso() {
    if (!escolhidas().length) return `Põe pelo menos ${MINIMO} da mesma qualidade.`;
    const f = emFalta().map(b => conta(MINIMO - quantas(b), b));
    if (!f.length) return '';
    const uma = emFalta().length === 1 && MINIMO - quantas(emFalta()[0]) === 1;
    return `${uma ? 'Falta' : 'Faltam'} ${f.join(' e ')} para o mínimo de ${MINIMO}${f.length > 1 ? ' de cada' : ''}.`;
  }

  function mensagem() {
    if (!pronta()) return '';
    const partes = ['Olá! Queria encomendar:', ...escolhidas().map(b => conta(quantas(b), b) + (comPreco ? `: ${euros(custo(b))}` : ''))];
    if (comPreco) partes.push(`Total: ${soma()}`);
    const dia = $('dia').value;
    if (dia) partes.push('', `Para o dia ${dia.split('-').reverse().join('/')}`);
    const notas = $('notas').value.trim();
    if (notas) partes.push('', `Notas: ${notas}`);
    const nome = $('nome').value.trim();
    if (nome) partes.push('', nome);
    return partes.join('\n');
  }

  function mostraOpcoes(sim) {
    $('opcoes').hidden = !sim;
    $('enviar').setAttribute('aria-expanded', sim);
    if (sim) $('opcoes').scrollIntoView({ block: 'nearest' });
  }

  function mostraMensagem() {
    const texto = mensagem();
    $('mensagem').textContent = texto || aviso();
    $('envio').hidden = !texto;
    if (!texto) mostraOpcoes(false);
    const t = encodeURIComponent(texto);
    if (LOJA.whatsapp) $('envio').querySelector('[data-w]').href = `https://wa.me/${LOJA.whatsapp}?text=${t}`;
    if (LOJA.email) $('envio').querySelector('[data-e]').href = `mailto:${LOJA.email}?subject=Encomenda%20de%20bolachas&body=${t.replaceAll('%0A', '%0D%0A')}`;
  }

  function mostra() {
    linhas.forEach(l => {
      const n = quantas(l.b);
      arruma(l);
      if (document.activeElement !== l.numero || acerta(l.numero.value) !== n) l.numero.value = n;
      l.menos.disabled = !n;
      l.mais.disabled = l.juntar.disabled = n >= LIMITE;
      l.juntar.textContent = n ? `Pôr mais ${MINIMO} (já tens ${n})` : `Pôr ${MINIMO} na lata`;
    });
    $('conta').textContent = pronta()
      ? `${escolhidas().map(b => conta(quantas(b), b)).join(' e ')}. Já podes encomendar.`
      : aviso();
    const n = LOJA.bolachas.reduce((t, b) => t + quantas(b), 0);
    $('total').textContent = n ? `(${n})` : '';
    $('soma').textContent = comPreco && pronta() ? `Total: ${soma()}` : '';
    $('rever').hidden = !pronta();
    $('esvaziar').hidden = !escolhidas().length;
    try { localStorage.setItem(CHAVE, JSON.stringify(caixa)); } catch { /* ignora */ }
    mostraMensagem();
  }

  // Envio: o botão abre as opções. Só aparecem os canais preenchidos em config.js.
  const numeroBonito = LOJA.whatsapp.replace(/^351(\d{3})(\d{3})(\d{3})$/, '+351 $1 $2 $3');
  const opcao = (nome, detalhe, marca) => {
    const a = cria('a', { className: 'opcao' }, cria('b', { textContent: nome }), cria('span', { textContent: detalhe }));
    a.dataset[marca] = '';
    $('opcoes').append(a);
    return a;
  };
  if (LOJA.whatsapp) Object.assign(opcao('WhatsApp', numeroBonito, 'w'), { target: '_blank', rel: 'noopener' });
  if (LOJA.email) opcao('Email', LOJA.email, 'e');
  $('enviar').addEventListener('click', () => mostraOpcoes($('opcoes').hidden));

  const contacto = (texto, href) => $('contactos').append(cria('li', {}, href ? cria('a', { href, textContent: texto }) : texto));
  if (LOJA.morada) contacto(LOJA.morada);
  if (LOJA.horario) contacto(LOJA.horario);
  if (LOJA.telefone) contacto(LOJA.telefone, `tel:${LOJA.telefone.replace(/\s/g, '')}`);
  if (LOJA.whatsapp) contacto(`WhatsApp: ${numeroBonito}`, `https://wa.me/${LOJA.whatsapp}`);
  if (LOJA.email) contacto(LOJA.email, `mailto:${LOJA.email}`);
  if (LOJA.instagram) contacto(`Instagram: ${LOJA.instagram}`, `https://www.instagram.com/${LOJA.instagram}/`);

  // Informações
  const linha = (onde, titulo, ...textos) => $(onde).append(cria('dt', { textContent: titulo }), ...textos.map(t => cria('dd', { textContent: t })));
  for (const b of LOJA.bolachas) {
    const textos = [];
    if (b.ingredientes) textos.push(b.ingredientes);
    if (b.alergenios) textos.push(`Alergénios: ${b.alergenios}`);
    if (!b.ingredientes || !b.alergenios) textos.push(b.ingredientes || b.alergenios
      ? 'Para mais detalhes, pergunta-me antes de encomendares.'
      : 'Pede-me a lista de ingredientes e alergénios antes de encomendares.');
    linha('ingredientes', b.titulo, ...textos);
  }
  const dias = LOJA.antecedenciaDias;
  linha('condicoes', 'Entrega', LOJA.entrega || 'Combinamos o sítio e a hora por mensagem.');
  linha('condicoes', 'Pagamento', LOJA.pagamento || 'Combinamos por mensagem.');
  linha('condicoes', 'Antecedência', dias
    ? `Encomenda com pelo menos ${dias} ${dias === 1 ? 'dia' : 'dias'} de antecedência.`
    : 'Diz-me para que dia queres e eu respondo se consigo.');
  linha('condicoes', 'Quantidade mínima', `${MINIMO} de cada qualidade que escolheres.`);

  const hoje = new Date();
  hoje.setDate(hoje.getDate() + dias);
  $('dia').min = [hoje.getFullYear(), hoje.getMonth() + 1, hoje.getDate()].map(n => String(n).padStart(2, '0')).join('-');
  $('form').addEventListener('input', mostraMensagem);
  $('form').addEventListener('submit', e => e.preventDefault());
  $('abrir').addEventListener('click', () => { abre(); $('escolha').querySelector('button:not(:disabled)')?.focus({ preventScroll: true }); });
  $('fechar').addEventListener('click', () => { abre(false); $('abrir').focus({ preventScroll: true }); });
  $('dentro').inert = true;
  $('esvaziar').addEventListener('click', () => { LOJA.bolachas.forEach(b => { caixa[b.id] = 0; }); mostra(); linhas.forEach(l => l.divisao.scrollTo({ top: 0 })); });

  // Abas: a página aberta está no endereço (#bolachas), por isso o botão de voltar funciona.
  const abas = [...document.querySelectorAll('.abas a')];
  function mudaAba(comFoco) {
    const pedida = location.hash.slice(1);
    const ativa = abas.some(a => a.dataset.aba === pedida) ? pedida : 'inicio';
    document.body.dataset.aba = ativa;
    abas.forEach(a => {
      const esta = a.dataset.aba === ativa;
      esta ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
      $(a.dataset.aba).hidden = !esta;
    });
    if (comFoco) scrollTo({ top: 0, behavior: 'instant' });
  }
  addEventListener('hashchange', () => mudaAba(true));
  mudaAba(false);

  if (escolhidas().length) abre();
  mostra();
}
