// Dados da loja. É o único ficheiro que precisas de mudar no dia a dia.
// O que ficar vazio ('') não aparece no site.
const LOJA = {
  whatsapp: '',   // só algarismos, com indicativo. Exemplo: '351' seguido do número
  email: '',
  telefone: '',
  instagram: '',  // só o nome da conta, sem @
  morada: '',
  horario: '',

  minimo: 12,     // mínimo de cada qualidade para encomendar

  // preco: escreve como queres que apareça, por exemplo: '0,00 € cada 12'
  bolachas: [
    { id: 'manteiga', uma: 'bolacha de manteiga', preco: '', cena: 'monte-manteiga',
      titulo: 'Bolachas de manteiga',
      texto: 'Redondas, lisas e douradas, com sabor a manteiga.' },
    { id: 'cookie', uma: 'cookie', preco: '', cena: 'monte',
      titulo: 'Cookies',
      texto: 'Irregulares, douradas e cheias de pepitas de chocolate, com pedaços até ao bordo.' },
  ],
};
