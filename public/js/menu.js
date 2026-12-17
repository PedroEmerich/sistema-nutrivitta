/* Cardápio Nutrivitta — tirado dos PDFs do restaurante.
   sector: "cozinha" ou "bar" (copa). */
(function (root) {
  const PROTEINAS = [
    { name: "Escalope de mignon", price: 39 },
    { name: "Filé de frango", price: 27 },
    { name: "Filé de tilápia", price: 32 },
    { name: "Ovo frito", price: 7 },
    { name: "Salmão", price: 38 },
    { name: "Entrecot", price: 38 },
  ];
  const ADIC_ACAI = ["Leite condensado", "Paçoca", "Iogurte natural", "Mel", "Creme de leite", "Aveia", "Leite em pó", "Granola", "Kiwi", "Morango", "Banana", "Abacaxi", "Maracujá", "Guaraná em pó"].map((n) => ({ name: n, price: 5 }));
  const ADIC_FRUTAS = ["Leite condensado", "Paçoca", "Iogurte natural", "Mel", "Creme de leite", "Aveia", "Leite em pó", "Granola", "Guaraná em pó"].map((n) => ({ name: n, price: 5 }));
  const MOLHO3 = { name: "Molho", choices: ["Creme de ricota", "Requeijão light", "Molho da casa"] };
  const MOLHO2 = { name: "Molho", choices: ["Molho da casa", "Creme de ricota"] };
  const ARROZ = { name: "Arroz", choices: ["Arroz branco", "Arroz integral"] };
  const FRUTA_CAIP = { name: "Fruta", choices: ["Limão", "Morango", "Kiwi", "Abacaxi", "Maracujá"] };
  const TEMP = { name: "Temperatura", choices: ["Quente", "Gelado"] };

  const categories = [
    { id: "entradas", name: "Entradas", emoji: "🥗", sector: "cozinha" },
    { id: "saladas", name: "Saladas", emoji: "🥬", sector: "cozinha" },
    { id: "risotos", name: "Risotos", emoji: "🍚", sector: "cozinha" },
    { id: "massas", name: "Massas", emoji: "🍝", sector: "cozinha" },
    { id: "pratos", name: "Pratos Quentes", emoji: "🍽️", sector: "cozinha" },
    { id: "adicional", name: "Adicionais", emoji: "➕", sector: "cozinha" },
    { id: "kids", name: "Kids", emoji: "🧒", sector: "cozinha" },
    { id: "wraps", name: "Wraps", emoji: "🌯", sector: "cozinha" },
    { id: "sanduiches", name: "Sanduíches", emoji: "🥪", sector: "cozinha" },
    { id: "omelete", name: "Omelete", emoji: "🍳", sector: "cozinha" },
    { id: "crepioca", name: "Crepioca", emoji: "🫓", sector: "cozinha" },
    { id: "tapioca", name: "Tapioca", emoji: "🌮", sector: "cozinha" },
    { id: "sobremesas", name: "Sobremesas", emoji: "🍰", sector: "cozinha" },
    { id: "acai", name: "Açaí e Frutas", emoji: "🫐", sector: "bar" },
    { id: "smoothie", name: "Smoothie Proteico", emoji: "🥤", sector: "bar" },
    { id: "sucos", name: "Sucos", emoji: "🧃", sector: "bar" },
    { id: "cafe", name: "Café e Matcha", emoji: "☕", sector: "bar" },
    { id: "bebidas", name: "Bebidas", emoji: "💧", sector: "bar" },
    { id: "drinks", name: "Drinks", emoji: "🍹", sector: "bar" },
    { id: "vinhos", name: "Vinhos e Cervejas", emoji: "🍷", sector: "bar" },
  ];

  // [cat, nome, descrição, preço, emoji, extra]
  const raw = [
    ["entradas", "Burrata à Genovese", "Burrata fresca cremosa, tomates cereja, folhas de manjericão, rúcula e molho pesto", 72, "🧀", { tags: ["destaque"] }],
    ["entradas", "Polvo à Lagareiro", "Polvo grelhado servido com batatas sauté, alho confit, azeitonas pretas, azeite e ervas frescas", 89, "🐙"],
    ["entradas", "Salada Caprese", "Mussarela de búfala fresca, fatias de tomate, folhas de manjericão e redução de balsâmico", 49.9, "🍅"],
    ["entradas", "Salteado de Camarões ao Alho Confit", "Camarões tostados na manteiga, limão siciliano, vinho branco e ervas frescas", 74, "🦐"],

    ["saladas", "Salada Nutrivitta", "Cubos de salmão grelhado, mix de folhas, tomate cereja, cuscuz marroquino e molho citronete", 72, "🥗", { tags: ["destaque"], extras: PROTEINAS }],
    ["saladas", "Salada Caesar", "Tiras de frango grelhado, mix de folhas, croutons da casa e nuvens de parmesão ao molho caesar", 69, "🥗", { extras: PROTEINAS }],
    ["saladas", "Salada Califórnia", "Mix de folhas, tiras de cenoura, pepino, manga, tomate cereja, mix de castanhas e molho mostarda e mel", 65, "🥭", { extras: PROTEINAS }],
    ["saladas", "Salada Figo e Parma", "Fatias finas de presunto de parma, mussarela de búfala, folhas frescas, tomate cereja, figo e redução de balsâmico", 69, "🥬", { extras: PROTEINAS }],
    ["saladas", "Salada Tropical com Camarões", "Camarões salteados, mix de folhas, tomate cereja, cebola roxa e manga em cubos", 74.9, "🦐", { extras: PROTEINAS }],

    ["risotos", "Risoto de Alho Poró", "", 65, "🍚", { extras: PROTEINAS }],
    ["risotos", "Risoto de Camarão e Abobrinha", "", 82, "🦐", { extras: PROTEINAS }],
    ["risotos", "Risoto de Filé Mignon", "", 79, "🥩", { extras: PROTEINAS }],
    ["risotos", "Risoto de Parmesão", "", 64, "🧀", { extras: PROTEINAS }],
    ["risotos", "Risoto de Parmesão com Escalope de Mignon", "", 99, "🥩", { extras: PROTEINAS }],
    ["risotos", "Risoto de Parmesão com Salmão Grelhado", "", 99, "🐟", { extras: PROTEINAS }],

    ["massas", "Gnocchi com Ragu de Fraldinha", "Com ragu de fraldinha", 89, "🍝", { extras: PROTEINAS }],
    ["massas", "Linguine ao Limone com Camarões", "Com camarões", 95.9, "🍋", { extras: PROTEINAS }],
    ["massas", "Talharim Alfredo com Filé de Frango", "Com filé de frango", 82, "🍝", { extras: PROTEINAS }],
    ["massas", "Talharim ao Pomodoro com Tiras de Mignon", "Com tiras de mignon", 98, "🍅", { extras: PROTEINAS }],
    ["massas", "Talharim na Manteiga com Escalope de Mignon", "Com escalope de mignon", 104, "🧈", { extras: PROTEINAS }],
    ["massas", "Linguine à Bolonhesa com Medalhão de Mignon", "Com medalhão de filé mignon — o preferido da casa", 102, "🍝", { tags: ["destaque"], extras: PROTEINAS }],

    ["pratos", "Arroz de Polvo da Casa", "Arroz bem molhadinho e rico em pedaços suculentos de polvo. Leva nosso refogado especial de cebola, alho e pimentões coloridos", 115, "🐙"],
    ["pratos", "Entrecot", "Com legumes e batata sauté", 82, "🥩", { options: [ARROZ], extras: PROTEINAS }],
    ["pratos", "Escalope de Mignon", "Legumes e batata sauté ao molho rôti", 89, "🥩", { options: [ARROZ], extras: PROTEINAS }],
    ["pratos", "Filé de Frango", "Com legumes sauté e purê cremoso", 59, "🍗", { options: [{ name: "Molho", choices: ["Ao limone", "Molho de espinafre"] }, ARROZ], extras: PROTEINAS }],
    ["pratos", "Filé de Peixe do Mário", "Lombo de peixe branco com crosta de castanhas sobre purê de batata cremoso ao molho de limão e ervas", 89, "🐟", { options: [ARROZ], extras: PROTEINAS }],
    ["pratos", "Panqueca Integral", "2 unidades. Acompanha legumes", 59.9, "🥞", { options: [{ name: "Recheio", choices: ["Carne", "Frango"] }, { name: "Molho", choices: ["Bechamel", "Pomodoro"] }], extras: PROTEINAS }],
    ["pratos", "Pescada Amarela Grelhada", "Com mousseline de cabotiá", 85, "🐟", { options: [ARROZ], extras: PROTEINAS }],
    ["pratos", "Salmão Grelhado", "Com legumes sauté e purê cremoso", 87, "🍣", { tags: ["destaque"], options: [{ name: "Molho", choices: ["Tropical mango", "Molho de espinafre"] }, ARROZ], extras: PROTEINAS }],
    ["pratos", "Tilápia Grelhada", "Espaguete de abobrinha e cenoura com manjericão ao molho pomodoro artesanal", 65, "🐟", { options: [ARROZ], extras: PROTEINAS }],
    ["pratos", "Tirinhas de Mignon", "Grelhadas no azeite de ervas com espaguete de abobrinha e cenoura", 74, "🥩", { options: [ARROZ], extras: PROTEINAS }],

    ["adicional", "Porção de Arroz", "", 9.9, "🍚"],
    ["adicional", "Porção de Feijão", "", 12.9, "🫘"],
    ["adicional", "Porção de Legumes Sauté", "", 17, "🥦"],
    ["adicional", "Salada Executiva", "", 15, "🥗"],
    ["adicional", "Pão Ciabatta", "", 15, "🥖"],

    ["kids", "Kids Talharim ao Molho", "Ao molho pomodoro ou bechamel", 49.9, "🍝", { options: [{ name: "Molho", choices: ["Pomodoro", "Bechamel"] }] }],
    ["kids", "Kids Talharim com Tirinhas", "Com tirinhas de mignon ou frango", 64.9, "🍝", { options: [{ name: "Carne", choices: ["Mignon", "Frango"] }] }],
    ["kids", "Kids Tilápia Grelhada", "Acompanha arroz, feijão, legumes sauté e purê cremoso", 52.9, "🐟"],
    ["kids", "Kids Tirinhas de Frango", "Acompanha arroz, feijão, legumes sauté e purê cremoso", 49.9, "🍗"],
    ["kids", "Kids Tirinhas de Mignon", "Acompanha arroz, feijão, legumes sauté e purê cremoso", 54, "🥩"],

    ["wraps", "Wrap Chicken Caesar", "Frango grelhado, mix de folhas, tomate cereja, lascas de parmesão, croutons da casa e molho caesar", 49, "🌯"],
    ["wraps", "Wrap Chicken Sour", "Tiras de frango grelhado, mix de folhas, fatias de tomate, cebola roxa, cenoura ralada e molho sour cream", 49, "🌯"],
    ["wraps", "Wrap Mignon", "Tiras de mignon, rúcula, mix de folhas, cebola roxa e molho verde", 58, "🌯"],
    ["wraps", "Wrap Salmão Sour Cream", "Cubos de salmão grelhado, mix de folhas, raspas de limão siciliano, tomate cereja confit, gergelim branco e sour cream", 54.9, "🌯"],

    ["sanduiches", "Sanduíche Caprese", "Pão ciabatta artesanal, mussarela de búfala, tomate cereja confit, rúcula, pesto de manjericão e redução de balsâmico", 49, "🥪", { options: [MOLHO3] }],
    ["sanduiches", "Ciabatta Mignon", "Pão ciabatta, tiras de mignon, mussarela light, fatias de tomate e rúcula", 59, "🥖", { options: [MOLHO2] }],
    ["sanduiches", "Sanduíche Frango Light", "Pão integral, frango desfiado, mussarela light, alface, tomate e molho verde da casa", 37, "🥪", { options: [MOLHO3] }],
    ["sanduiches", "Misto Leve Quente", "Pão integral, peito de peru, queijo fresco, tomate e molho verde da casa", 34, "🥪", { options: [MOLHO3] }],
    ["sanduiches", "Panini Itália", "Pão integral tostado, presunto de parma, mussarela de búfala, requeijão, rúcula, tomate cereja e pesto", 40, "🥪", { options: [MOLHO3] }],
    ["sanduiches", "Pão na Chapa", "Pão integral na chapa, dois ovos mexidos e tomatinho cereja", 29, "🍞"],
    ["sanduiches", "Sanduíche Parma", "Pão ciabatta artesanal, presunto de parma, mussarela de búfala, tomate cereja confit e pesto de manjericão", 49, "🥪", { options: [MOLHO3] }],

    ["omelete", "Omelete de Frango", "Frango desfiado, mussarela light, tomate e orégano", 37.9, "🍳", { options: [MOLHO3] }],
    ["omelete", "Omelete Mineiro", "Queijo minas, peito de peru, tomate e orégano", 34, "🍳", { options: [MOLHO3] }],
    ["omelete", "Omelete Caprese", "Rúcula, mussarela de búfala, tomate cereja e orégano", 38.9, "🍳", { options: [MOLHO3] }],

    ["crepioca", "Crepioca Caprese", "Mussarela de búfala, rúcula, tomate cereja e orégano", 39.9, "🫓", { options: [MOLHO3] }],
    ["crepioca", "Crepioca de Frango", "Frango desfiado, mussarela light, tomate e orégano", 39.9, "🫓", { options: [MOLHO3] }],
    ["crepioca", "Crepioca Mineira", "Peito de peru, queijo minas, tomate e orégano", 36.9, "🫓", { options: [MOLHO3] }],

    ["tapioca", "Tapioca Caprese", "Mussarela de búfala, rúcula, tomate cereja e folhas de manjericão", 36, "🌮", { options: [MOLHO3] }],
    ["tapioca", "Tapioca de Frango", "Frango desfiado, mussarela light, cenoura ralada, tomate e orégano", 37, "🌮", { options: [MOLHO3] }],
    ["tapioca", "Tapioca Mineira", "Ovos mexidos, queijo minas, tomate e orégano", 36, "🌮", { options: [MOLHO3] }],

    ["sobremesas", "Torta Mil Crepes", "Finas camadas de massa de panqueca com morangos in natura e creme diplomata", 49, "🍰"],
    ["sobremesas", "Crepe de Nutella", "Finas camadas de massa de panqueca com morangos in natura e Nutella", 45, "🥞"],
    ["sobremesas", "French Toast", "Rabanada com frutas, sorvete de baunilha artesanal e xarope de bordo", 49, "🍞"],
    ["sobremesas", "Crème Brûlée", "", 32, "🍮"],
    ["sobremesas", "Tapioca de Nutella", "Morango ou banana com Nutella", 42, "🌮", { options: [{ name: "Fruta", choices: ["Morango", "Banana"] }] }],
    ["sobremesas", "Brownie", "Com calda de chocolate e sorvete de baunilha artesanal", 40, "🍫"],
    ["sobremesas", "Affogato", "Sorvete de baunilha artesanal, farofa de biscoito Lotus Biscoff e calda de caramelo", 42, "🍨"],
    ["sobremesas", "Panna Cotta", "Com geleia de morango", 39, "🍮"],
    ["sobremesas", "Petit Gâteau", "Com sorvete da casa e calda de chocolate", 49, "🍫", { tags: ["destaque"] }],
    ["sobremesas", "Pudim de Leite Condensado", "Zero açúcar", 29, "🍮"],
    ["sobremesas", "Sorvete da Casa", "", 30, "🍨"],
    ["sobremesas", "Crumble de Pera", "Farofinha de biscoito Lotus, compota de pera, sorvete da casa e caramelo de missô", 49, "🍐"],

    ["acai", "Açaí na Tigela Pequeno 250g", "", 29, "🫐", { extras: ADIC_ACAI.slice(0, 7) }],
    ["acai", "Açaí na Tigela Grande 350g", "", 35, "🫐", { extras: ADIC_ACAI.slice(0, 7) }],
    ["acai", "Açaí Batido 450ml", "", 32, "🫐", { options: [{ name: "Base", choices: ["Suco de laranja", "Água", "Leite integral", "Morango", "Banana", "Abacaxi"] }], extras: ADIC_ACAI }],
    ["acai", "Salada de Frutas", "Banana, maçã, mamão, laranja, morango e kiwi", 35, "🍓", { extras: ADIC_FRUTAS }],

    ...["Banana", "Morango", "Cappuccino", "Chocotino", "Abacaxi com Maracujá"].map((s) => ["smoothie", "Smoothie " + s, "Smoothie proteico", 38, "🥤"]),

    ...[
      ["Energia", "Laranja, acerola e guaraná em pó", 19],
      ["Karibe", "Laranja e banana", 19],
      ["Digestivo", "Abacaxi, maracujá e laranja", 19],
      ["Vitalidade", "Laranja, beterraba e linhaça", 19],
      ["Bronzeador", "Laranja, beterraba e cenoura", 19],
      ["Imunidade", "Laranja, maçã, cenoura, gengibre, mel e linhaça", 19],
      ["Aloha", "Laranja, morango e abacaxi", 19],
      ["Drenagem", "Melancia, morango e melão", 19],
      ["Citrus Energy", "Água de coco, suco de laranja e limão", 19.9],
      ["Revigorante", "Água de coco, beterraba, maçã, gengibre e cenoura", 19.9],
      ["Refrescante Tropical", "Água de coco, abacaxi e hortelã", 19.9],
      ["Verde Vitalidade", "Água de coco, suco de limão, couve e gengibre", 19.9],
      ["Pink Detox", "Água de coco, melancia e limão", 19.9],
      ["Dilatador", "Água de coco, beterraba e abacaxi", 19.9],
      ["Suco da Beleza", "Abacaxi, beterraba, cenoura, linhaça e gengibre", 19.9],
      ["Cura Ressaca 01", "Água de coco, melancia, limão e gengibre", 19.9],
      ["Cura Ressaca 02", "Água de coco, melancia e hortelã", 19.9],
      ["Detox 1", "Laranja, beterraba, gengibre e hortelã", 19],
      ["Detox 2", "Laranja, limão, couve e gengibre", 19],
      ["Detox 3", "Melancia, limão, gengibre, linhaça e hortelã", 19],
      ["Detox 4", "Laranja, abacaxi e hortelã", 19],
      ["Detox 5", "Água de coco, couve, abacaxi, hortelã e gengibre", 19],
      ["Detox 6", "Abacaxi, couve, kiwi e gengibre", 19],
      ["Detox 7", "Laranja, abacaxi, couve e gengibre", 19],
    ].map(([n, d, p]) => ["sucos", "Suco " + n, d + " · 450ml", p, n.startsWith("Detox") || n.startsWith("Verde") ? "🥬" : "🧃"]),
    ["sucos", "Suco Simples", "450ml", 15, "🍊", { options: [{ name: "Sabor", choices: ["Acerola", "Abacaxi com hortelã", "Laranja", "Limão", "Maracujá", "Melão", "Melancia", "Manga", "Morango"] }] }],

    ["cafe", "Expresso Simples", "", 7, "☕"],
    ["cafe", "Expresso Duplo", "", 10, "☕"],
    ["cafe", "Café Coado", "", 10, "☕"],
    ["cafe", "Latte", "", 11, "☕"],
    ["cafe", "Cappuccino", "", 12, "☕"],
    ["cafe", "Chocolate", "", 16, "🍫", { options: [TEMP] }],
    ["cafe", "Matcha Tradicional", "", 22, "🍵", { options: [TEMP] }],
    ["cafe", "Matcha Vanilla Latte", "", 25, "🍵", { options: [TEMP] }],
    ["cafe", "Matcha Vanilla Chantilly", "", 28, "🍵", { options: [TEMP] }],
    ["cafe", "Matcha Ichigo Latte", "Matcha com morango", 35, "🍵", { options: [TEMP] }],

    ["bebidas", "Água sem Gás", "", 9, "💧"],
    ["bebidas", "Água com Gás", "", 10, "💧"],
    ["bebidas", "Refrigerante", "Lata", 10, "🥤", { options: [{ name: "Sabor", choices: ["Coca-Cola", "Coca-Cola Zero", "Guaraná", "Guaraná Zero"] }] }],
    ["bebidas", "H2O", "", 14, "🍋"],

    ["drinks", "Caipirinha Smirnoff", "Vodka Smirnoff", 42, "🍹", { options: [FRUTA_CAIP] }],
    ["drinks", "Caipirinha Saquê", "Saquê", 42, "🍹", { options: [FRUTA_CAIP] }],
    ["drinks", "Caipirinha Absolut", "Vodka Absolut", 51, "🍹", { options: [FRUTA_CAIP] }],
    ["drinks", "Mojito", "Cítrico e refrescante", 46, "🍸"],
    ["drinks", "Aperol Spritz", "Leve e agridoce", 49, "🍊"],
    ["drinks", "Gin Tônica", "Clássico e cítrico", 42, "🍸"],
    ["drinks", "Gin Frutas Vermelhas", "Frutado e leve", 49, "🍓"],
    ["drinks", "Gin Tropical", "Tropical e frutado", 42, "🍍"],
    ["drinks", "Gin com Red Bull", "Com energético", 51, "⚡"],

    ["vinhos", "Heineken Long Neck", "", 15, "🍺"],
    ["vinhos", "Corona Long Neck", "", 15, "🍺"],
    ["vinhos", "Taça de Vinho", "150ml", 32, "🍷"],
    ["vinhos", "Vinho Costa Boal", "Garrafa", 190, "🍾"],
    ["vinhos", "Vinho Angélica Zapata", "Garrafa", 320, "🍾"],
    ["vinhos", "Vinho El Enemigo", "Garrafa", 240, "🍾"],
    ["vinhos", "Vinho DV Catena", "Garrafa", 260, "🍾"],
    ["vinhos", "Vinho Vilacetinho", "Garrafa", 160, "🍾"],
  ];

  function slug(s) {
    return s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
  }

  const seen = {};
  const items = raw.map(([cat, name, desc, price, emoji, extra]) => {
    let id = slug(name);
    if (seen[id]) id += "-" + ++seen[id];
    else seen[id] = 1;
    const c = categories.find((x) => x.id === cat);
    return {
      id, cat, name, desc, price, emoji,
      sector: c.sector,
      available: true,
      img: "",
      options: (extra && extra.options) || [],
      extras: (extra && extra.extras) || [],
      tags: (extra && extra.tags) || [],
    };
  });

  const MENU = { categories, items };
  if (typeof module !== "undefined" && module.exports) module.exports = MENU;
  else root.NV_MENU = MENU;
})(this);
