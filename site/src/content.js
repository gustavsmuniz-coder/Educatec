export const content = {
  school: 'CEEINFOR Mãe Stella',
  event: 'Bahia Tech Experience',
  hero: {
    title: 'Realidade virtual para explorar o que se aprende em sala',
    subtitle: 'Conheça o EducaTech VR, projeto de realidade virtual do CEEINFOR Mãe Stella.',
    media: null,
  },
  lab: {
    label: 'Modelo do Unity',
    description: 'Gire o modelo do laboratório ou selecione um pavimento para ver seu interior.',
  },
  stations: [
    {
      id: 'terreo',
      title: 'Térreo',
      description: 'Veja a entrada, as salas e as áreas de circulação do térreo.',
      media: null,
    },
    {
      id: 'primeiro-andar',
      title: 'Primeiro andar',
      description: 'Explore a distribuição das salas e o corredor do primeiro andar.',
      media: null,
    },
    {
      id: 'segundo-andar',
      title: 'Segundo andar',
      description: 'Conheça o segundo andar do modelo, com carteiras, quadros e uma área de prática em realidade virtual.',
      media: null,
    },
  ],
  activity: {
    media: {
      type: 'video',
      src: 'midias/demo-maquete-ceeinfor.webm',
      poster: 'midias/demo-maquete-ceeinfor.webp',
      alt: 'Vídeo da maquete interativa do CEEINFOR, com vista externa e dos três pavimentos.',
      caption: 'Demonstração da maquete interativa no navegador, sem áudio.',
    },
    captions: [
      { title: 'O desafio', description: 'Reconhecer como os espaços de prática do CEEINFOR Mãe Stella se organizam e identificar onde acontecem as atividades de aula.' },
      { title: 'Dentro da experiência', description: 'O aluno explora o prédio virtual, observa salas e corredores e compara os três pavimentos. A maquete do site mostra esses ambientes no navegador.' },
      { title: 'O que a atividade trabalha', description: 'A atividade desenvolve orientação espacial e leitura de ambientes em 3D ao relacionar a posição das salas, dos acessos e do mobiliário.' },
    ],
  },
  gallery: [
    { title: 'Caneca', category: 'Primeiros exercícios no Blender', description: 'O exercício apresenta a modelagem de um objeto do cotidiano, com atenção ao volume do corpo e à forma da alça.', mesh: null, final: null },
    { title: 'Donut', category: 'Primeiros exercícios no Blender', description: 'A peça explora uma forma arredondada com abertura central e permite observar como o volume e as proporções definem a silhueta.', mesh: null, final: null },
  ],
  recentWork: [
    {
      title: 'Rampa lateral do ED.01',
      category: 'Modelagem no Blender',
      description: 'A modelagem reúne os trechos da rampa, os patamares e os guarda-corpos usados na maquete do Unity.',
      final: { type: 'image', src: 'midias/rampa-lateral-ed01.jpg', alt: 'Vista do modelo da rampa lateral e seus guarda-corpos no Blender' },
    },
    {
      title: 'Estacionamento frontal do ED.01',
      category: 'Modelagem no Blender',
      description: 'A vista do Blender mostra o acesso de veículos, as vagas e a faixa de pedestres da área frontal.',
      final: { type: 'image', src: 'midias/estacionamento-frontal-ed01.jpg', alt: 'Vista do modelo do estacionamento frontal com vagas e faixa de pedestres no Blender' },
    },
  ],
  team: [
    { name: 'Ricardo Veloso', description: '', media: null },
    { name: 'Lorena Santana', description: '', media: null },
    { name: 'Daniel Gregório', description: '', media: null },
    { name: 'Gustavo Suzart', description: '', media: null },
  ],
}
