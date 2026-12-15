// ===== Informações da pizzaria =====
const PIZZARIA = {
  nome: "Pizza 101",
  whatsapp: "5582981388822", // só números: 55 (Brasil) + 82 (DDD) + número
  endereco: "Rua João Lisboa Calheiros, 26 - Tabuleiro do Martins - Maceió/AL",
  horario: "18:00 às 22:30",
  tempoEntrega: "40 min a 1h",
  tempoRetirada: "30 min",
  avisos: [
    "Área de entrega: realizamos entregas em um raio de até 7 km da pizzaria.",
    "Novos clientes: a retirada do pedido é feita somente com pagamento antecipado via Pix.",
    "Prazo de entrega: o tempo informado começa a contar após a confirmação do pedido."
  ]
};

// ===== Tamanhos de pizza =====
const TAMANHOS = {
  grande:  { nome: "Pizza Grande",  detalhe: "35 cm - 8 fatias", imagem: "img/pizza-grande.webp" },
  pequena: { nome: "Pizza Pequena", detalhe: "25 cm - 4 fatias", imagem: "img/pizza-pequena.webp" }
};

// ===== Sabores (mesmos sabores para os dois tamanhos) =====
// pequena = 65% do preço da grande
const SABORES = [
  { nome: "5 Queijos", ingredientes: "Muçarela, requeijão, provolone, queijo do reino e gorgonzola", grande: 72.99, pequena: 47.44 },
  { nome: "Atum Arretado", ingredientes: "Atum, muçarela e cebola", grande: 69.99, pequena: 45.49 },
  { nome: "Brócolis Amostrado", ingredientes: "Muçarela, brócolis refogado no alho e azeite e requeijão", grande: 68.99, pequena: 44.84 },
  { nome: "Brócolis Arretado", ingredientes: "Muçarela, brócolis refogado no alho e azeite e bacon", grande: 65.99, pequena: 42.89 },
  { nome: "Calabresa", ingredientes: "Muçarela, calabresa e cebola", grande: 49.99, pequena: 32.49 },
  { nome: "Calabresa Amostrada", ingredientes: "Muçarela, calabresa, requeijão e cebola", grande: 67.99, pequena: 44.19 },
  { nome: "Calabresa ao Alho", ingredientes: "Muçarela, calabresa, creme de alho da casa e cebola", grande: 51.99, pequena: 33.79 },
  { nome: "Calabresa Barbecue", ingredientes: "Muçarela, calabresa e molho barbecue", grande: 49.99, pequena: 32.49 },
  { nome: "Calabresa Cabulosa", ingredientes: "Muçarela, calabresa, cream cheese e cebola", grande: 67.99, pequena: 44.19 },
  { nome: "Calabresa Suprema", ingredientes: "Muçarela, calabresa, molho barbecue e requeijão", grande: 72.99, pequena: 47.44 },
  { nome: "Calabresa Toscana", ingredientes: "Muçarela, calabresa triturada e cebola", grande: 45.99, pequena: 29.89 },
  { nome: "Camarão Amostrado", ingredientes: "Muçarela, camarão refogado no alho e azeite e requeijão", grande: 86.99, pequena: 56.54 },
  { nome: "Camarão com Brócolis", ingredientes: "Muçarela, camarão e brócolis refogados no alho e azeite", grande: 86.99, pequena: 56.54 },
  { nome: "Frango", ingredientes: "Muçarela e frango refogado com tempero da casa", grande: 65.99, pequena: 42.89 },
  { nome: "Frango Amostrado", ingredientes: "Muçarela, frango refogado com tempero da casa e requeijão", grande: 67.99, pequena: 44.19 },
  { nome: "Frango Cabuloso", ingredientes: "Muçarela, frango refogado com tempero da casa e cheddar", grande: 67.99, pequena: 44.19 },
  { nome: "Frango Caipira", ingredientes: "Muçarela, frango refogado com tempero da casa, requeijão e milho", grande: 69.99, pequena: 45.49 },
  { nome: "Frango com Bacon", ingredientes: "Muçarela, frango refogado com tempero da casa e bacon", grande: 67.99, pequena: 44.19 },
];

// ===== Bebidas =====
const BEBIDAS = [
  { nome: "Coca-Cola Lata 350ml",   preco: 6.50, imagem: "img/coca-cola.webp" },
  { nome: "Coca-Cola Zero Lata 350ml", preco: 6.50, imagem: "img/coca-zero.webp" },
  { nome: "Guaraná Antarctica Lata 350ml", preco: 6.50, imagem: "img/guarana.webp" },
  { nome: "Fanta Laranja Lata 350ml", preco: 6.50, imagem: "img/fanta-laranja.webp" },
  { nome: "Sprite Lata 350ml",      preco: 6.50, imagem: "img/sprite.webp" },
  { nome: "Pepsi Lata 350ml",       preco: 6.50, imagem: "img/pepsi.webp" }
];
