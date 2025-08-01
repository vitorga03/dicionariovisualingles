export interface Word {
  id: number;
  palavra_ingles: string;
  traducao_portugues: string;
  categoria: string;
  imagem_url: string;
  frase_exemplo_ingles: string;
  frase_exemplo_portugues: string;
  prompt_pratica: string;
}

export const categories = [
  { id: 'alimentos', name: 'Alimentos', icon: '🍎', color: 'bg-red-100 text-red-700' },
  { id: 'corpo', name: 'Corpo Humano', icon: '👤', color: 'bg-blue-100 text-blue-700' },
  { id: 'casa', name: 'Casa e Objetos', icon: '🏠', color: 'bg-green-100 text-green-700' },
  { id: 'profissoes', name: 'Profissões', icon: '💼', color: 'bg-purple-100 text-purple-700' },
  { id: 'transporte', name: 'Transporte', icon: '🚗', color: 'bg-yellow-100 text-yellow-700' },
  { id: 'esportes', name: 'Esportes', icon: '⚽', color: 'bg-orange-100 text-orange-700' },
  { id: 'natureza', name: 'Natureza e Animais', icon: '🌳', color: 'bg-emerald-100 text-emerald-700' },
  { id: 'sentimentos', name: 'Sentimentos', icon: '😊', color: 'bg-pink-100 text-pink-700' },
  { id: 'roupas', name: 'Roupas', icon: '👕', color: 'bg-indigo-100 text-indigo-700' },
  { id: 'verbos', name: 'Verbos e Ações', icon: '🏃', color: 'bg-teal-100 text-teal-700' }
];

