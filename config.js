// Dados da loja. É o único ficheiro que precisas de mudar no dia a dia.
// O que ficar vazio ('') não aparece no site.
const LOJA = {
  whatsapp: '',   // só algarismos, com indicativo. Exemplo: '351' seguido do número
  email: '',
  telefone: '',
  instagram: '',  // só o nome da conta, sem @
  morada: '',
  horario: '',

  lugaresNaLata: 12,

  // Para mostrar um preço, escreve-o entre plicas, por exemplo: preco: '0,00 €'
  bolachas: [
    { id: 'pepitas',  nome: 'Pepitas de chocolate',  preco: '', texto: 'Redonda e irregular, com pedaços de chocolate até ao bordo.' },
    { id: 'manteiga', nome: 'Bolacha de manteiga',   preco: '', texto: 'Dourada e lisa, com o bordo recortado às ondas.' },
    { id: 'grelha',   nome: 'Bolacha de grelha',     preco: '', texto: 'Dourada, com losangos marcados por cima.' },
    { id: 'areada',   nome: 'Bolacha areada',        preco: '', texto: 'Clara e picada, daquelas que deixam migalhas.' },
  ],
};
