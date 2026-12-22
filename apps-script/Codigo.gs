/* GERADO por tools/build-apps-script.js — não edite aqui. Cole tudo no Apps Script. */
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

/* Regras do sistema. Mesmo código roda no servidor (Node) e no navegador.
   Toda mudança = uma "ação" passada em reduce(state, action). */
(function (root) {
  const MENU = typeof module !== "undefined" && module.exports ? require("./menu.js") : root.NV_MENU;

  const STATUS = ["novo", "preparo", "pronto", "entregue"];

  function clone(x) { return JSON.parse(JSON.stringify(x)); }
  function round2(n) { return Math.round(n * 100) / 100; }

  function lineUnit(line) {
    return round2(line.price + (line.extras || []).reduce((s, e) => s + e.price, 0));
  }
  function lineTotal(line) { return round2(lineUnit(line) * line.qty); }
  function ordersTotal(orders) {
    return round2(orders.reduce((s, o) => s + (o.status === "cancelado" ? 0 : o.items.reduce((a, l) => a + lineTotal(l), 0)), 0));
  }

  function tableOrders(state, mesa) {
    return state.orders.filter((o) => String(o.mesa) === String(mesa) && !o.paid && o.status !== "cancelado");
  }

  function billFor(state, mesa, opts) {
    opts = opts || {};
    const orders = tableOrders(state, mesa);
    const subtotal = ordersTotal(orders);
    const servicePct = opts.service === false ? 0 : state.settings.servicePct;
    const service = round2(subtotal * servicePct / 100);
    const discount = round2(opts.discount || 0);
    const total = round2(Math.max(0, subtotal + service - discount));
    return { orders, subtotal, service, servicePct, discount, total };
  }

  function tableStatus(state, n) {
    const calls = state.calls.filter((c) => !c.done && String(c.mesa) === String(n));
    if (calls.some((c) => c.type === "conta")) return "conta";
    if (calls.some((c) => c.type === "garcom")) return "chamando";
    if (tableOrders(state, n).length) return "ocupada";
    if (state.openTables[n]) return "ocupada";
    return "livre";
  }

  function nextId(state, p) { state.seq += 1; return p + state.seq; }

  function dayKey(ts) {
    const d = new Date(ts);
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function nextOrderNum(state, ts) {
    const k = dayKey(ts);
    if (state.orderDay !== k) { state.orderDay = k; state.orderNum = 0; }
    state.orderNum += 1;
    return state.orderNum;
  }

  function findItem(state, id) { return state.menu.items.find((i) => i.id === id); }

  // Monta linhas a partir do pedido (preço sempre vem do cardápio).
  function buildLines(state, items) {
    const out = [];
    for (const it of items || []) {
      const m = findItem(state, it.itemId);
      if (!m || !m.available) continue;
      const qty = Math.max(1, Math.min(50, parseInt(it.qty, 10) || 1));
      const extras = (it.extras || []).map((n) => m.extras.find((e) => e.name === n)).filter(Boolean);
      const choices = {};
      for (const op of m.options) {
        const v = it.choices && it.choices[op.name];
        choices[op.name] = op.choices.includes(v) ? v : op.choices[0];
      }
      out.push({
        itemId: m.id, name: m.name, emoji: m.emoji, cat: m.cat, sector: m.sector,
        price: m.price, qty, choices, extras, note: String(it.note || "").slice(0, 140),
      });
    }
    return out;
  }

  const UNITS = ["kg", "g", "L", "ml", "un"];
  function round3(n) { return Math.round(n * 1000) / 1000; }
  function ingById(state, id) { return ((state.stock && state.stock.ingredients) || []).find((g) => g.id === id); }
  function cleanRecipe(state, rec) {
    return (Array.isArray(rec) ? rec : []).filter((r) => r && ingById(state, r.ing) && +r.qty > 0).map((r) => ({ ing: r.ing, qty: round3(+r.qty) }));
  }
  // quantas porções dá para fazer com o estoque (Infinity = sem ficha técnica)
  function canMake(state, m) {
    let n = Infinity;
    for (const r of m.recipe || []) { const g = ingById(state, r.ing); if (g && r.qty > 0) n = Math.min(n, Math.floor((g.qty + 1e-9) / r.qty)); }
    return n;
  }
  // faltou ingrediente: sai do cardápio sozinho; repôs: volta sozinho
  function syncAvailability(state) {
    for (const m of state.menu.items) {
      const n = canMake(state, m);
      if (n === 0 && m.available) { m.available = false; m.autoOff = true; }
      else if (n > 0 && m.autoOff) { m.available = true; m.autoOff = false; }
    }
  }

  function makePayment(state, ts, mesa, label, orders, b, method, people) {
    const items = [];
    for (const o of orders) for (const l of o.items) items.push({ itemId: l.itemId, name: l.name, cat: l.cat, qty: l.qty, total: lineTotal(l) });
    const p = {
      id: nextId(state, "p"), mesa, label, ts, method, people: people || 1,
      subtotal: b.subtotal, service: b.service, discount: b.discount, total: b.total,
      orderIds: orders.map((o) => o.id), items,
    };
    state.payments.push(p);
    for (const o of orders) { o.paid = true; o.paymentId = p.id; }
    return p;
  }

  const handlers = {
    PLACE_ORDER(state, a, ts) {
      const lines = buildLines(state, a.items);
      if (!lines.length) throw new Error("Pedido vazio");
      const mesa = a.mesa;
      const groupId = nextId(state, "g");
      // um pedido = um cartão na cozinha (comida e bebida juntas)
      const o = {
        id: nextId(state, "o"), num: nextOrderNum(state, ts), groupId, mesa,
        origin: a.origin || "mesa", customer: a.customer || "", sector: "geral",
        items: lines, status: "novo", ts, updatedAt: ts, paid: false,
      };
      state.orders.push(o);
      const created = [o];
      // estoque: baixa os ingredientes da ficha técnica
      for (const l of lines) {
        const m = findItem(state, l.itemId);
        for (const r of (m && m.recipe) || []) {
          const g = ingById(state, r.ing);
          if (g) g.qty = round3(Math.max(0, g.qty - r.qty * l.qty));
        }
      }
      syncAvailability(state);
      if (mesa !== "balcao") state.openTables[mesa] = state.openTables[mesa] || { since: ts };
      if (a.payNow) {
        const b = { subtotal: ordersTotal(created), service: 0, discount: 0 };
        b.total = b.subtotal;
        makePayment(state, ts, "balcao", a.customer ? "Balcão · " + a.customer : "Balcão", created, b, a.payNow);
      }
      state.lastEvent = { type: "new_order", ids: created.map((o) => o.id), ts };
    },
    SET_STATUS(state, a, ts) {
      const o = state.orders.find((x) => x.id === a.id);
      if (!o) return;
      if (!STATUS.includes(a.status) && a.status !== "cancelado") return;
      o.status = a.status;
      o.updatedAt = ts;
      if (a.status === "preparo" && !o.startedAt) o.startedAt = ts;
      if (a.status === "pronto") o.readyAt = ts;
      if (a.status === "entregue") o.deliveredAt = ts;
      state.lastEvent = { type: "status", id: o.id, status: a.status, ts };
    },
    CALL(state, a, ts) {
      const dup = state.calls.find((c) => !c.done && String(c.mesa) === String(a.mesa) && c.type === a.kind);
      if (dup) return;
      state.calls.push({ id: nextId(state, "c"), mesa: a.mesa, type: a.kind, ts, done: false });
      state.lastEvent = { type: "call", mesa: a.mesa, call: a.kind, ts };
    },
    CALL_DONE(state, a, ts) {
      const c = state.calls.find((x) => x.id === a.id);
      if (c) { c.done = true; c.doneAt = ts; }
    },
    CLOSE_TABLE(state, a, ts) {
      const b = billFor(state, a.mesa, { service: a.service !== false, discount: a.discount });
      if (b.orders.length) makePayment(state, ts, a.mesa, "Mesa " + a.mesa, b.orders, b, a.method || "dinheiro", a.people);
      for (const c of state.calls) if (!c.done && String(c.mesa) === String(a.mesa)) { c.done = true; c.doneAt = ts; }
      delete state.openTables[a.mesa];
      state.lastEvent = { type: "closed", mesa: a.mesa, ts };
    },
    MENU_UPDATE(state, a) {
      const m = findItem(state, a.id);
      if (!m) return;
      const p = a.patch || {};
      if ("price" in p) m.price = round2(Math.max(0, +p.price || 0));
      if ("available" in p) { m.available = !!p.available; m.autoOff = false; }
      if ("name" in p && p.name) m.name = String(p.name).slice(0, 80);
      if ("desc" in p) m.desc = String(p.desc).slice(0, 300);
      if ("emoji" in p && p.emoji) m.emoji = String(p.emoji).slice(0, 8);
      if ("img" in p) m.img = String(p.img || "");
      if ("cat" in p) { const c = state.menu.categories.find((x) => x.id === p.cat); if (c) { m.cat = c.id; m.sector = c.sector; } }
      if ("featured" in p) { m.tags = (m.tags || []).filter((t) => t !== "destaque"); if (p.featured) m.tags.push("destaque"); }
      if ("recipe" in p) { m.recipe = cleanRecipe(state, p.recipe); syncAvailability(state); }
    },
    MENU_ADD(state, a) {
      const it = a.item || {};
      const cat = state.menu.categories.find((c) => c.id === it.cat) || state.menu.categories[0];
      const id = nextId(state, "item");
      state.menu.items.push({
        id, cat: cat.id, sector: cat.sector, name: String(it.name || "Novo item").slice(0, 80),
        desc: String(it.desc || ""), price: round2(+it.price || 0), emoji: it.emoji || cat.emoji,
        available: it.available !== false, img: String(it.img || ""), options: [], extras: [], tags: it.featured ? ["destaque"] : [],
        recipe: cleanRecipe(state, it.recipe),
      });
      syncAvailability(state);
    },
    ING_ADD(state, a) {
      const g = a.ing || {};
      state.stock = state.stock || { ingredients: [] };
      state.stock.ingredients.push({ id: nextId(state, "ing"), name: String(g.name || "Ingrediente").slice(0, 60), unit: UNITS.includes(g.unit) ? g.unit : "un",
        qty: round3(Math.max(0, +g.qty || 0)), min: round3(Math.max(0, +g.min || 0)) });
      syncAvailability(state);
    },
    ING_UPDATE(state, a) {
      const g = ingById(state, a.id); if (!g) return;
      const p = a.patch || {};
      if ("name" in p && p.name) g.name = String(p.name).slice(0, 60);
      if ("unit" in p && UNITS.includes(p.unit)) g.unit = p.unit;
      if ("qty" in p) g.qty = round3(Math.max(0, +p.qty || 0));
      if ("min" in p) g.min = round3(Math.max(0, +p.min || 0));
      if ("add" in p) g.qty = round3(Math.max(0, g.qty + (+p.add || 0)));
      syncAvailability(state);
    },
    ING_DELETE(state, a) {
      if (!state.stock) return;
      state.stock.ingredients = state.stock.ingredients.filter((g) => g.id !== a.id);
      for (const m of state.menu.items) if (m.recipe) m.recipe = m.recipe.filter((r) => r.ing !== a.id);
      syncAvailability(state);
    },
    MENU_DELETE(state, a) {
      state.menu.items = state.menu.items.filter((i) => i.id !== a.id);
    },
    SETTINGS(state, a) {
      const p = a.patch || {};
      if ("tables" in p) state.settings.tables = Math.max(1, Math.min(60, parseInt(p.tables, 10) || 15));
      if ("servicePct" in p) state.settings.servicePct = Math.max(0, Math.min(30, +p.servicePct || 0));
    },
    RESET(state, a, ts) {
      const fresh = seed(ts, a.empty);
      for (const k of Object.keys(state)) delete state[k];
      Object.assign(state, fresh);
    },
  };

  function reduce(state, action) {
    const h = handlers[action.type];
    if (!h) throw new Error("Ação desconhecida: " + action.type);
    const ts = action.ts || Date.now();
    h(state, action, ts);
    state.version = (state.version || 0) + 1;
    return state;
  }

  // ---------- dados de demonstração ----------
  function rng(seedN) {
    let t = seedN >>> 0;
    return function () {
      t += 0x6d2b79f5;
      let r = Math.imul(t ^ (t >>> 15), 1 | t);
      r ^= r + Math.imul(r ^ (r >>> 7), 61 | r);
      return ((r ^ (r >>> 14)) >>> 0) / 4294967296;
    };
  }

  // estoque de exemplo + ficha técnica de cada prato (aproximada, por palavra no nome)
  function seedStock(state) {
    const I = [
      ["salmao", "Salmão (filé)", "kg", 2.4, 3], ["mignon", "Filé mignon", "kg", 6.5, 3], ["frango", "Peito de frango", "kg", 9, 4],
      ["camarao", "Camarão limpo", "kg", 1.2, 1.5], ["polvo", "Polvo", "kg", 0.6, 1], ["peixe", "Peixe branco (tilápia/pescada)", "kg", 5, 2],
      ["entrecot", "Entrecot", "kg", 4, 2], ["fraldinha", "Fraldinha", "kg", 3.5, 1.5], ["burrata", "Burrata", "un", 4, 6],
      ["bufala", "Mussarela de búfala", "kg", 2, 1], ["parma", "Presunto parma", "kg", 0.8, 0.5], ["parmesao", "Parmesão", "kg", 3, 1],
      ["arboreo", "Arroz arbóreo", "kg", 8, 3], ["arroz", "Arroz (branco/integral)", "kg", 15, 5], ["massa", "Massa fresca (talharim/linguine)", "kg", 6, 3],
      ["gnocchi", "Gnocchi", "kg", 1.8, 2], ["folhas", "Mix de folhas", "kg", 3, 1.5], ["tomate", "Tomate cereja", "kg", 4, 1.5],
      ["legumes", "Legumes", "kg", 10, 4], ["batata", "Batata", "kg", 12, 5], ["ovo", "Ovos", "un", 90, 30],
      ["pao", "Pão ciabatta", "un", 24, 12], ["wrap", "Tortilha de wrap", "un", 30, 10], ["tapioca", "Goma de tapioca", "kg", 4, 1.5],
      ["acai", "Polpa de açaí", "kg", 9, 4], ["frutas", "Frutas variadas", "kg", 14, 6], ["leite", "Leite", "L", 18, 8],
      ["cafe", "Café em grãos", "kg", 2.5, 1], ["matcha", "Matcha em pó", "kg", 0.25, 0.2], ["chocolate", "Chocolate", "kg", 3, 1],
      ["pera", "Pera", "kg", 0, 1], ["vinho", "Vinho (garrafa)", "un", 22, 10], ["cerveja", "Cerveja long neck", "un", 40, 24],
      ["agua", "Água mineral", "un", 60, 24], ["gin", "Gin", "L", 2.2, 1], ["vodka", "Vodka", "L", 2, 1],
    ];
    state.stock = { ingredients: I.map(([k, name, unit, qty, min]) => ({ id: "ing-" + k, name, unit, qty, min })) };
    const has = (m, re) => re.test(m.name.toLowerCase());
    for (const m of state.menu.items) {
      const r = [], add = (k, q) => r.push({ ing: "ing-" + k, qty: q });
      const n = m.name.toLowerCase(), c = m.cat;
      if (/salm[aã]o/.test(n)) add("salmao", 0.18);
      if (/mignon/.test(n)) add("mignon", 0.18);
      if (/entrecot/.test(n)) add("entrecot", 0.25);
      if (/fraldinha/.test(n)) add("fraldinha", 0.15);
      if (/frango|chicken/.test(n)) add("frango", 0.18);
      if (/camar/.test(n)) add("camarao", 0.15);
      if (/polvo/.test(n)) add("polvo", 0.25);
      if (/til[aá]pia|peixe|pescada/.test(n)) add("peixe", 0.2);
      if (/burrata/.test(n)) add("burrata", 1);
      if (/caprese|b[uú]fala/.test(n)) add("bufala", 0.08);
      if (/parma/.test(n)) add("parma", 0.05);
      if (c === "risotos") { add("arboreo", 0.1); add("parmesao", 0.03); }
      if (/talharim|linguine/.test(n)) add("massa", 0.13);
      if (/gnocchi/.test(n)) add("gnocchi", 0.18);
      if (c === "saladas" || /salada/.test(n)) { add("folhas", 0.08); add("tomate", 0.05); }
      if (c === "pratos") { add("legumes", 0.12); add("batata", 0.1); }
      if (/arroz/.test(n) && c !== "risotos") add("arroz", 0.15);
      if (/legumes/.test(n)) add("legumes", 0.2);
      if (c === "omelete") add("ovo", 3);
      if (c === "crepioca") { add("ovo", 1); add("tapioca", 0.03); }
      if (c === "tapioca") add("tapioca", 0.06);
      if (c === "sanduiches" || /ciabatta|p[aã]o/.test(n)) add("pao", 1);
      if (c === "wraps") add("wrap", 1);
      if (/a[cç]a[ií]/.test(n)) add("acai", /grande|450/.test(n) ? 0.35 : 0.25);
      if (c === "sucos" || c === "smoothie" || /frutas/.test(n)) add("frutas", 0.3);
      if (c === "cafe") { if (/matcha/.test(n)) add("matcha", 0.004); else add("cafe", /duplo/.test(n) ? 0.018 : 0.009); if (/latte|cappuccino|chocolate/.test(n)) add("leite", 0.15); }
      if (/brownie|petit|chocolate|nutella/.test(n)) add("chocolate", 0.06);
      if (/pera/.test(n)) add("pera", 0.15);
      if (/vinho/.test(n)) add("vinho", /ta[cç]a/.test(n) ? 0.2 : 1);
      if (/corona|heineken|cerveja/.test(n)) add("cerveja", 1);
      if (/[aá]gua|h2o/.test(n)) add("agua", 1);
      if (/gin/.test(n)) add("gin", 0.05);
      if (/smirnoff|absolut|vodka/.test(n)) add("vodka", 0.05);
      m.recipe = r;
      delete m.stock;
    }
    syncAvailability(state);
  }

  function seed(now, empty) {
    now = now || Date.now();
    const state = {
      version: 1, seq: 0, orderDay: "", orderNum: 0,
      menu: clone(MENU),
      settings: { tables: 15, servicePct: 10, name: "Nutrivitta" },
      orders: [], calls: [], payments: [], openTables: {}, lastEvent: null, stock: { ingredients: [] },
    };
    if (empty) return state;

    const R = rng(20261217);
    const pick = (arr) => arr[Math.floor(R() * arr.length)];
    const items = state.menu.items;
    const food = items.filter((i) => ["pratos", "massas", "saladas", "risotos", "wraps", "entradas"].includes(i.cat));
    const light = items.filter((i) => ["sanduiches", "omelete", "crepioca", "tapioca", "acai", "kids"].includes(i.cat));
    const drink = items.filter((i) => ["sucos", "bebidas", "drinks", "cafe", "smoothie", "vinhos"].includes(i.cat));
    const dessert = items.filter((i) => i.cat === "sobremesas");
    const weights = {}; // alguns pratos vendem mais
    ["salmao-grelhado", "salada-nutrivitta", "linguine-a-bolonhesa-com-medalhao-de-mignon", "escalope-de-mignon", "file-de-frango", "burrata-a-genovese", "petit-gateau"].forEach((id) => (weights[id] = 1));
    const pickW = (arr) => { const fav = arr.filter((i) => weights[i.id]); return fav.length && R() < 0.4 ? pick(fav) : pick(arr); };
    const methods = ["pix", "pix", "credito", "credito", "debito", "dinheiro"];

    function randomLines(people) {
      const req = [];
      for (let p = 0; p < people; p++) {
        req.push({ itemId: pickW(R() < 0.75 ? food : light).id, qty: 1 });
        if (R() < 0.85) req.push({ itemId: pick(drink).id, qty: 1 });
        if (R() < 0.35) req.push({ itemId: pickW(dessert).id, qty: 1 });
      }
      return req;
    }

    const DAY = 86400000;
    const start = new Date(now); start.setHours(0, 0, 0, 0);
    // 13 dias de histórico + hoje até agora
    for (let d = 13; d >= 0; d--) {
      const day0 = start.getTime() - d * DAY;
      const dow = new Date(day0).getDay();
      if (dow === 1 && d !== 0) continue; // segunda mais fraca: pula alguns
      const base = dow === 0 || dow === 6 ? 34 : dow === 5 ? 30 : 22;
      const nTables = Math.round(base * (0.8 + R() * 0.4));
      for (let k = 0; k < nTables; k++) {
        const hour = R() < 0.55 ? 11 + R() * 3.5 : 18 + R() * 3.5;
        const ts = Math.round(day0 + hour * 3600000);
        if (ts > now - 45 * 60000) continue;
        const mesa = 1 + Math.floor(R() * 12);
        const people = 1 + Math.floor(R() * 4);
        const lines = buildLines(state, randomLines(people));
        const orders = [];
        {
          const prep = 8 + R() * 18;
          const o = {
            id: nextId(state, "o"), num: 0, groupId: "", mesa: String(mesa), origin: "mesa", customer: "", sector: "geral",
            items: lines, status: "entregue", ts, startedAt: ts + 60000,
            readyAt: Math.round(ts + prep * 60000), deliveredAt: Math.round(ts + (prep + 2) * 60000), updatedAt: ts, paid: false,
          };
          orders.push(o);
        }
        const subtotal = ordersTotal(orders);
        const service = round2(subtotal * 0.1);
        const b = { subtotal, service, discount: 0, total: round2(subtotal + service) };
        makePayment(state, ts + 55 * 60000, String(mesa), "Mesa " + mesa, orders, b, pick(methods), people);
        if (d === 0) state.orders.push(...orders); // só pedidos de hoje ficam na lista
      }
    }

    // garante vendas hoje mesmo se abrir cedo
    const todayPays = state.payments.filter((p) => p.ts >= start.getTime()).length;
    for (let k = todayPays; k < 9; k++) {
      const lo = Math.max(start.getTime() + 60000, now - 7 * 3600000), hi = now - 50 * 60000;
      const ts = Math.round(lo + R() * Math.max(60000, hi - lo - 55 * 60000));
      const mesa = 1 + Math.floor(R() * 15), people = 1 + Math.floor(R() * 3);
      const prep = 8 + R() * 18;
      const o = {
        id: nextId(state, "o"), num: 0, groupId: "", mesa: String(mesa), origin: "mesa", customer: "", sector: "geral",
        items: buildLines(state, randomLines(people)), status: "entregue", ts, startedAt: ts + 60000,
        readyAt: Math.round(ts + prep * 60000), deliveredAt: Math.round(ts + (prep + 2) * 60000), updatedAt: ts, paid: false,
      };
      const subtotal = ordersTotal([o]), service = round2(subtotal * 0.1);
      makePayment(state, Math.min(now - 60000, ts + 50 * 60000), String(mesa), "Mesa " + mesa, [o], { subtotal, service, discount: 0, total: round2(subtotal + service) }, pick(methods), people);
      state.orders.push(o);
    }
    state.orders.sort((a, b) => a.ts - b.ts);

    // Mesas ativas agora (pedidos ao vivo)
    const live = [
      { mesa: "3", ago: 26, status: ["pronto"], items: [{ itemId: "salmao-grelhado", qty: 2, choices: { Molho: "Molho de espinafre", Arroz: "Arroz integral" } }, { itemId: "suco-detox-2", qty: 2 }] },
      { mesa: "5", ago: 12, status: ["preparo", "pronto"], items: [{ itemId: "linguine-a-bolonhesa-com-medalhao-de-mignon", qty: 1 }, { itemId: "salada-caesar", qty: 1, note: "Sem croutons" }, { itemId: "aperol-spritz", qty: 2 }] },
      { mesa: "8", ago: 4, status: ["novo", "novo"], items: [{ itemId: "file-de-frango", qty: 1, choices: { Molho: "Ao limone" }, extras: ["Ovo frito"] }, { itemId: "kids-tirinhas-de-frango", qty: 1 }, { itemId: "suco-simples", qty: 2, choices: { Sabor: "Laranja" } }] },
      { mesa: "10", ago: 40, status: ["entregue", "entregue"], items: [{ itemId: "burrata-a-genovese", qty: 1 }, { itemId: "taca-de-vinho", qty: 2 }] },
    ];
    for (const L of live) {
      const ts = now - L.ago * 60000;
      handlers.PLACE_ORDER(state, { mesa: L.mesa, items: L.items }, ts);
      const mine = state.orders.filter((o) => o.mesa === L.mesa && !o.paid);
      mine.forEach((o, i) => {
        const st = L.status[i] || L.status[0];
        o.status = st;
        if (st !== "novo") o.startedAt = ts + 60000;
        if (st === "pronto" || st === "entregue") o.readyAt = ts + Math.min(L.ago - 1, 15) * 60000;
        if (st === "entregue") o.deliveredAt = o.readyAt + 60000;
      });
    }
    // um pedido bem atrasado, para mostrar o alerta
    handlers.PLACE_ORDER(state, { mesa: "12", items: [{ itemId: "risoto-de-file-mignon", qty: 2 }, { itemId: "suco-verde-vitalidade", qty: 2 }] }, now - 43 * 60000);
    state.orders[state.orders.length - 1].status = "preparo";
    state.calls.push({ id: nextId(state, "c"), mesa: "10", type: "conta", ts: now - 2 * 60000, done: false });
    seedStock(state);
    state.seedAt = now;
    state.lastEvent = null;
    return state;
  }

  // Demonstração aberta outro dia: empurra todas as datas para hoje (mantém mudanças feitas).
  function freshen(state, now) {
    now = now || Date.now();
    if (!state || !state.payments) return false;
    // conserta horários no futuro (dados antigos)
    let fixed = false;
    state.orders.forEach((o) => ["ts", "startedAt", "readyAt", "deliveredAt", "updatedAt"].forEach((k) => { if (typeof o[k] === "number" && o[k] > now) { o[k] = now; fixed = true; } }));
    if (!state.stock) { seedStock(state); fixed = true; }
    const base = state.seedAt || Math.max(state.payments.reduce((m, p) => Math.max(m, p.ts), 0), state.orders.reduce((m, o) => Math.max(m, o.ts), 0));
    if (!base) return false;
    const d0 = new Date(base); d0.setHours(0, 0, 0, 0);
    const d1 = new Date(now); d1.setHours(0, 0, 0, 0);
    const days = Math.round((d1 - d0) / 86400000);
    if (days <= 0) { if (fixed) state.version = (state.version || 0) + 1; return fixed; }
    const DAYMS = 86400000, liveSh = now - base;
    const mv = (o, ks, sh) => ks.forEach((k) => { if (typeof o[k] === "number") o[k] += sh; });
    const histSh = (ts) => { let sh = days * DAYMS; while (ts + sh > now) sh -= DAYMS; return sh; };
    const T = ["ts", "startedAt", "readyAt", "deliveredAt", "updatedAt"];
    state.orders.forEach((o) => {
      const live = !o.paid && o.status !== "entregue";
      mv(o, T, live || !o.paid ? liveSh : histSh(o.ts));
    });
    state.payments.forEach((p) => mv(p, ["ts"], histSh(p.ts)));
    state.calls.forEach((c) => mv(c, ["ts", "doneAt"], c.done ? histSh(c.ts) : liveSh));
    Object.values(state.openTables || {}).forEach((t) => mv(t, ["since"], liveSh));
    state.seedAt = now;
    state.orderDay = dayKey(now);
    state.version = (state.version || 0) + 1;
    return true;
  }

  const API = { canMake, UNITS, freshen, reduce, seed, billFor, tableStatus, tableOrders, lineUnit, lineTotal, ordersTotal, dayKey, STATUS, clone };
  if (typeof module !== "undefined" && module.exports) module.exports = API;
  else root.NV = API;
})(this);

/* ===== Backend Nutrivitta no Google Apps Script + Planilhas =====
   Guarda o estado do sistema na aba "estado" (em pedaços) e mostra os pedidos na aba "pedidos".
   As telas perguntam a versão a cada 2 s; se mudou, baixam o estado novo. */
var ABA_ESTADO = "estado", ABA_PEDIDOS = "pedidos", PEDACO = 45000;

function doGet(e) {
  var op = (e && e.parameter && e.parameter.op) || "state";
  if (op === "v") return saida({ version: versao() });
  var s = carregar();
  return saida({ version: s.version, state: s });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var action = JSON.parse(e.postData.contents);
    var s = carregar();
    action.ts = Date.now();
    NV.reduce(s, action);
    salvar(s, action);
    return saida({ ok: true, version: s.version, state: s });
  } catch (err) {
    return saida({ ok: false, error: String(err && err.message || err) });
  } finally {
    lock.releaseLock();
  }
}

