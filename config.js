// Dados da loja. É o único ficheiro que precisas de mudar no dia a dia.
// O que ficar vazio ('') não aparece no site.
const LOJA = {
  whatsapp: '',   // só algarismos, com indicativo. Exemplo: '351' seguido do número
  email: '',
  telefone: '',
  instagram: '',  // só o nome da conta, sem @
  morada: '',
  horario: '',

  // porLeva: quantas bolachas traz cada leva, por exemplo: 'cerca de 00 bolachas'
  // preco: preço de uma leva, por exemplo: '0,00 €'
  bolachas: [
    { id: 'manteiga', porLeva: '', preco: '', cena: 'copo',
      titulo: 'Bolachas de manteiga',
      texto: 'Estendo a massa e corto-as uma a uma com um copo. É a forma que uso, e é por isso que saem redondas e lisas.' },
    { id: 'cookie', porLeva: '', preco: '', cena: 'monte',
      titulo: 'Cookies',
      texto: 'Irregulares, douradas e cheias de pepitas de chocolate, com pedaços até ao bordo.' },
  ],
};
