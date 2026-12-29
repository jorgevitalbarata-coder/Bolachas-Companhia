// Dados da loja. É o único ficheiro que precisas de mudar no dia a dia.
// O que ficar vazio ('') não aparece no site.
const LOJA = {
  whatsapp: '351926858241',   // só algarismos, com indicativo
  email: 'jorge.vital.barata@gmail.com',
  telefone: '',
  instagram: '',  // só o nome da conta, sem @
  morada: '',
  horario: '',

  minimo: 12,     // mínimo de cada qualidade para encomendar

  // preco: euros por cada 12 (o mínimo). Uma a mais paga a sua parte. Com 0 não aparece preço.
  bolachas: [
    { id: 'manteiga', uma: 'bolacha de manteiga', preco: 3, cena: 'monte-manteiga',
      titulo: 'Bolachas de manteiga',
      texto: 'Redondas, lisas e douradas, com sabor a manteiga.' },
    { id: 'cookie', uma: 'cookie', preco: 6, cena: 'monte',
      titulo: 'Cookies',
      texto: 'Irregulares, douradas e cheias de pepitas de chocolate, com pedaços até ao bordo.' },
  ],
};