function saida(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}

function planilha() { return SpreadsheetApp.getActiveSpreadsheet(); }
function aba(nome) { var p = planilha(); return p.getSheetByName(nome) || p.insertSheet(nome); }

function versao() {
  var c = CacheService.getScriptCache().get("v");
  if (c) return Number(c);
  return Number(PropertiesService.getScriptProperties().getProperty("v") || 0);
}

function carregar() {
  var cache = CacheService.getScriptCache();
  var n = Number(cache.get("n") || 0), txt = null;
  if (n) {
    var keys = []; for (var i = 0; i < n; i++) keys.push("p" + i);
    var got = cache.getAll(keys), parts = [];
    for (var j = 0; j < n; j++) { if (got["p" + j] == null) { parts = null; break; } parts.push(got["p" + j]); }
    if (parts) txt = parts.join("");
  }
  if (!txt) {
    var sh = aba(ABA_ESTADO), last = sh.getLastRow();
    if (last > 0) txt = sh.getRange(1, 1, last, 1).getValues().map(function (r) { return r[0]; }).join("");
  }
  if (txt) {
    var st = null;
    try { st = JSON.parse(txt); } catch (e) {}
    if (st) { if (NV.freshen(st, Date.now())) salvar(st, { type: "RESET" }); return st; }
  }
  var s = NV.seed(Date.now());
  salvar(s, null);
  return s;
}