export const wordsDatabase: Word[] = [
  // Alimentos
  {
    id: 1,
    palavra_ingles: "apple",
    traducao_portugues: "maçã",
    categoria: "alimentos",
    imagem_url: "https://images.pexels.com/photos/102104/pexels-photo-102104.jpeg?auto=compress&cs=tinysrgb&w=300",
    frase_exemplo_ingles: "She eats an apple every morning before going to work.",
    frase_exemplo_portugues: "Ela come uma maçã todas as manhãs antes de ir trabalhar.",
    prompt_pratica: "Me ajude a treinar o uso da palavra 'apple' em diferentes contextos. Crie frases, perguntas e respostas para eu praticar vocabulário e gramática com ela."
  },
  {
    id: 2,
    palavra_ingles: "bread",
    traducao_portugues: "pão",
    categoria: "alimentos",
    imagem_url: "https://images.pexels.com/photos/1775043/pexels-photo-1775043.jpeg?auto=compress&cs=tinysrgb&w=300",
    frase_exemplo_ingles: "We buy fresh bread from the bakery every Sunday.",
    frase_exemplo_portugues: "Compramos pão fresco da padaria todo domingo.",
    prompt_pratica: "Me ajude a treinar o uso da palavra 'bread' em diferentes contextos. Crie frases, perguntas e respostas para eu praticar vocabulário e gramática com ela."
  },
  {
    id: 3,
    palavra_ingles: "water",
    traducao_portugues: "água",
    categoria: "alimentos",
    imagem_url: "https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg?auto=compress&cs=tinysrgb&w=300",
    frase_exemplo_ingles: "Drinking water regularly is essential for good health.",
    frase_exemplo_portugues: "Beber água regularmente é essencial para uma boa saúde.",
    prompt_pratica: "Me ajude a treinar o uso da palavra 'water' em diferentes contextos. Crie frases, perguntas e respostas para eu praticar vocabulário e gramática com ela."
  },
  {
    id: 4,
    palavra_ingles: "coffee",
    traducao_portugues: "café",
    categoria: "alimentos",
    imagem_url: "https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=300",
    frase_exemplo_ingles: "I drink coffee every morning to start my day.",
    frase_exemplo_portugues: "Eu bebo café toda manhã para começar meu dia.",
    prompt_pratica: "Me ajude a treinar o uso da palavra 'coffee' em diferentes contextos. Crie frases, perguntas e respostas para eu praticar vocabulário e gramática com ela."
  },
  
  // Corpo Humano
  {
    id: 5,
    palavra_ingles: "hand",
    traducao_portugues: "mão",
    categoria: "corpo",
    imagem_url: "https://images.pexels.com/photos/1329296/pexels-photo-1329296.jpeg?auto=compress&cs=tinysrgb&w=300",
    frase_exemplo_ingles: "He raised his hand to ask a question in class.",
    frase_exemplo_portugues: "Ele levantou a mão para fazer uma pergunta na aula.",
    prompt_pratica: "Me ajude a treinar o uso da palavra 'hand' em diferentes contextos. Crie frases, perguntas e respostas para eu praticar vocabulário e gramática com ela."
  },
  {
    id: 6,
    palavra_ingles: "eye",
    traducao_portugues: "olho",
    categoria: "corpo",
    imagem_url: "https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=300",
    frase_exemplo_ingles: "Her eyes are the most beautiful shade of blue.",
    frase_exemplo_portugues: "Os olhos dela são do mais belo tom de azul.",
    prompt_pratica: "Me ajude a treinar o uso da palavra 'eye' em diferentes contextos. Crie frases, perguntas e respostas para eu praticar vocabulário e gramática com ela."
  },
  
  // Casa e Objetos
  {
    id: 7,
    palavra_ingles: "chair",
    traducao_portugues: "cadeira",
    categoria: "casa",
    imagem_url: "https://images.pexels.com/photos/586960/pexels-photo-586960.jpeg?auto=compress&cs=tinysrgb&w=300",
    frase_exemplo_ingles: "Please sit down on the comfortable chair by the window.",
    frase_exemplo_portugues: "Por favor, sente-se na cadeira confortável perto da janela.",
    prompt_pratica: "Me ajude a treinar o uso da palavra 'chair' em diferentes contextos. Crie frases, perguntas e respostas para eu praticar vocabulário e gramática com ela."
  },
  {
    id: 8,
    palavra_ingles: "table",
    traducao_portugues: "mesa",
    categoria: "casa",
    imagem_url: "https://images.pexels.com/photos/1080721/pexels-photo-1080721.jpeg?auto=compress&cs=tinysrgb&w=300",
    frase_exemplo_ingles: "The family gathers around the dinner table every evening.",
    frase_exemplo_portugues: "A família se reúne ao redor da mesa de jantar todas as noites.",
    prompt_pratica: "Me ajude a treinar o uso da palavra 'table' em diferentes contextos. Crie frases, perguntas e respostas para eu praticar vocabulário e gramática com ela."
  },
  
  // Profissões
  {
    id: 9,
    palavra_ingles: "teacher",
    traducao_portugues: "professor/professora",
    categoria: "profissoes",
    imagem_url: "https://images.pexels.com/photos/8471993/pexels-photo-8471993.jpeg?auto=compress&cs=tinysrgb&w=300",
    frase_exemplo_ingles: "The teacher explained the lesson clearly to all students.",
    frase_exemplo_portugues: "O professor explicou a lição claramente para todos os alunos.",
    prompt_pratica: "Me ajude a treinar o uso da palavra 'teacher' em diferentes contextos. Crie frases, perguntas e respostas para eu praticar vocabulário e gramática com ela."
  },
  {
    id: 10,
    palavra_ingles: "doctor",
    traducao_portugues: "médico/médica",
    categoria: "profissoes",
    imagem_url: "https://images.pexels.com/photos/40568/medical-appointment-doctor-healthcare-40568.jpeg?auto=compress&cs=tinysrgb&w=300",
    frase_exemplo_ingles: "The doctor examined the patient carefully and prescribed medicine.",
    frase_exemplo_portugues: "O médico examinou o paciente cuidadosamente e prescreveu remédio.",
    prompt_pratica: "Me ajude a treinar o uso da palavra 'doctor' em diferentes contextos. Crie frases, perguntas e respostas para eu praticar vocabulário e gramática com ela."
  },
  
  // Transporte
  {
    id: 11,
    palavra_ingles: "car",
    traducao_portugues: "carro",
    categoria: "transporte",
    imagem_url: "https://images.pexels.com/photos/170811/pexels-photo-170811.jpeg?auto=compress&cs=tinysrgb&w=300",
    frase_exemplo_ingles: "He drives his car to work every morning at 8 AM.",
    frase_exemplo_portugues: "Ele dirige seu carro para o trabalho toda manhã às 8h.",
    prompt_pratica: "Me ajude a treinar o uso da palavra 'car' em diferentes contextos. Crie frases, perguntas e respostas para eu praticar vocabulário e gramática com ela."
  },
  {
    id: 12,
    palavra_ingles: "bus",
    traducao_portugues: "ônibus",
    categoria: "transporte",
    imagem_url: "https://images.pexels.com/photos/136872/pexels-photo-136872.jpeg?auto=compress&cs=tinysrgb&w=300",
    frase_exemplo_ingles: "We take the bus to school because it's more economical.",
    frase_exemplo_portugues: "Pegamos o ônibus para a escola porque é mais econômico.",
    prompt_pratica: "Me ajude a treinar o uso da palavra 'bus' em diferentes contextos. Crie frases, perguntas e respostas para eu praticar vocabulário e gramática com ela."
  },
  
  // Esportes
  {
    id: 13,
    palavra_ingles: "football",
    traducao_portugues: "futebol",
    categoria: "esportes",
    imagem_url: "https://images.pexels.com/photos/274506/pexels-photo-274506.jpeg?auto=compress&cs=tinysrgb&w=300",
    frase_exemplo_ingles: "The children play football in the park every weekend.",
    frase_exemplo_portugues: "As crianças jogam futebol no parque todo fim de semana.",
    prompt_pratica: "Me ajude a treinar o uso da palavra 'football' em diferentes contextos. Crie frases, perguntas e respostas para eu praticar vocabulário e gramática com ela."
  },
  
  // Natureza e Animais
  {
    id: 14,
    palavra_ingles: "dog",
    traducao_portugues: "cachorro",
    categoria: "natureza",
    imagem_url: "https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg?auto=compress&cs=tinysrgb&w=300",
    frase_exemplo_ingles: "The friendly dog waits for its owner at the park entrance.",
    frase_exemplo_portugues: "O cachorro amigável espera por seu dono na entrada do parque.",
    prompt_pratica: "Me ajude a treinar o uso da palavra 'dog' em diferentes contextos. Crie frases, perguntas e respostas para eu praticar vocabulário e gramática com ela."
  },
  {
    id: 15,
    palavra_ingles: "tree",
    traducao_portugues: "árvore",
    categoria: "natureza",
    imagem_url: "https://images.pexels.com/photos/268533/pexels-photo-268533.jpeg?auto=compress&cs=tinysrgb&w=300",
    frase_exemplo_ingles: "The old tree provides shade during hot summer days.",
    frase_exemplo_portugues: "A árvore velha oferece sombra durante os dias quentes de verão.",
    prompt_pratica: "Me ajude a treinar o uso da palavra 'tree' em diferentes contextos. Crie frases, perguntas e respostas para eu praticar vocabulário e gramática com ela."
  },
  
  // Sentimentos
  {
    id: 16,
    palavra_ingles: "happy",
    traducao_portugues: "feliz",
    categoria: "sentimentos",
    imagem_url: "https://images.pexels.com/photos/1374510/pexels-photo-1374510.jpeg?auto=compress&cs=tinysrgb&w=300",
    frase_exemplo_ingles: "She feels very happy when spending time with her family.",
    frase_exemplo_portugues: "Ela se sente muito feliz quando passa tempo com sua família.",
    prompt_pratica: "Me ajude a treinar o uso da palavra 'happy' em diferentes contextos. Crie frases, perguntas e respostas para eu praticar vocabulário e gramática com ela."
  },
  
  // Roupas
  {
    id: 17,
    palavra_ingles: "shirt",
    traducao_portugues: "camisa",
    categoria: "roupas",
    imagem_url: "https://images.pexels.com/photos/996329/pexels-photo-996329.jpeg?auto=compress&cs=tinysrgb&w=300",
    frase_exemplo_ingles: "He wears a clean white shirt to work every day.",
    frase_exemplo_portugues: "Ele usa uma camisa branca limpa para trabalhar todos os dias.",
    prompt_pratica: "Me ajude a treinar o uso da palavra 'shirt' em diferentes contextos. Crie frases, perguntas e respostas para eu praticar vocabulário e gramática com ela."
  },
  
  // Verbos
  {
    id: 18,
    palavra_ingles: "run",
    traducao_portugues: "correr",
    categoria: "verbos",
    imagem_url: "https://images.pexels.com/photos/2402777/pexels-photo-2402777.jpeg?auto=compress&cs=tinysrgb&w=300",
    frase_exemplo_ingles: "They run together in the park every morning for exercise.",
    frase_exemplo_portugues: "Eles correm juntos no parque toda manhã para se exercitar.",
    prompt_pratica: "Me ajude a treinar o uso da palavra 'run' em diferentes contextos. Crie frases, perguntas e respostas para eu praticar vocabulário e gramática com ela."
  },
  {
    id: 19,
    palavra_ingles: "eat",
    traducao_portugues: "comer",
    categoria: "verbos",
    imagem_url: "https://images.pexels.com/photos/1640774/pexels-photo-1640774.jpeg?auto=compress&cs=tinysrgb&w=300",
    frase_exemplo_ingles: "We eat dinner together as a family every night.",
    frase_exemplo_portugues: "Comemos jantar juntos em família todas as noites.",
    prompt_pratica: "Me ajude a treinar o uso da palavra 'eat' em diferentes contextos. Crie frases, perguntas e respostas para eu praticar vocabulário e gramática com ela."
  },
  {
    id: 20,
    palavra_ingles: "sleep",
    traducao_portugues: "dormir",
    categoria: "verbos",
    imagem_url: "https://images.pexels.com/photos/1319460/pexels-photo-1319460.jpeg?auto=compress&cs=tinysrgb&w=300",
    frase_exemplo_ingles: "Young children need to sleep at least 10 hours every night.",
    frase_exemplo_portugues: "Crianças pequenas precisam dormir pelo menos 10 horas toda noite.",
    prompt_pratica: "Me ajude a treinar o uso da palavra 'sleep' em diferentes contextos. Crie frases, perguntas e respostas para eu praticar vocabulário e gramática com ela."
  }
];

// Função para buscar palavras
export const searchWords = (query: string): Word[] => {
  if (!query.trim()) return wordsDatabase;
  
  const searchTerm = query.toLowerCase().trim();
  return wordsDatabase.filter(word => 
    word.palavra_ingles.toLowerCase().includes(searchTerm) ||
    word.traducao_portugues.toLowerCase().includes(searchTerm) ||
    word.categoria.toLowerCase().includes(searchTerm)
  );
};

// Função para obter palavra aleatória
export const getRandomWord = (): Word => {
  const randomIndex = Math.floor(Math.random() * wordsDatabase.length);
  return wordsDatabase[randomIndex];
};

// Função para obter palavras por categoria
export const getWordsByCategory = (category: string): Word[] => {
  return wordsDatabase.filter(word => word.categoria === category);
};