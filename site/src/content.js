export const content = {
  event: 'Bahia Tech Experience',
  hero: {
    title: 'Realidade virtual para explorar o que se aprende em sala',
    subtitle: 'Conheça o EducaTech VR, um projeto educacional de realidade virtual.',
    media: null,
  },
  lab: {
    label: 'Modelo do Unity',
    description: 'Gire o modelo do laboratório ou selecione um pavimento para ver seu interior.',
  },
  project: {
    description: 'O EducaTech VR propõe implantar um laboratório de realidade virtual no CEEINFOR Mãe Stella, em Salvador (BA). A maquete interativa e a visita virtual apresentam como os espaços do laboratório poderiam ser organizados.',
    applications: [
      { title: 'Ciências', description: 'Explorar o corpo humano em 3D e visualizar fenômenos científicos difíceis de observar em sala.' },
      { title: 'História e cultura', description: 'Visitar museus, ambientes históricos e lugares distantes em experiências virtuais.' },
      { title: 'Prática e simulação', description: 'Realizar atividades em ambientes virtuais controlados, com orientação do professor e reflexão depois da experiência.' },
    ],
    research: 'O trabalho de conclusão de curso (TCC) se baseou em revisão bibliográfica e análise qualitativa. A proposta é começar com um piloto no CEEINFOR Mãe Stella para acompanhar o interesse, a participação e a aprendizagem dos estudantes.',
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
      src: 'midias/visita-laboratorio.mp4',
      poster: 'midias/visita-laboratorio.webp',
      alt: 'Visita virtual ao laboratório, da fachada às salas de robótica, informática e realidade virtual.',
      caption: 'Visita guiada ao laboratório virtual, com trilha instrumental.',
      captions: 'midias/visita-laboratorio-pt.vtt',
      captionsEn: 'midias/visita-laboratorio-en.vtt',
    },
    captions: [
      { title: 'O desafio', description: 'Reconhecer como os espaços de prática do laboratório se organizam e identificar onde acontecem as atividades de aula.' },
      { title: 'Dentro da experiência', description: 'O aluno explora o prédio virtual, observa salas e corredores e compara os três pavimentos. A maquete do site mostra esses ambientes no navegador.' },
      { title: 'O que a atividade trabalha', description: 'A atividade propõe praticar orientação espacial e leitura de ambientes em 3D observando a posição das salas, dos acessos e do mobiliário.' },
    ],
  },
  gallery: [
    {
      title: 'Caneca',
      category: 'Primeiros exercícios no Blender',
      description: 'O exercício apresenta a modelagem de um objeto do cotidiano, com atenção ao volume do corpo e à forma da alça.',
      final: { type: 'image', src: 'midias/caneca.png', alt: 'Caneca cinza com alça à direita, vista em perspectiva no Blender.' },
    },
    {
      title: 'Donut',
      category: 'Primeiros exercícios no Blender',
      description: 'A peça explora uma forma arredondada com abertura central e permite observar como o volume e as proporções definem a silhueta.',
      final: { type: 'image', src: 'midias/donut.png', alt: 'Vista lateral de um donut cinza com cobertura modelada no Blender.' },
    },
  ],
  recentWork: [
    {
      title: 'Rampa lateral do ED.01',
      category: 'Modelagem no Blender',
      description: 'A modelagem reúne os trechos da rampa, os patamares e os guarda-corpos usados na maquete do Unity.',
      final: { type: 'image', src: 'midias/rampa-lateral-ed01.jpg', alt: 'Vista do modelo da rampa lateral e seus guarda-corpos no Blender' },
    },
    {
      title: 'Meta Quest 2',
      category: 'Modelagem no Blender',
      description: 'O modelo 3D destaca o visor, as câmeras frontais e a faixa de ajuste do óculos de realidade virtual.',
      final: { type: 'image', src: 'midias/meta-quest-2.png', alt: 'Visor branco Meta Quest 2 em perspectiva' },
    },
  ],
  team: [
    { name: 'Ricardo Veloso', description: '', media: null },
    { name: 'Lorena Santana', description: '', media: null },
    { name: 'Daniel Gregório', description: '', media: null },
    { name: 'Gustavo Suzart', description: '', media: null },
  ],
}