function salvar(s, action) {
  var txt = JSON.stringify(s), parts = [];
  for (var i = 0; i < txt.length; i += PEDACO) parts.push(txt.slice(i, i + PEDACO));
  var sh = aba(ABA_ESTADO);
  sh.clearContents();
  sh.getRange(1, 1, parts.length, 1).setValues(parts.map(function (p) { return [p]; }));
  var cache = CacheService.getScriptCache(), obj = { n: String(parts.length), v: String(s.version) };
  parts.forEach(function (p, k) { obj["p" + k] = p; });
  cache.putAll(obj, 21600);
  PropertiesService.getScriptProperties().setProperty("v", String(s.version));
  if (!action || /PLACE_ORDER|SET_STATUS|CLOSE_TABLE|RESET/.test(action.type)) try { listaPedidos(s); } catch (e) {}
}

// Aba "pedidos": só para olhar na planilha (o sistema não lê daqui)
function listaPedidos(s) {
  var sh = aba(ABA_PEDIDOS);
  var orders = (s.orders || []).slice(-200).reverse();
  var rows = [["Nº", "Hora", "Mesa", "Status", "Itens", "Total (R$)"]];
  orders.forEach(function (o) {
    rows.push([o.num, new Date(o.ts), o.mesa === "balcao" ? "Balcão" : "Mesa " + o.mesa, o.status,
      o.items.map(function (l) { return l.qty + "x " + l.name; }).join(", "), NV.ordersTotal([o])]);
  });
  sh.clearContents();
  sh.getRange(1, 1, rows.length, rows[0].length).setValues(rows);
  sh.getRange(1, 1, 1, rows[0].length).setFontWeight("bold");
}

// Rode esta função uma vez pelo editor para autorizar e criar as abas.
function instalar() { var s = carregar(); salvar(s, { type: "RESET" }); Logger.log("Pronto. Versão " + s.version); }
