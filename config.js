// Dados da loja. É o único ficheiro que precisas de mudar no dia a dia.
// O que ficar vazio ('') não aparece no site.
const LOJA = {
  whatsapp: '351926858241',   // só algarismos, com indicativo
  email: 'jorge.vital.barata@gmail.com',
  telefone: '',
  instagram: '',  // só o nome da conta, sem @
  morada: '',
  horario: '',

  // Aba Informações. O que ficar vazio diz ao cliente para combinar contigo por mensagem.
  entrega: '',            // onde se levanta, se entregas, zona e custo
  pagamento: 'Em dinheiro, na hora em que recebes as bolachas.',   // como te pagam
  antecedenciaDias: 0,    // dias que precisas; o calendário bloqueia os dias antes disso

  minimo: 12,     // mínimo de cada qualidade para encomendar

  // preco: euros por cada 12 (o mínimo). Uma a mais paga a sua parte. Com 0 não aparece preço.
  // ingredientes e alergenios: texto livre. Com alergénios, confirma sempre os rótulos do que usas.
  // foto: nome do ficheiro em assets, por exemplo 'foto-cookies.jpg'. Vazio mostra o desenho.
  bolachas: [
    { id: 'manteiga', uma: 'bolacha de manteiga', preco: 3, cena: 'monte-manteiga',
      titulo: 'Bolachas de manteiga',
      texto: 'Redondas, lisas e douradas, com sabor a manteiga.',
      ingredientes: 'Açúcar, manteiga, farinha de trigo e ovos.', alergenios: 'trigo (glúten), leite e ovos.', foto: '' },
    { id: 'cookie', uma: 'cookie', preco: 6, cena: 'monte',
      titulo: 'Cookies',
      texto: 'Irregulares, douradas e cheias de pepitas de chocolate, com pedaços até ao bordo.',
      ingredientes: '', alergenios: '', foto: '' },
  ],
};
