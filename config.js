// Dados da loja. É o único ficheiro que precisas de mudar no dia a dia.
// O que ficar vazio ('') não aparece no site.
const LOJA = {
  whatsapp: '',   // só algarismos, com indicativo. Exemplo: '351' seguido do número
  email: '',
  telefone: '',
  instagram: '',  // só o nome da conta, sem @
  morada: '',
  horario: '',

  lugaresNoPote: 12,

  // Para mostrar um preço, escreve-o entre plicas, por exemplo: preco: '0,00 €'
  bolachas: [
    { id: 'manteiga', nome: 'Bolacha de manteiga', preco: '', cena: 'copo',
      titulo: 'Bolachas de manteiga',
      texto: 'Estendo a massa e corto-as uma a uma com um copo. É a forma que uso, e é por isso que saem redondas e lisas.' },
    { id: 'cookie', nome: 'Cookie', preco: '', cena: 'monte',
      titulo: 'Cookies',
      texto: 'Irregulares, douradas e cheias de pepitas de chocolate, com pedaços até ao bordo.' },
  ],
};
