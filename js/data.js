// Dados centralizados do Guia Minecraft Remastered.
const tips = [
  "Escudo cedo evita muita morte besta. Faça um antes de pensar em armadura completa.",
  "Tocha de um lado só da caverna ajuda você a saber por onde voltar.",
  "Leve um balde de água: ele apaga lava, salva queda e cria caminho em ravina.",
  "Não guarde tudo no mesmo baú. Separar mineração, comida e construção economiza tempo real.",
  "Faça várias fornalhas antes de uma grande mineração. Uma só vira gargalo.",
  "Aldeão bibliotecário com atril pode virar a fonte mais forte de encantamentos.",
  "No Nether, marque o portal com blocos diferentes e anote coordenadas.",
  "Camas sobressalentes ajudam a expandir vilas e também servem para marcar base no Overworld.",
  "Barco prende aldeão, zumbi e vários mobs. É gambiarra clássica, mas funciona.",
  "Antes de explorar longe, leve comida, madeira, carvão, cama e blocos baratos.",
  "Se uma vila for importante, ilumine e cerque antes de mexer com trocas.",
  "Diamante sem encantamento some rápido. Remendo e Durabilidade mudam o jogo.",
];

const ingredients = {
  planks: {
    label: "Tábuas",
    img: [wiki("Oak_Planks_JE6_BE3.png"), block("oak_planks")],
  },
  wood: {
    label: "Madeira",
    img: [wiki("Oak_Log_Axis_Y_JE5_BE3.png"), block("oak_log")],
  },
  cobble: {
    label: "Pedregulho",
    img: [wiki("Cobblestone_JE5_BE3.png"), block("cobblestone")],
  },
  stone: { label: "Pedra", img: [wiki("Stone_JE6_BE3.png"), block("stone")] },
  stick: { label: "Graveto", img: [wiki("Stick_JE1_BE1.png"), item("stick")] },
  coal: { label: "Carvão", img: [wiki("Coal_JE4_BE3.png"), item("coal")] },
  iron: {
    label: "Ferro",
    img: [wiki("Iron_Ingot_JE3_BE2.png"), item("iron_ingot")],
  },
  gold: {
    label: "Ouro",
    img: [wiki("Gold_Ingot_JE4_BE2.png"), item("gold_ingot")],
  },
  diamond: {
    label: "Diamante",
    img: [wiki("Diamond_JE3_BE3.png"), item("diamond")],
  },
  netherite: {
    label: "Netherita",
    img: [wiki("Netherite_Ingot_JE1_BE2.png"), item("netherite_ingot")],
  },
  wool: {
    label: "Lã",
    img: [wiki("White_Wool_JE3_BE3.png"), block("white_wool")],
  },
  string: { label: "Linha", img: [wiki("String_JE2_BE2.png"), item("string")] },
  leather: {
    label: "Couro",
    img: [wiki("Leather_JE2_BE2.png"), item("leather")],
  },
  paper: { label: "Papel", img: [wiki("Paper_JE3_BE3.png"), item("paper")] },
  redstone: {
    label: "Redstone",
    img: [wiki("Redstone_Dust_JE2_BE2.png"), item("redstone")],
  },
  book: { label: "Livro", img: [wiki("Book_JE2_BE2.png"), item("book")] },
  obsidian: {
    label: "Obsidian",
    img: [wiki("Obsidian_JE3_BE2.png"), block("obsidian")],
  },
  enderPearl: {
    label: "Pérola do Ender",
    img: [wiki("Ender_Pearl_JE3_BE2.png"), item("ender_pearl")],
  },
  blazePowder: {
    label: "Pó de blaze",
    img: [wiki("Blaze_Powder_JE2_BE2.png"), item("blaze_powder")],
  },
  slime: {
    label: "Slime",
    img: [wiki("Slimeball_JE2_BE2.png"), item("slime_ball")],
  },
  chest: {
    label: "Baú",
    img: [item("chest"), block("chest"), wiki("Chest_JE4_BE2.png")],
  },
  feather: {
    label: "Pena",
    img: [wiki("Feather_JE3_BE2.png"), item("feather")],
  },
  flint: { label: "Sílex", img: [wiki("Flint_JE3_BE3.png"), item("flint")] },
  glass: { label: "Vidro", img: [wiki("Glass_JE4_BE3.png"), block("glass")] },
  bamboo: { label: "Bambu", img: [wiki("Bamboo_JE2_BE2.png"), item("bamboo")] },
  door: {
    label: "Porta",
    img: [wiki("Oak_Door_JE5_BE2.png"), item("oak_door")],
  },
  bucket: { label: "Balde", img: [wiki("Bucket_JE2_BE2.png"), item("bucket")] },
  compass: {
    label: "Bússola",
    img: [wiki("Compass_JE3_BE3.gif"), item("compass")],
  },
  sugar: { label: "Açúcar", img: [wiki("Sugar_JE2_BE2.png"), item("sugar")] },
  egg: { label: "Ovo", img: [wiki("Egg_JE2_BE2.png"), item("egg")] },
  wheat: { label: "Trigo", img: [wiki("Wheat_JE2_BE2.png"), item("wheat")] },
  apple: { label: "Maçã", img: [wiki("Apple_JE3_BE3.png"), item("apple")] },
  emerald: {
    label: "Esmeralda",
    img: [wiki("Emerald_JE3_BE3.png"), item("emerald")],
  },
  furnace: {
    label: "Fornalha",
    img: [item("furnace"), block("furnace"), wiki("Furnace_JE4_BE2.png")],
  },
  torch: { label: "Tocha", img: [wiki("Torch_JE4_BE2.png"), item("torch")] },
  boat: {
    label: "Barco",
    img: [wiki("Oak_Boat_JE2_BE2.png"), item("oak_boat")],
  },
  carrot: {
    label: "Cenoura",
    img: [item("carrot"), wiki("Carrot_JE3_BE2.png")],
  },
  gunpowder: {
    label: "Pólvora",
    img: [item("gunpowder"), wiki("Gunpowder_JE2_BE2.png")],
  },
};
const materialName = {
  planks: "Madeira",
  cobble: "Pedra",
  iron: "Ferro",
  diamond: "Diamante",
  netherite: "Netherita",
};
function toolRecipe(mat, kind) {
  const top = [mat, mat, mat],
    shaft = [null, "stick", null];
  if (kind === "axe")
    return [mat, mat, null, mat, "stick", null, null, "stick", null];
  if (kind === "shovel")
    return [null, mat, null, null, "stick", null, null, "stick", null];
  if (kind === "sword")
    return [null, mat, null, null, mat, null, null, "stick", null];
  return [...top, ...shaft, ...shaft];
}
function variantTool(kind, name, short, baseDesc, category) {
  const mats = ["planks", "cobble", "iron", "diamond", "netherite"];
  const imgName = {
    pickaxe: "pickaxe",
    axe: "axe",
    shovel: "shovel",
    sword: "sword",
  }[kind];
  return {
    id: kind,
    name,
    category,
    short,
    variants: mats.map((mat) => ({
      name: `${name} de ${materialName[mat]}`,
      img: [
        wiki(
          `${mat === "planks" ? "Wooden" : mat === "cobble" ? "Stone" : mat === "iron" ? "Iron" : mat === "diamond" ? "Diamond" : "Netherite"}_${imgName[0].toUpperCase() + imgName.slice(1)}_JE3_BE2.png`,
        ),
        item(
          `${mat === "planks" ? "wooden" : mat === "cobble" ? "stone" : mat}_` +
            imgName,
        ),
      ],
      desc: `${baseDesc} A versão de ${materialName[mat].toLowerCase()} representa uma etapa diferente da progressão.`,
      recipe: toolRecipe(mat, kind),
      legend: { [mat]: materialName[mat], stick: "Graveto" },
      tip:
        mat === "netherite"
          ? "A versão de netherita é para fim de jogo: guarde para ferramentas encantadas."
          : "Troque de material conforme avançar, mas não desperdice diamante antes de encantar.",
    })),
  };
}
const itemCategories = {
  todos: "Todos",
  essenciais: "Essenciais",
  ferramentas: "Ferramentas",
  combate: "Combate",
  exploracao: "Exploração",
  construcao: "Construção",
  encantamento: "Encantamento",
  alimentos: "Alimentos",
  recursos: "Recursos",
};
const items = [
  {
    id: "crafting_table",
    name: "Bancada de trabalho",
    category: "essenciais",
    short: "Libera receitas 3x3 e vira o centro do começo do jogo.",
    variants: [
      {
        name: "Bancada de trabalho",
        img: [
          wiki("Crafting_Table_JE4_BE3.png"),
          block("crafting_table_front"),
        ],
        desc: "A bancada transforma o inventário básico em um sistema de criação completo. Sem ela, praticamente nada de ferramenta, baú, barco ou equipamento avançado acontece.",
        recipe: [
          "planks",
          "planks",
          null,
          "planks",
          "planks",
          null,
          null,
          null,
          null,
        ],
        legend: { planks: "Tábuas de madeira" },
        tip: "Faça uma nos primeiros segundos do mundo e carregue outra com você em expedições.",
      },
    ],
  },
  {
    id: "furnace",
    name: "Fornalhas",
    category: "essenciais",
    short: "Fundição, comida e produção mais rápida.",
    variants: [
      {
        name: "Fornalha comum",
        img: [block("furnace_front"), wiki("Furnace_JE4_BE2.png")],
        desc: "Transforma minério em metal e comida crua em comida segura. É a ponte entre começo improvisado e progresso real.",
        recipe: [
          "cobble",
          "cobble",
          "cobble",
          "cobble",
          null,
          "cobble",
          "cobble",
          "cobble",
          "cobble",
        ],
        legend: { cobble: "Pedregulho" },
        tip: "Monte várias se estiver minerando muito ou preparando comida em quantidade.",
      },
      {
        name: "Alto-forno",
        img: [block("blast_furnace_front"), wiki("Blast_Furnace_JE3_BE2.png")],
        desc: "Funde minérios e equipamentos metálicos mais rápido que a fornalha comum. Também transforma aldeão em armeiro.",
        recipe: [
          "iron",
          "iron",
          "iron",
          "iron",
          "furnace",
          "iron",
          "stone",
          "stone",
          "stone",
        ],
        legend: { iron: "Ferro", stone: "Pedra lisa", furnace: "Fornalha" },
        tip: "Ótimo para uma sala de fundição organizada.",
      },
      {
        name: "Defumador",
        img: [block("smoker_front"), wiki("Smoker_JE2_BE2.png")],
        desc: "Cozinha alimentos rapidamente e transforma aldeão em açougueiro.",
        recipe: [
          "wood",
          "wood",
          "wood",
          "wood",
          "furnace",
          "wood",
          "wood",
          "wood",
          "wood",
        ],
        legend: { wood: "Troncos", furnace: "Fornalha" },
        tip: "Excelente para bases com fazenda de comida.",
      },
    ],
  },
  {
    id: "bed",
    name: "Camas",
    category: "essenciais",
    short: "Pula a noite e define ponto de renascimento.",
    variants: [
      {
        name: "Cama vermelha",
        img: [item("red_bed"), wiki("Red_Bed_JE4_BE3.png")],
        desc: "A cama evita noites perigosas no começo e define seu ponto de renascimento no mundo normal.",
        recipe: [
          "wool",
          "wool",
          "wool",
          "planks",
          "planks",
          "planks",
          null,
          null,
          null,
        ],
        legend: { wool: "Lã", planks: "Tábuas" },
        tip: "No Nether e no End a cama explode. Isso pode ser estratégia contra chefes, mas é perigoso.",
      },
      {
        name: "Cama azul",
        img: [item("blue_bed"), wiki("Blue_Bed_JE4_BE3.png")],
        desc: "A cor muda visualmente, mas a função é a mesma: dormir e definir spawn.",
        recipe: [
          "wool",
          "wool",
          "wool",
          "planks",
          "planks",
          "planks",
          null,
          null,
          null,
        ],
        legend: { wool: "Lã colorida", planks: "Tábuas" },
        tip: "Use cores diferentes para quartos, bases temáticas e casas de aldeões.",
      },
    ],
  },
  {
    id: "chest",
    name: "Armazenamento",
    category: "construcao",
    short: "Organiza recursos, blocos, loot e equipamentos.",
    variants: [
      {
        name: "Baú",
        img: [item("chest"), block("chest"), wiki("Chest_JE4_BE2.png")],
        desc: "O baú é a organização básica da base. Separar por categoria economiza muito tempo.",
        recipe: [
          "planks",
          "planks",
          "planks",
          "planks",
          null,
          "planks",
          "planks",
          "planks",
          "planks",
        ],
        legend: { planks: "Tábuas" },
        tip: "Use placas ou molduras para identificar mineração, comida, mobs e construção.",
      },
      {
        name: "Barril",
        img: [item("barrel"), wiki("Barrel_JE2_BE2.png")],
        desc: "Funciona como armazenamento e não precisa de espaço livre acima para abrir.",
        recipe: [
          "planks",
          "planks",
          "planks",
          "planks",
          null,
          "planks",
          "planks",
          "planks",
          "planks",
        ],
        legend: { planks: "Tábuas/lajes" },
        tip: "Combina muito com armazéns, cozinhas e docas.",
      },
      {
        name: "Baú do Ender",
        img: [item("ender_chest"), wiki("Ender_Chest_JE2_BE2.png")],
        desc: "Armazena itens em um inventário pessoal acessível por qualquer baú do Ender.",
        recipe: [
          "obsidian",
          "obsidian",
          "obsidian",
          "obsidian",
          "enderPearl",
          "obsidian",
          "obsidian",
          "obsidian",
          "obsidian",
        ],
        legend: { obsidian: "Obsidian", enderPearl: "Olho/Pérola do Ender" },
        tip: "Perfeito para itens raros, mapas e suprimentos de emergência.",
      },
    ],
  },
  {
    id: "torch",
    name: "Iluminação",
    category: "essenciais",
    short: "Tochas, lanternas e outras luzes úteis para mina, vila e decoração.",
    variants: [
      {
        name: "Tocha",
        img: [block("torch"), item("torch"), wiki("Torch_JE4_BE2.png")],
        desc: "Tochas são controle de risco. Iluminam cavernas, marcam caminhos e deixam a base mais segura.",
        recipe: [null, "coal", null, null, "stick", null, null, null, null],
        legend: { coal: "Carvão", stick: "Graveto" },
        tip: "Coloque tochas sempre do mesmo lado ao explorar cavernas para saber voltar.",
      },
      {
        name: "Lanterna",
        img: [wiki("Lantern_JE3_BE2.png"), item("lantern")],
        desc: "Iluminação mais bonita para bases, vilas e construções decorativas.",
        recipe: [
          "iron",
          "iron",
          "iron",
          "iron",
          "torch",
          "iron",
          "iron",
          "iron",
          "iron",
        ],
        legend: { iron: "Pepita de ferro", torch: "Tocha" },
        tip: "Lanternas penduradas dão muito mais acabamento que tochas espalhadas.",
      },
      {
        name: "Tocha das almas",
        img: [item("soul_torch"), item("torch")],
        desc: "Iluminação azulada com clima mais sombrio, ótima para builds temáticas e áreas do Nether.",
        recipe: [null, "coal", null, null, "stick", null, null, null, null],
        legend: { coal: "Carvão/Carvão vegetal", stick: "Graveto" },
        tip: "Use em corredores de deepslate, Nether brick e construções frias.",
        extraHTML: detailPanelHTML(
          "Onde combina muito",
          [
            { label: "Nether brick", img: [item("nether_brick")] },
            { label: "Deepslate", img: [item("cobblestone")] },
            { label: "Cadeias", img: [item("chain")] },
          ],
          ["Funciona melhor como luz temática do que como luz “neutra” de casa."],
        ),
      },
      {
        name: "Soul lantern",
        img: [item("soul_lantern"), item("lantern")],
        desc: "Versão temática da lanterna, com luz azul e ótima presença visual.",
        recipe: [
          "iron",
          "iron",
          "iron",
          "iron",
          "torch",
          "iron",
          "iron",
          "iron",
          "iron",
        ],
        legend: { iron: "Pepita de ferro", torch: "Tocha das almas" },
        tip: "Excelente para castelos escuros, portais no Nether e interiores mágicos.",
        extraHTML: detailPanelHTML(
          "Boa para usar com",
          [
            { label: "Correntes", img: [item("chain")] },
            { label: "Basalto / pedra escura", img: [item("cobblestone")] },
            { label: "Madeiras do Nether", img: [item("crimson_sign")] },
          ],
          ["Pendure em tetos e varandas para aproveitar melhor o visual."],
        ),
      },
      {
        name: "Fogueira",
        img: [item("campfire")],
        desc: "Serve como luz, decoração, cozinha e fumaça de sinalização.",
        recipe: [
          null,
          "coal",
          null,
          "stick",
          "wood",
          "stick",
          "wood",
          "wood",
          "wood",
        ],
        legend: { coal: "Carvão", stick: "Graveto", wood: "Troncos / madeira" },
        tip: "Boa para cozinhar comida cedo e para criar áreas de descanso.",
        extraHTML: detailPanelHTML(
          "Usos principais",
          [
            { label: "Cozinhar comida", img: [item("cooked_beef")] },
            { label: "Fumaça alta", img: [item("campfire")] },
            { label: "Decoração de vilas", img: [item("lantern")] },
          ],
          ["Fardos de feno aumentam a altura da fumaça."],
        ),
      },
      {
        name: "Soul campfire",
        img: [item("soul_campfire")],
        desc: "Versão azulada da fogueira, muito útil em bases temáticas do Nether.",
        recipe: [
          null,
          "coal",
          null,
          "stick",
          "wood",
          "stick",
          "wood",
          "wood",
          "wood",
        ],
        legend: {
          coal: "Areia/solo das almas + carvão",
          stick: "Graveto",
          wood: "Troncos / madeira",
        },
        tip: "Visual forte para áreas ritualísticas, ruínas e pátios do Nether.",
        extraHTML: detailPanelHTML(
          "Clima visual",
          [
            { label: "Soul lantern", img: [item("soul_lantern")] },
            { label: "Nether brick", img: [item("nether_brick")] },
            { label: "Correntes", img: [item("chain")] },
          ],
          ["Use com moderação para a base não ficar escura demais."],
        ),
      },
    ],
  },
  variantTool(
    "pickaxe",
    "Picareta",
    "Ferramenta central para mineração e progressão.",
    "Sem picareta não existe mineração séria. Ela abre caminho para pedra, carvão, ferro, diamante e Nether.",
    "ferramentas",
  ),
  variantTool(
    "axe",
    "Machado",
    "Corta madeira rápido e também serve como arma forte.",
    "Machados aceleram coleta de madeira e ajudam muito em construções grandes.",
    "ferramentas",
  ),
  variantTool(
    "shovel",
    "Pá",
    "Remove terra, areia e cascalho sem sofrimento.",
    "A pá muda totalmente a velocidade de terraformar terreno, abrir caminhos e coletar areia.",
    "ferramentas",
  ),
  variantTool(
    "sword",
    "Espada",
    "Arma simples, confiável e rápida.",
    "A espada é a arma padrão para lidar com mobs comuns.",
    "combate",
  ),
  {
    id: "shield",
    name: "Escudo",
    category: "combate",
    short: "Defesa barata e extremamente forte.",
    variants: [
      {
        name: "Escudo",
        img: [wiki("Shield_JE2_BE1.png"), item("shield")],
        desc: "Bloqueia flechas, explosões próximas e ataques de muitos mobs. É um divisor de águas para iniciantes.",
        recipe: [
          "planks",
          "iron",
          "planks",
          "planks",
          "planks",
          "planks",
          null,
          "planks",
          null,
        ],
        legend: { planks: "Tábuas", iron: "Ferro" },
        tip: "Faça escudo antes de armadura completa. Custa pouco e aumenta muito sua segurança.",
      },
    ],
  },
  {
    id: "bow",
    name: "Arco",
    category: "combate",
    short: "Controle inimigos à distância.",
    variants: [
      {
        name: "Arco",
        img: [wiki("Bow_JE2_BE1.png"), item("bow")],
        desc: "Deixa lutas contra esqueletos, creepers, ghasts e blazes muito mais seguras.",
        recipe: [
          null,
          "stick",
          "string",
          "stick",
          null,
          "string",
          null,
          "stick",
          "string",
        ],
        legend: { stick: "Graveto", string: "Linha" },
        tip: "Encantamentos como Poder e Infinidade transformam o arco em uma ferramenta absurda.",
      },
      {
        name: "Besta",
        img: [wiki("Crossbow_JE2_BE2.png"), item("crossbow")],
        desc: "Arma de disparo que pode carregar flechas e fogos de artifício, muito associada aos pillagers.",
        recipe: [
          null,
          "stick",
          null,
          "iron",
          "string",
          "iron",
          null,
          "stick",
          null,
        ],
        legend: { stick: "Graveto", iron: "Ferro", string: "Linha" },
        tip: "Boa para disparos carregados antes do combate.",
      },
    ],
  },
  {
    id: "bucket",
    name: "Balde",
    category: "exploracao",
    short: "Ferramenta simples que salva vidas.",
    variants: [
      {
        name: "Balde vazio",
        img: [wiki("Bucket_JE2_BE2.png"), item("bucket")],
        desc: "Carrega água, lava, leite ou alguns mobs aquáticos.",
        recipe: [null, null, null, "iron", null, "iron", null, "iron", null],
        legend: { iron: "Ferro" },
        tip: "Tenha sempre pelo menos um balde no inventário.",
      },
      {
        name: "Balde de água",
        img: [wiki("Water_Bucket_JE2_BE2.png"), item("water_bucket")],
        desc: "Permite apagar lava, salvar queda, descer cavernas e criar caminhos improvisados.",
        recipe: [null, null, null, null, "bucket", null, null, null, null],
        legend: { bucket: "Balde vazio" },
        tip: "Treine queda com água: é uma das habilidades mais úteis do jogo.",
      },
      {
        name: "Balde de lava",
        img: [wiki("Lava_Bucket_JE2_BE2.png"), item("lava_bucket")],
        desc: "Serve como combustível forte, armadilha ou ferramenta de combate com muito cuidado.",
        recipe: [null, null, null, null, "bucket", null, null, null, null],
        legend: { bucket: "Balde vazio" },
        tip: "Nunca use perto de madeira se não quiser perder a base.",
      },
    ],
  },
  {
    id: "boat",
    name: "Barcos",
    category: "exploracao",
    short: "Transporte por rios, oceanos e até mobs.",
    variants: [
      {
        name: "Barco de carvalho",
        img: [wiki("Oak_Boat_JE2_BE2.png"), item("oak_boat")],
        desc: "Transporte simples para rios e oceanos. Também prende muitos mobs e facilita transporte.",
        recipe: [
          null,
          null,
          null,
          "planks",
          null,
          "planks",
          "planks",
          "planks",
          "planks",
        ],
        legend: { planks: "Tábuas" },
        tip: "Barcos são ótimos para mover aldeões e mobs sem trilhos.",
      },
      {
        name: "Barco com baú",
        img: [wiki("Oak_Boat_with_Chest_JE1_BE1.png"), item("oak_chest_boat")],
        desc: "Leva itens durante exploração marítima ou viagens longas.",
        recipe: [null, null, null, null, "chest", null, null, "boat", null],
        legend: { chest: "Baú", boat: "Barco" },
        tip: "Excelente para expedições em oceanos e manguezais.",
      },
    ],
  },
  {
    id: "lead",
    name: "Laço",
    category: "exploracao",
    short: "Conduz animais e alguns mobs.",
    variants: [
      {
        name: "Laço",
        img: [wiki("Lead_JE2_BE2.png"), item("lead")],
        desc: "Serve para puxar animais, prender mobs em cercas e organizar fazendas.",
        recipe: [
          "string",
          "string",
          null,
          "string",
          "slime",
          null,
          null,
          null,
          "string",
        ],
        legend: { string: "Linha", slime: "Bola de slime" },
        tip: "Útil para levar animais até uma base sem depender de comida.",
      },
    ],
  },
  {
    id: "mapcompass",
    name: "Mapa e bússola",
    category: "exploracao",
    short: "Orientação para não perder base e biomas.",
    variants: [
      {
        name: "Bússola",
        img: [wiki("Compass_JE3_BE3.gif"), item("compass")],
        desc: "Aponta para o spawn do mundo e ajuda na orientação inicial.",
        recipe: [
          null,
          "iron",
          null,
          "iron",
          "redstone",
          "iron",
          null,
          "iron",
          null,
        ],
        legend: { iron: "Ferro", redstone: "Redstone" },
        tip: "Marque coordenadas mesmo usando bússola.",
      },
      {
        name: "Mapa vazio",
        img: [wiki("Empty_Map_JE2_BE2.png"), item("map")],
        desc: "Permite registrar terreno explorado e organizar regiões.",
        recipe: [
          "paper",
          "paper",
          "paper",
          "paper",
          "compass",
          "paper",
          "paper",
          "paper",
          "paper",
        ],
        legend: { paper: "Papel", compass: "Bússola" },
        tip: "Faça cópias de mapas importantes antes de sair explorando.",
      },
    ],
  },
  {
    id: "ender_eye",
    name: "Olho do Ender",
    category: "exploracao",
    short: "Guia até a fortaleza e ativa o portal do End.",
    variants: [
      {
        name: "Olho do Ender",
        img: [wiki("Eye_of_Ender_JE2_BE2.png"), item("ender_eye")],
        desc: "Combina pérola do Ender com pó de blaze. É usado para localizar fortalezas e ativar o portal do End.",
        recipe: [
          null,
          null,
          null,
          null,
          "enderPearl",
          "blazePowder",
          null,
          null,
          null,
        ],
        legend: { enderPearl: "Pérola do Ender", blazePowder: "Pó de blaze" },
        tip: "Leve vários. Alguns quebram ao serem lançados.",
      },
    ],
  },
  {
    id: "elytra",
    name: "Élitro",
    category: "exploracao",
    short: "Mobilidade de fim de jogo.",
    variants: [
      {
        name: "Élitro",
        img: [wiki("Elytra_JE2_BE2.png"), item("elytra")],
        desc: "Encontrado em navios das cidades do End. Permite planar e voar com fogos de artifício.",
        recipe: [],
        legend: {},
        tip: "Use Remendo e Durabilidade para não perder seu melhor item de mobilidade.",
      },
    ],
  },
  {
    id: "door_stairs",
    name: "Blocos de construção",
    category: "construcao",
    short: "Peças que dão forma e detalhe para bases.",
    variants: [
      {
        name: "Porta de carvalho",
        img: [wiki("Oak_Door_JE5_BE2.png"), item("oak_door")],
        desc: "Portas protegem entradas e ajudam a construir casas funcionais.",
        recipe: [
          "planks",
          "planks",
          null,
          "planks",
          "planks",
          null,
          "planks",
          "planks",
          null,
        ],
        legend: { planks: "Tábuas" },
        tip: "Em vilas, portas e camas ajudam a dar sensação de casas completas.",
      },
      {
        name: "Escadas de carvalho",
        img: [wiki("Oak_Stairs_JE5_BE2.png"), item("oak_stairs")],
        desc: "Escadas evitam blocos retos demais e criam telhados, bancos e detalhes.",
        recipe: [
          "planks",
          null,
          null,
          "planks",
          "planks",
          null,
          "planks",
          "planks",
          "planks",
        ],
        legend: { planks: "Tábuas" },
        tip: "Use escadas para dar profundidade em telhados e paredes.",
      },
      {
        name: "Vidro",
        img: [wiki("Glass_JE4_BE3.png"), block("glass")],
        desc: "Janelas deixam a base mais viva e ajudam a enxergar ameaças.",
        recipe: ["glass"],
        legend: { glass: "Areia fundida" },
        tip: "Painéis de vidro costumam ficar mais elegantes que blocos inteiros.",
      },
      {
        name: "Andaime",
        img: [wiki("Scaffolding_JE2_BE2.png"), item("scaffolding")],
        desc: "Facilita construir alto e desmontar rápido.",
        recipe: [
          "bamboo",
          null,
          "bamboo",
          "bamboo",
          "string",
          "bamboo",
          "bamboo",
          null,
          "bamboo",
        ],
        legend: { bamboo: "Bambu", string: "Linha" },
        tip: "Perfeito para torres, telhados e projetos grandes.",
      },
    ],
  },
  {
    id: "enchanting",
    name: "Encantamentos",
    category: "encantamento",
    short: "Melhora ferramentas, armas e armaduras.",
    variants: [
      {
        name: "Mesa de encantamentos",
        img: [
          block("enchanting_table_top"),
          wiki("Enchanting_Table_JE4_BE2.gif"),
        ],
        desc: "Permite encantar equipamentos usando experiência e lápis-lazúli. Com estantes ao redor, libera níveis melhores.",
        recipe: [
          "book",
          null,
          null,
          "diamond",
          "obsidian",
          "diamond",
          "obsidian",
          "obsidian",
          "obsidian",
        ],
        legend: { book: "Livro", diamond: "Diamante", obsidian: "Obsidian" },
        tip: "Coloque estantes ao redor deixando um bloco de distância.",
      },
      {
        name: "Bigorna",
        img: [item("anvil"), wiki("Anvil_JE3_BE2.png")],
        desc: "Repara, renomeia e combina encantamentos. É essencial para equipamentos avançados.",
        recipe: [
          "iron",
          "iron",
          "iron",
          null,
          "iron",
          null,
          "iron",
          "iron",
          "iron",
        ],
        legend: { iron: "Ferro/blocos de ferro" },
        tip: "Use para combinar livros encantados e manter ferramentas boas por mais tempo.",
      },
      {
        name: "Livro encantado",
        img: [wiki("Enchanted_Book_JE2_BE2.gif"), item("enchanted_book")],
        desc: "Armazena encantamentos para aplicar depois na bigorna.",
        recipe: [],
        legend: {},
        tip: "Bibliotecários são uma das melhores fontes de livros encantados.",
      },
    ],
  },
  {
    id: "food",
    name: "Comidas importantes",
    category: "alimentos",
    short: "Comida segura sustenta exploração longa.",
    variants: [
      {
        name: "Pão",
        img: [wiki("Bread_JE3_BE3.png"), item("bread")],
        desc: "Comida simples, barata e fácil de obter com trigo ou aldeões fazendeiros.",
        recipe: ["wheat", "wheat", "wheat", null, null, null, null, null, null],
        legend: { wheat: "Trigo" },
        tip: "Vilas costumam facilitar muito comida no começo.",
      },
      {
        name: "Maçã dourada",
        img: [wiki("Golden_Apple_JE2_BE2.png"), item("golden_apple")],
        desc: "Item defensivo forte para lutas perigosas e exploração arriscada.",
        recipe: [
          "gold",
          "gold",
          "gold",
          "gold",
          "apple",
          "gold",
          "gold",
          "gold",
          "gold",
        ],
        legend: { gold: "Ouro", apple: "Maçã" },
        tip: "Guarde para combate realmente perigoso.",
      },
      {
        name: "Cenoura dourada",
        img: [wiki("Golden_Carrot_JE4_BE3.png"), item("golden_carrot")],
        desc: "Uma das comidas mais eficientes do jogo.",
        recipe: [
          "gold",
          "gold",
          "gold",
          "gold",
          "carrot",
          "gold",
          "gold",
          "gold",
          "gold",
        ],
        legend: { gold: "Pepita de ouro", carrot: "Cenoura" },
        tip: "Boa para jogadores mais avançados com fazenda e ouro sobrando.",
      },
    ],
  },
  {
    id: "resources",
    name: "Recursos raros",
    category: "recursos",
    short: "Materiais que destravam progresso, trocas e equipamentos melhores.",
    variants: [
      {
        name: "Carvão",
        img: [item("coal"), wiki("Coal_JE4_BE3.png")],
        desc: "Combustível básico e ingrediente de tochas. No começo, carvão vale mais do que parece.",
        recipe: [],
        legend: {},
        tip: "Carvão vira luz, comida cozida e minério fundido.",
      },
      {
        name: "Ferro",
        img: [item("iron_ingot"), wiki("Iron_Ingot_JE3_BE2.png")],
        desc: "Material do escudo, balde, armadura, ferramentas e muita coisa útil.",
        recipe: [],
        legend: {},
        tip: "Priorize escudo e balde antes de gastar tudo em armadura.",
      },
      {
        name: "Diamante",
        img: [item("diamond"), wiki("Diamond_JE3_BE3.png")],
        desc: "Material de equipamentos fortes e mesa de encantamentos.",
        recipe: [],
        legend: {},
        tip: "Guarde para picareta, mesa de encantamentos e equipamentos que vão receber encantamentos.",
      },
      {
        name: "Esmeralda",
        img: [item("emerald"), wiki("Emerald_JE3_BE3.png")],
        desc: "Moeda dos aldeões. Fica muito forte quando você organiza profissões.",
        recipe: [],
        legend: {},
        tip: "Fazendeiros e flecheiros são bons para criar economia cedo.",
      },
      {
        name: "Lápis-lazúli",
        img: [item("lapis_lazuli"), wiki("Lapis_Lazuli_JE2_BE2.png")],
        desc: "Necessário para usar mesa de encantamentos.",
        recipe: [],
        legend: {},
        tip: "Não jogue fora: parece comum, mas falta quando você começa a encantar.",
      },
    ],
  },
  {
    id: "armor",
    name: "Armaduras",
    category: "combate",
    short: "Proteção por etapas para exploração e combate.",
    variants: [
      {
        name: "Armadura de couro",
        img: [item("leather_chestplate")],
        desc: "Proteção simples e mais estética do que eficiente, mas útil no começo ou para neve fofa com botas.",
        recipe: [],
        legend: {},
        tip: "Botas de couro ajudam a andar sobre neve fofa.",
      },
      {
        name: "Armadura de ferro",
        img: [item("iron_chestplate")],
        desc: "A primeira armadura realmente confiável para cavernas, mobs e exploração.",
        recipe: [],
        legend: {},
        tip: "É o melhor custo-benefício do começo.",
      },
      {
        name: "Armadura de diamante",
        img: [item("diamond_chestplate")],
        desc: "Proteção forte para meio/fim de jogo, principalmente encantada.",
        recipe: [],
        legend: {},
        tip: "Encante antes de arriscar em lugares perigosos.",
      },
      {
        name: "Armadura de netherita",
        img: [item("netherite_chestplate")],
        desc: "Versão avançada, mais resistente e ideal para equipamentos definitivos.",
        recipe: [],
        legend: {},
        tip: "Use para peças com bons encantamentos, não para qualquer item aleatório.",
      },
    ],
  },
  {
    id: "potions",
    name: "Poções",
    category: "exploracao",
    short:
      "Efeitos temporários que deixam exploração e combate muito mais seguros.",
    variants: [
      {
        name: "Poção de visão noturna",
        img: [item("potion")],
        desc: "Ajuda em cavernas, oceanos e exploração noturna.",
        recipe: [],
        legend: {},
        tip: "Muito útil para monumentos oceânicos e cavernas enormes.",
      },
      {
        name: "Poção de resistência ao fogo",
        img: [item("potion")],
        desc: "Uma das melhores garantias de sobrevivência no Nether.",
        recipe: [],
        legend: {},
        tip: "Leve antes de atravessar mares de lava ou enfrentar blazes.",
      },
      {
        name: "Poção de cura",
        img: [item("potion")],
        desc: "Recuperação rápida em combate.",
        recipe: [],
        legend: {},
        tip: "Carregue para lutas longas e raids.",
      },
    ],
  },
  {
    id: "mobility",
    name: "Mobilidade",
    category: "exploracao",
    short: "Itens para viajar, fugir, marcar caminho e voltar vivo.",
    variants: [
      {
        name: "Pérola do Ender",
        img: [item("ender_pearl"), wiki("Ender_Pearl_JE3_BE2.png")],
        desc: "Teleporte arriscado, mas muito útil para atravessar buracos, fugir e avançar no End.",
        recipe: [],
        legend: {},
        tip: "Causa dano ao usar. Não confie cegamente se estiver com pouca vida.",
      },
      {
        name: "Foguete",
        img: [item("firework_rocket"), wiki("Firework_Rocket_JE2_BE2.png")],
        desc: "Com élitro, vira combustível de voo. Sem élitro, ainda pode ser usado em bestas.",
        recipe: [
          "paper",
          null,
          null,
          "gunpowder",
          null,
          null,
          null,
          null,
          null,
        ],
        legend: { paper: "Papel", gunpowder: "Pólvora" },
        tip: "Depois da élitro, fogos viram item obrigatório.",
      },
      {
        name: "Bússola",
        img: [item("compass"), wiki("Compass_JE3_BE3.gif")],
        desc: "Ajuda orientação, principalmente junto com mapas e lodestone.",
        recipe: [
          null,
          "iron",
          null,
          "iron",
          "redstone",
          "iron",
          null,
          "iron",
          null,
        ],
        legend: { iron: "Ferro", redstone: "Redstone" },
        tip: "Não substitui coordenadas, mas ajuda a não se perder cedo.",
      },
    ],
  },
  {
    id: "more_food",
    name: "Comidas do dia a dia",
    category: "alimentos",
    short: "Opções simples para não depender só de pão.",
    variants: [
      {
        name: "Bife assado",
        img: [item("cooked_beef"), wiki("Steak_JE4_BE3.png")],
        desc: "Uma das comidas mais práticas e fortes do jogo comum.",
        recipe: [],
        legend: {},
        tip: "Fazenda de vaca dá comida e couro ao mesmo tempo.",
      },
      {
        name: "Frango assado",
        img: [item("cooked_chicken"), wiki("Cooked_Chicken_JE3_BE3.png")],
        desc: "Fácil de produzir com galinhas e sementes.",
        recipe: [],
        legend: {},
        tip: "Boa opção quando você já tem um galinheiro.",
      },
      {
        name: "Batata assada",
        img: [item("baked_potato"), wiki("Baked_Potato_JE4_BE3.png")],
        desc: "Comida simples, escalável e fácil de farmar.",
        recipe: [],
        legend: {},
        tip: "Uma plantação grande resolve comida por muito tempo.",
      },
      {
        name: "Cenoura",
        img: [item("carrot"), wiki("Carrot_JE3_BE2.png")],
        desc: "Serve como comida simples e também para porcos/coelhos.",
        recipe: [],
        legend: {},
        tip: "Pode virar cenoura dourada depois.",
      },
    ],
  },
  {
    id: "rare_loot",
    name: "Loot especial",
    category: "exploracao",
    short: "Itens de estruturas e eventos que mudam o ritmo do jogo.",
    variants: [
      {
        name: "Totem da imortalidade",
        img: [item("totem_of_undying"), wiki("Totem_of_Undying_JE2_BE2.png")],
        desc: "Salva o jogador da morte quando segurado. Dropa de invocadores.",
        recipe: [],
        legend: {},
        tip: "Leve em raids, mansões e exploração arriscada.",
      },
      {
        name: "Concha de shulker",
        img: [item("shulker_shell"), wiki("Shulker_Shell_JE2_BE2.png")],
        desc: "Ingrediente da caixa de shulker, uma das melhores formas de carregar itens.",
        recipe: [],
        legend: {},
        tip: "Depois do End, isso muda completamente armazenamento.",
      },
      {
        name: "Disco de música",
        img: [item("music_disc_cat"), wiki("Music_Disc_Cat_JE1_BE1.png")],
        desc: "Item colecionável para jukebox, com valor mais estético e divertido.",
        recipe: [],
        legend: {},
        tip: "Creepers mortos por esqueletos podem dropar discos.",
      },
    ],
  },
];


const explore = [
  {
    name: "Vilas",
    tag: "Overworld",
    img: ["assets/backgrounds/card_vila_exploracao.webp"],
    desc: "Vilas são pontos de troca, abrigo e progressão. Cada bioma muda o visual e alguns detalhes.",
    variants: [
      {
        name: "Vila de planície",
        img: [
          "assets/backgrounds/card_vila_exploracao.webp",
          wiki("Plains_Village.png"),
        ],
        desc: "A vila mais clássica e amigável para começo de mundo.",
        facts: [
          "Boa para camas, comida e primeiros aldeões.",
          "Fácil de transformar em base inicial.",
        ],
        extraHTML: detailPanelHTML(
          "O que aproveitar aqui",
          [
            { label: "Camas", img: [item("red_bed")] },
            { label: "Composteira", img: [item("wheat")] },
            { label: "Golem de ferro", img: [entity("iron_golem")] },
            { label: "Atril e trocas", img: [item("book")] },
          ],
          [
            "Ilumine ruas e telhados para impedir mobs.",
            "Use blocos de trabalho para “rolar” profissões melhores.",
          ],
        ),
      },
      {
        name: "Vila do deserto",
        img: [wiki("Desert_Village.png")],
        desc: "Visual de arenito, clima aberto e bastante potencial para bases temáticas.",
        facts: [
          "Arenito e vidro combinam muito aqui.",
          "As casas costumam ser bem fáceis de adaptar.",
        ],
      },
      {
        name: "Vila da savana",
        img: [wiki("Savanna_Village.png")],
        desc: "Boa para quem gosta de madeira de acácia e construções abertas.",
        facts: [
          "Combina com casas elevadas e deck de madeira.",
          "Costuma ser fácil de enxergar à distância.",
        ],
      },
      {
        name: "Vila nevada",
        img: [wiki("Snowy_Village.png")],
        desc: "Charmosa e perigosa se não estiver bem iluminada.",
        facts: [
          "Lanternas combinam muito.",
          "Proteja aldeões de zumbis e do relevo irregular.",
        ],
      },
      {
        name: "Vila da taiga",
        img: [wiki("Taiga_Village.png")],
        desc: "Rústica e ótima para paletas com madeira escura e pinheiro.",
        facts: [
          "Boa inspiração para vilas medievais.",
          "Fica bonita com armazéns e estábulos.",
        ],
      },
    ],
  },
  {
    name: "Templos e dungeons",
    tag: "Loot",
    img: ["assets/backgrounds/templos__card_exploracao.webp"],
    desc: "Estruturas com armadilhas, baús e materiais que podem acelerar a sua progressão.",
    variants: [
      {
        name: "Templo do deserto",
        img: [
          "assets/backgrounds/templos__card_exploracao.webp",
          wiki("Desert_Pyramid.png"),
        ],
        desc: "Tem baús escondidos abaixo da câmara central e uma armadilha de TNT.",
        facts: [
          "Quebre a placa de pressão antes de abrir tudo.",
          "Vale a pena no início e no meio do jogo.",
        ],
        extraHTML: detailPanelHTML(
          "Normalmente compensa buscar",
          [
            { label: "TNT", img: [item("gunpowder")] },
            { label: "Ouro", img: [item("gold_ingot")] },
            { label: "Maçã dourada", img: [item("golden_apple")] },
            {
              label: "Ossos e esmeraldas",
              img: [item("bone"), item("emerald")],
            },
          ],
          ["Leve tochas e blocos para subir com segurança."],
        ),
      },
      {
        name: "Templo da selva",
        img: [wiki("Jungle_Pyramid.png")],
        desc: "Estrutura com alavancas, armadilhas de flecha e baús escondidos.",
        facts: [
          "Explore com calma, porque as alavancas escondem loot.",
          "Linhas e flechas são comuns ali.",
        ],
      },
      {
        name: "Dungeon",
        img: ["assets/backgrounds/dungeon.webp"],
        desc: "Pequena sala com spawner e baús. Às vezes vira ótima farm depois.",
        facts: [
          "Ilumine o spawner para controlar os mobs.",
          "Anote a posição para transformar em farm depois.",
        ],
      },
      {
        name: "Monumento oceânico",
        img: [
          "assets/backgrounds/oceantemple.webp",
          wiki("Ocean_Monument.png"),
        ],
        desc: "Estrutura submarina perigosa, mas cheia de personalidade e ótima para grandes projetos.",
        facts: [
          "Guardiões e Elder Guardians dão bastante trabalho.",
          "Poções e portas ajudam muito.",
        ],
      },
    ],
  },
  {
    name: "Nether",
    tag: "Dimensão",
    img: ["assets/backgrounds/nether_card_exploracao.jpeg"],
    desc: "Biomas tensos, estruturas valiosas e toda a progressão para alcançar o End.",
    variants: [
      {
        name: "Nether Wastes",
        img: ["assets/backgrounds/nether_card_exploracao.jpeg"],
        desc: "O Nether clássico: fogo, lava, piglins e grandes áreas abertas.",
        facts: [
          "Marque muito bem o portal.",
          "Leve blocos extras para pontes seguras.",
        ],
      },
      {
        name: "Floresta carmesim",
        img: [wiki("Crimson_Forest.png")],
        desc: "Bioma carregado de hoglins, piglins e blocos vermelhos.",
        facts: [
          "Uma peça de ouro evita hostilidade imediata dos piglins.",
          "Bom lugar para carne e madeira do Nether.",
        ],
      },
      {
        name: "Fortaleza do Nether",
        img: [
          "assets/backgrounds/netherforte.avif",
          wiki("Nether_Fortress.png"),
        ],
        desc: "Uma das estruturas mais importantes do jogo: é aqui que a run para o End realmente começa.",
        facts: [
          "Blazes são o objetivo principal.",
          "Com Wither Skeletons, corredores estreitos podem ajudar muito.",
        ],
        extraHTML: detailPanelHTML(
          "O que você encontra aqui",
          [
            { label: "Blaze rod", img: [item("blaze_rod")] },
            { label: "Nether wart", img: [item("nether_wart")] },
            { label: "Wither Skeleton", img: [entity("wither_skeleton")] },
            { label: "Baús", img: [item("chest")] },
          ],
          [
            "Blaze rods viram pó de blaze para fabricar Olhos do Ender.",
            "Plante nether wart na base se quiser poções depois.",
            "Escudo e arco resolvem boa parte do perigo inicial.",
          ],
        ),
      },
      {
        name: "Bastion Remnant",
        img: ["assets/backgrounds/bastion.webp", wiki("Bastion_Remnant.png")],
        desc: "Estrutura hostil com piglins brutos, muito ouro e loot excelente.",
        facts: [
          "É melhor entrar preparado.",
          "Abra baús com cuidado, porque os piglins reagem.",
        ],
        extraHTML: detailPanelHTML(
          "Costuma valer a pena por causa de",
          [
            { label: "Ouro", img: [item("gold_ingot")] },
            { label: "Piglins", img: [entity("piglin")] },
            { label: "Lodestone / loot raro", img: [item("compass")] },
            { label: "Crossbows", img: [item("crossbow")] },
          ],
          ["Se possível, use blocos para se proteger dos piglins brutos."],
        ),
      },
      {
        name: "Vale das almas",
        img: [wiki("Soul_Sand_Valley.png")],
        desc: "Bioma aberto e traiçoeiro, com pouca cobertura e muitos projéteis.",
        facts: [
          "Ghasts e esqueletos dominam o espaço.",
          "A areia das almas atrapalha muito o movimento.",
        ],
      },
    ],
  },
  {
    name: "End",
    tag: "Fim de jogo",
    img: ["assets/backgrounds/end_card_exploracao.jpg"],
    desc: "A etapa final da progressão, com chefão, cidades do End e alguns dos melhores itens de mobilidade.",
    variants: [
      {
        name: "Ilha central do End",
        img: ["assets/backgrounds/end_card_exploracao.jpg"],
        desc: "Aqui você enfrenta o Ender Dragon e destrói cristais para impedir a cura do boss.",
        facts: [
          "Leve arco, blocos e balde de água.",
          "Cair no vazio continua sendo o maior perigo.",
        ],
      },
      {
        name: "End City",
        img: ["assets/backgrounds/endcity.webp", wiki("End_City.png")],
        desc: "Estrutura repleta de shulkers, blocos únicos e loot avançado.",
        facts: [
          "Shulkers podem te fazer levitar.",
          "Leve muitas pérolas e blocos.",
        ],
        extraHTML: detailPanelHTML(
          "Vale a pena por causa de",
          [
            { label: "Shulker shell", img: [item("shulker_shell")] },
            { label: "Armadura encantada", img: [item("diamond_chestplate")] },
            { label: "Baús e ferramentas", img: [item("chest")] },
            { label: "Blocos do End", img: [item("ender_pearl")] },
          ],
          ["Excelente para caixas de shulker e loot de fim de jogo."],
        ),
      },
      {
        name: "Navio do End",
        img: [wiki("End_Ship.png")],
        desc: "Estrutura anexada a algumas cidades do End. É o local clássico da élitro.",
        facts: [
          "A élitro muda completamente a mobilidade.",
          "Queda no vazio continua sendo risco real.",
        ],
        extraHTML: detailPanelHTML(
          "O item principal daqui é",
          [
            { label: "Élitro", img: [item("elytra")] },
            { label: "Cabeça de dragão", img: [entity("enderman")] },
            {
              label: "Shulkers próximos",
              img: ["assets/selected/mobs/end/Shulker_Closed.png"],
            },
          ],
          ["Limpe os shulkers próximos antes de pegar a élitro com pressa."],
        ),
      },
    ],
  },
];

const construction = [
  {
    name: "Madeiras",
    tag: "Blocos",
    img: ["assets/backgrounds/madeira_construcao_card.webp"],
    desc: "Troncos, tábuas, escadas e portas para casas, vilas e detalhes.",
    variants: [
      {
        name: "Carvalho",
        img: ["assets/backgrounds/madeira_construcao_card.webp"],
        desc: "A madeira mais básica e flexível para qualquer projeto.",
        facts: [
          "Boa para início de jogo.",
          "Combina com pedra e vidro sem erro.",
        ],
      },
      {
        name: "Pinheiro / Spruce",
        img: ["assets/backgrounds/taiga.jpg"],
        desc: "Perfeito para cabanas, vilas medievais e estruturas mais sóbrias.",
        facts: ["Fica muito bem com pedra e deepslate."],
      },
      {
        name: "Cerejeira e bambu",
        img: ["assets/backgrounds/cherry.webp"],
        desc: "Opções mais estilizadas para bases bonitas e diferentes.",
        facts: [
          "Cerejeira fica ótima em builds decorativas.",
          "Bambu combina com telhados e interiores claros.",
        ],
      },
    ],
  },
  {
    name: "Pedras",
    tag: "Construção",
    img: ["assets/backgrounds/pedras_construcao_card.jpg"],
    desc: "Stone, cobblestone, andesita, tijolos e outras bases de construção resistente.",
    variants: [
      {
        name: "Pedra básica",
        img: ["assets/backgrounds/pedras_construcao_card.jpg"],
        desc: "Pedra e pedregulho formam a base do começo do jogo.",
        facts: [
          "Escadas e lajes dão profundidade.",
          "Combine com madeira para não ficar chapado.",
        ],
      },
      {
        name: "Pedra talhada e tijolos",
        img: ["assets/backgrounds/castelo.jpg"],
        desc: "Boa para castelos, muros e obras mais limpas.",
        facts: ["Stone bricks e variantes rachadas trazem textura."],
      },
      {
        name: "Deepslate e pedra escura",
        img: ["assets/backgrounds/dark.jpg"],
        desc: "Ideal para minas, fortalezas e bases mais sombrias.",
        facts: ["Fica excelente com lanternas e detalhes de cobre."],
      },
    ],
  },
  {
    name: "Minérios",
    tag: "Recursos",
    img: ["assets/backgrounds/minerios_construcao_card.jpg"],
    desc: "Blocos de minério e blocos compactados para mineração ou decoração temática.",
    variants: [
      {
        name: "Ferro, carvão e redstone",
        img: ["assets/backgrounds/minerios_construcao_card.jpg"],
        desc: "Os mais usados no começo e meio do jogo.",
        facts: ["Ferro define progresso.", "Redstone libera automação."],
      },
      {
        name: "Ouro e lapis",
        img: [item("gold_ingot"), item("lapis_lazuli")],
        desc: "Úteis para trocas, decoração e encantamento.",
        facts: ["Ouro também ajuda no Nether."],
      },
      {
        name: "Diamante e netherita",
        img: [item("diamond"), item("netherite_ingot")],
        desc: "Materiais de topo, ótimos para salas de troféu e detalhes de riqueza.",
        facts: ["Use com moderação em decoração, porque são caros."],
      },
    ],
  },
  {
    name: "Armazenamento e trabalho",
    tag: "Utilidade",
    img: ["assets/backgrounds/armazenamento_construcao_card.jpg"],
    desc: "Blocos para organizar recursos, fabricar e processar tudo com eficiência.",
    variants: [
      {
        name: "Baús e barris",
        img: [item("chest")],
        desc: "O coração do armazém.",
        facts: ["Agrupe por categoria.", "Deixe espaço para crescer."],
      },
      {
        name: "Sala de trabalho",
        img: [item("crafting_table"), item("furnace")],
        desc: "Bancada, fornalhas, bigorna e encantamento em um só setor.",
        facts: ["Evita andar pela base inteira."],
      },
      {
        name: "Baú do Ender e shulkers",
        img: [item("ender_chest"), item("shulker_shell")],
        desc: "A etapa avançada de armazenamento portátil.",
        facts: ["Depois do End, isso muda completamente sua logística."],
      },
    ],
  },
  {
    name: "Iluminação",
    tag: "Segurança",
    img: ["assets/backgrounds/iluminacao_construcao_card.jpg"],
    desc: "Luz evita spawn e ainda muda totalmente a atmosfera da construção.",
    variants: [
      {
        name: "Tochas e lanternas",
        img: [
          "assets/backgrounds/iluminacao_construcao_card.jpg",
          item("lantern"),
        ],
        desc: "A solução mais prática para bases, minas e vilas.",
        facts: ["Lanternas ficam melhores em interiores."],
      },
      {
        name: "Soul lantern e luz temática",
        img: [item("soul_lantern")],
        desc: "Boa para builds sombrias ou paletas frias.",
        facts: ["Combina com deepslate, warped e nether brick."],
      },
      {
        name: "Glowstone e iluminação embutida",
        img: ["assets/backgrounds/1upd.jpg"],
        desc: "Ótimo para esconder a luz no piso, teto ou jardins.",
        facts: ["Use alçapões, carpetes e folhas para disfarçar."],
      },
    ],
  },
  {
    name: "Redstone",
    tag: "Mecanismos",
    img: ["assets/backgrounds/redstone_construcao_card.jpg"],
    desc: "Portas, farms, elevadores e automação simples ou avançada.",
    variants: [
      {
        name: "Portas e pistões",
        img: ["assets/backgrounds/redstone_construcao_card.jpg"],
        desc: "Base da automação visível e dos mecanismos de entrada.",
        facts: ["Pistões ocultos criam entradas secretas."],
      },
      {
        name: "Farms simples",
        img: [item("hopper"), item("redstone")],
        desc: "Fornos automáticos, galinheiros e coleta ajudam demais.",
        facts: ["Comece com soluções pequenas e úteis."],
      },
      {
        name: "Circuitos decorativos",
        img: [item("redstone")],
        desc: "Use redstone também para iluminação, sons e portas estilosas.",
        facts: ["Mesmo pouco redstone já muda bastante sua base."],
      },
    ],
  },
  {
    name: "Decoração",
    tag: "Estética",
    img: ["assets/backgrounds/decoracao_construcao_card.webp"],
    desc: "Estantes, interiores, varandas, cozinhas e detalhes que tiram a build do genérico.",
    variants: [
      {
        name: "Interiores",
        img: ["assets/backgrounds/decoracao_construcao_card.webp"],
        desc: "Camas, estantes, lareiras, mesas e tapetes dão vida à base.",
        facts: ["Detalhe pequeno muda tudo."],
      },
      {
        name: "Fachadas e profundidade",
        img: ["assets/backgrounds/castelo.jpg"],
        desc: "Trapdoors, cercas, folhas e escadas ajudam a quebrar superfícies retas.",
        facts: ["Profundidade visual é meio caminho para uma build boa."],
      },
      {
        name: "Paletas temáticas",
        img: ["assets/backgrounds/cherry.webp"],
        desc: "Combine bioma, madeira e iluminação para dar identidade.",
        facts: ["Não misture muitos materiais sem motivo."],
      },
    ],
  },
  {
    name: "Natureza",
    tag: "Terreno",
    img: ["assets/backgrounds/natureza_construcao_card.webp"],
    desc: "Blocos naturais para paisagismo, jardins e integração da base com o mundo.",
    variants: [
      {
        name: "Folhas, flores e grama",
        img: ["assets/backgrounds/natureza_construcao_card.webp"],
        desc: "Ótimo para jardins e trilhas mais orgânicas.",
        facts: ["Bone meal ajuda muito a encher áreas verdes."],
      },
      {
        name: "Água e relevo",
        img: ["assets/backgrounds/floresta.jpg"],
        desc: "Lagos, pontes e desníveis deixam a base menos artificial.",
        facts: ["Use lajes e escadas para suavizar encostas."],
      },
      {
        name: "Cogumelos e pântano",
        img: ["assets/backgrounds/cogu.jpg"],
        desc: "Boa linha para builds mais fantásticas e mágicas.",
        facts: ["Também combina com iluminação baixa e paletas escuras."],
      },
    ],
  },
  {
    name: "Nether e End",
    tag: "Dimensões",
    img: ["assets/backgrounds/nether_end_construcao_card.webp"],
    desc: "Blocos únicos das outras dimensões para projetos mais exóticos e de fim de jogo.",
    variants: [
      {
        name: "Nether bricks e basalt",
        img: ["assets/backgrounds/nether_end_construcao_card.webp"],
        desc: "Fortalezas, corredores, caldeirões e builds sombrias ficam ótimos assim.",
        facts: ["Misture com soul lanterns e correntes."],
      },
      {
        name: "Warped / Crimson",
        img: ["assets/backgrounds/nether.jpg"],
        desc: "Trazem uma identidade muito forte e diferente para interiores e exteriores.",
        facts: [
          "Madeiras do Nether aceitam fogo ao redor sem tanto conflito visual.",
        ],
      },
      {
        name: "Purpur e End stone",
        img: ["assets/backgrounds/endcity.webp"],
        desc: "Ótimos para torres, palácios mágicos e construções de fim de jogo.",
        facts: ["Fica lindo com vidro roxo e iluminação escondida."],
      },
    ],
  },
];

const extraCategories = {
  shaders: {
    title: "Shaders",
    tag: "Visual",
    desc: "Melhoram luz, sombra, água e atmosfera. Normalmente precisam de Iris/Oculus.",
    img: ["assets/backgrounds/shaders_card.webp"],
    items: [
      {
        name: "Iris Shaders",
        tag: "Loader",
        img: ["assets/backgrounds/cherry.webp"],
        desc: "Carregador moderno de shaders para Java Edition, normalmente usado junto com Sodium.",
        link: "https://modrinth.com/mod/iris",
      },
      {
        name: "Complementary Reimagined",
        tag: "Visual",
        img: ["assets/backgrounds/expl.jpg"],
        desc: "Shader bonito, equilibrado e pensado para manter a cara original do Minecraft.",
        link: "https://modrinth.com/shader/complementary-reimagined",
      },
      {
        name: "Complementary Unbound",
        tag: "Visual",
        img: ["assets/backgrounds/vila1.avif"],
        desc: "Mais cinematográfico, com visual mais livre e forte para prints.",
        link: "https://modrinth.com/shader/complementary-unbound",
      },
      {
        name: "BSL Shaders",
        tag: "Visual",
        img: ["assets/backgrounds/fundo2.jpg"],
        desc: "Shader clássico, colorido e muito usado em vídeos e screenshots.",
        link: "https://modrinth.com/shader/bsl-shaders",
      },
      {
        name: "MakeUp Ultra Fast",
        tag: "Leve",
        img: ["assets/backgrounds/floresta.jpg"],
        desc: "Boa opção para tentar visual melhor sem pesar tanto quanto shaders pesados.",
        link: "https://modrinth.com/shader/makeup-ultra-fast-shaders",
      },
      {
        name: "Sildur’s Vibrant",
        tag: "Clássico",
        img: ["assets/backgrounds/cherry.webp"],
        desc: "Shader tradicional, com cores fortes e várias opções de desempenho.",
        link: "https://sildurs-shaders.github.io/",
      },
    ],
  },
  mods: {
    title: "Mods",
    tag: "Java / Mods",
    desc: "Mudam ou melhoram mecânicas. Alguns são de performance; outros adicionam sistemas inteiros.",
    img: ["assets/backgrounds/mods_card.jpg"],
    items: [
      {
        name: "Sodium",
        tag: "Performance",
        img: [wiki("Grass_Block_JE7_BE6.png"), "assets/backgrounds/fundo2.jpg"],
        desc: "Mod muito usado para melhorar FPS no Java Edition, especialmente junto com Fabric.",
        link: "https://modrinth.com/mod/sodium",
      },
      {
        name: "Lithium",
        tag: "Performance",
        img: ["assets/backgrounds/cobble.jpg"],
        desc: "Otimiza sistemas internos do jogo sem mudar a jogabilidade de forma perceptível.",
        link: "https://modrinth.com/mod/lithium",
      },
      {
        name: "FerriteCore",
        tag: "Performance",
        img: ["assets/backgrounds/bloco.jpg"],
        desc: "Reduz uso de memória, útil principalmente em modpacks.",
        link: "https://modrinth.com/mod/ferrite-core",
      },
      {
        name: "Just Enough Items",
        tag: "Receitas",
        img: ["assets/mods/just-enough-items.jpg"],
        desc: "Mostra receitas e usos de itens dentro do jogo. Excelente para modpacks.",
        link: "https://www.curseforge.com/minecraft/mc-mods/jei",
      },
      {
        name: "Xaero’s Minimap",
        tag: "Mapa",
        img: [wiki("Filled_Map_JE2_BE2.png")],
        desc: "Adiciona minimapa e waypoints, muito útil para exploração.",
        link: "https://modrinth.com/mod/xaeros-minimap",
      },
      {
        name: "Mouse Tweaks",
        tag: "Qualidade de vida",
        img: [wiki("Chest_JE4_BE2.png")],
        desc: "Melhora a movimentação de itens no inventário.",
        link: "https://modrinth.com/mod/mouse-tweaks",
      },
      {
        name: "RLCraft",
        tag: "Modpack",
        img: ["assets/mods/rlcraft.jpg"],
        desc: "Modpack famoso por deixar o Minecraft mais difícil, com sobrevivência brutal e progressão lenta.",
        link: "https://www.curseforge.com/minecraft/modpacks/rlcraft",
      },
      {
        name: "Distant Horizons",
        tag: "Visual / LOD",
        img: ["assets/mods/distant-horizons.jpg"],
        desc: "Expande a distância visível usando LODs, deixando montanhas e biomas aparecerem muito além do render padrão.",
        link: "https://www.curseforge.com/minecraft/mc-mods/distant-horizons",
      },
      {
        name: "Biomes O’ Plenty",
        tag: "Exploração",
        img: ["assets/mods/biomes-o-plenty.jpg"],
        desc: "Adiciona novos biomas, árvores, plantas e variações de terreno para renovar o Overworld.",
        link: "https://www.curseforge.com/minecraft/mc-mods/biomes-o-plenty",
      },
      {
        name: "Alex’s Mobs",
        tag: "Criaturas",
        img: ["assets/mods/alexs-mobs.jpg"],
        desc: "Inclui mobs inspirados em animais reais e criaturas fantásticas, sem perder a cara de Minecraft.",
        link: "https://www.curseforge.com/minecraft/mc-mods/alexs-mobs",
      },
      {
        name: "The Aether",
        tag: "Dimensão",
        img: ["assets/mods/aether.jpg"],
        desc: "Clássico mod de dimensão no céu, com ilhas, dungeons e equipamentos próprios.",
        link: "https://www.curseforge.com/minecraft/mc-mods/aether",
      },
      {
        name: "Macaw’s Furniture",
        tag: "Decoração",
        img: ["assets/mods/macaws-furniture.jpg"],
        desc: "Pacote voltado a decoração e interiores, com móveis para casas e bases mais vivas.",
        link: "https://www.curseforge.com/minecraft/mc-mods/macaws-furniture",
      },
    ],
  },
  addons: {
    title: "Add-ons packs",
    tag: "Bedrock / Packs",
    desc: "Conteúdo extra especialmente para Bedrock/Marketplace: mapas, blocos, experiências prontas e resource packs.",
    img: ["assets/backgrounds/addons_card.webp"],
    items: [
      {
        name: "Resource packs",
        tag: "Texturas",
        img: ["assets/backgrounds/bloco.jpg"],
        desc: "Mudam texturas, sons e detalhes visuais sem alterar necessariamente a jogabilidade.",
        link: "https://www.minecraft.net/marketplace",
      },
      {
        name: "Behavior packs",
        tag: "Bedrock",
        img: ["assets/backgrounds/mesa.webp"],
        desc: "Alteram comportamentos e mecânicas no Bedrock Edition.",
        link: "https://learn.microsoft.com/minecraft/creator/documents/gettingstarted",
      },
      {
        name: "Mapas de aventura",
        tag: "Mapas",
        img: ["assets/backgrounds/dungeon.webp"],
        desc: "Mundos prontos com desafios, construções e objetivos próprios.",
        link: "https://www.minecraft.net/marketplace",
      },
      {
        name: "Packs de construção",
        tag: "Construção",
        img: ["assets/backgrounds/castelo.jpg"],
        desc: "Pacotes focados em estruturas, blocos visuais e decoração.",
        link: "https://www.minecraft.net/marketplace",
      },
      {
        name: "Add-ons de mobs",
        tag: "Mobs",
        img: ["assets/backgrounds/pillager.webp"],
        desc: "Adicionam criaturas, comportamentos e desafios extras.",
        link: "https://www.minecraft.net/marketplace",
      },
      {
        name: "Templates de mundo",
        tag: "Mundos",
        img: ["assets/backgrounds/ocean.webp"],
        desc: "Mundos-base para começar partidas com visual ou proposta diferente.",
        link: "https://www.minecraft.net/marketplace",
      },
    ],
  },
};

const S = (p) => asset("assets/selected/" + p);
const V = (p) => S("villagers/" + p);
const M = (p) => S("mobs/" + p);
const make = (id, name, category, tag, short, img, variants, type = tag) => ({
  id,
  name,
  category,
  tag,
  type,
  short,
  img: [img],
  variants,
});
const one = (name, img, desc, facts = [], extraHTML = "") => ({
  name,
  img: [img],
  desc,
  facts,
  extraHTML,
});

const finalMobSections = [
  {
    id: "aldeoes",
    title: "Aldeões",
    desc: "Biomas, profissões e cura de aldeão zumbi.",
    img: [V("biomas/Plains_Villager_Base.png")],
    entries: [
      make(
        "villager-biomes",
        "Aldeões por bioma",
        "aldeoes",
        "Aldeões",
        "Planície, deserto, savana, neve, taiga, pântano e selva.",
        V("biomas/Plains_Villager_Base.png"),
        [
          one(
            "Aldeão de planície",
            V("biomas/Plains_Villager_Base.png"),
            "Aldeão comum de planície, visual clássico do sistema de vilas.",
            [
              "Base para profissões e trocas.",
              "A aparência muda conforme o bioma.",
            ],
          ),
          one(
            "Aldeão do deserto",
            V("biomas/Desert_Villager_Base.png"),
            "Variação visual ligada às vilas do deserto.",
            [
              "Combina com casas de arenito.",
              "Funciona como qualquer aldeão comum.",
            ],
          ),
          one(
            "Aldeão da savana",
            V("biomas/Savanna_Villager_Base.png"),
            "Variação de clima quente e vilas abertas.",
            ["Combina com madeira de acácia."],
          ),
          one(
            "Aldeão nevado",
            V("biomas/Snowy_Villager_Base.png"),
            "Variação de vilas frias e regiões nevadas.",
            ["Visual de roupa mais pesada."],
          ),
          one(
            "Aldeão da taiga",
            V("biomas/Taiga_Villager_Base.png"),
            "Variação rústica ligada a vilas de taiga.",
            ["Combina com madeira de pinheiro."],
          ),
          one(
            "Aldeão do pântano",
            V("biomas/Swamp_Villager_Base.png"),
            "Variação de pântano, mais rara por não ter vila natural comum.",
            ["Ótimo para curiosidade visual."],
          ),
          one(
            "Aldeão da selva",
            V("biomas/Jungle_Villager_Base.png"),
            "Variação de selva, também mais rara no jogo comum.",
            ["Boa para mostrar biomas especiais."],
          ),
        ],
      ),
      make(
        "librarian",
        "Bibliotecário",
        "aldeoes",
        "Profissão",
        "Livros encantados, etiquetas e trocas muito fortes.",
        V("profissoes/Plains_Librarian.png"),
        [
          one(
            "Bibliotecário",
            V("profissoes/Plains_Librarian.png"),
            "Profissão ligada ao atril. É uma das mais valiosas por causa dos livros encantados.",
            ["Bloco de trabalho: atril.", "Pode vender livros encantados."],
          ),
        ],
      ),
      make(
        "farmer",
        "Fazendeiro",
        "aldeoes",
        "Profissão",
        "Comida, esmeraldas e economia inicial.",
        V("profissoes/Plains_Farmer.png"),
        [
          one(
            "Fazendeiro",
            V("profissoes/Plains_Farmer.png"),
            "Profissão ligada à composteira, muito boa no começo do jogo.",
            [
              "Bloco de trabalho: composteira.",
              "Troca plantações por esmeraldas.",
            ],
          ),
        ],
      ),
      make(
        "cleric",
        "Clérigo",
        "aldeoes",
        "Profissão",
        "Poções, redstone e itens mágicos.",
        V("profissoes/Plains_Cleric.png"),
        [
          one(
            "Clérigo",
            V("profissoes/Plains_Cleric.png"),
            "Profissão ligada ao suporte de poções.",
            [
              "Pode vender pérola do Ender em níveis altos.",
              "Útil para progressão mágica.",
            ],
          ),
        ],
      ),
      make(
        "armorer",
        "Armeiro",
        "aldeoes",
        "Profissão",
        "Armaduras e equipamentos defensivos.",
        V("profissoes/Plains_Armorer.png"),
        [
          one(
            "Armeiro",
            V("profissoes/Plains_Armorer.png"),
            "Profissão ligada ao alto-forno e armaduras.",
            ["Pode vender armaduras úteis sem depender só de mineração."],
          ),
        ],
      ),
      make(
        "toolsmith",
        "Ferreiro de ferramentas",
        "aldeoes",
        "Profissão",
        "Ferramentas, picaretas, pás e machados.",
        V("profissoes/Plains_Toolsmith.png"),
        [
          one(
            "Ferreiro de ferramentas",
            V("profissoes/Plains_Toolsmith.png"),
            "Profissão ligada à bancada de ferraria.",
            ["Pode vender ferramentas encantadas."],
          ),
        ],
      ),
      make(
        "weaponsmith",
        "Ferreiro de armas",
        "aldeoes",
        "Profissão",
        "Espadas, machados e combate.",
        V("profissoes/Plains_Weaponsmith.png"),
        [
          one(
            "Ferreiro de armas",
            V("profissoes/Plains_Weaponsmith.png"),
            "Profissão ligada ao rebolo e armas.",
            ["Pode vender espadas e machados."],
          ),
        ],
      ),
      make(
        "cartographer",
        "Cartógrafo",
        "aldeoes",
        "Profissão",
        "Mapas e exploração.",
        V("profissoes/Plains_Cartographer.png"),
        [
          one(
            "Cartógrafo",
            V("profissoes/Plains_Cartographer.png"),
            "Profissão ligada à mesa de cartografia.",
            ["Útil para mapas e exploração de estruturas."],
          ),
        ],
      ),
      make(
        "fletcher",
        "Flecheiro",
        "aldeoes",
        "Profissão",
        "Flechas, arcos e troca de gravetos.",
        V("profissoes/Plains_Fletcher.png"),
        [
          one(
            "Flecheiro",
            V("profissoes/Plains_Fletcher.png"),
            "Profissão ligada à mesa de arquearia.",
            ["Trocar gravetos por esmeraldas costuma ser muito forte."],
          ),
        ],
      ),
      make(
        "mason",
        "Pedreiro",
        "aldeoes",
        "Profissão",
        "Blocos de construção e decoração.",
        V("profissoes/Plains_Mason.png"),
        [
          one(
            "Pedreiro",
            V("profissoes/Plains_Mason.png"),
            "Profissão ligada ao cortador de pedras.",
            ["Boa para blocos de construção e terracota."],
          ),
        ],
      ),
      make(
        "zombie-farmer",
        "Aldeão zumbi",
        "aldeoes",
        "Aldeões",
        "Pode ser curado e voltar a ser aldeão.",
        V("zumbis/Zombie_Farmer.png"),
        [
          one(
            "Aldeão zumbi",
            V("zumbis/Zombie_Farmer.png"),
            "Pode ser curado usando Fraqueza e maçã dourada.",
            [
              "Curar pode melhorar trocas.",
              "Proteja depois de curar para não perder de novo.",
            ],
          ),
        ],
      ),
    ],
  },
  {
    id: "illagers",
    title: "Illagers",
    desc: "Patrulhas, raids, bestas, machados e magia.",
    img: [M("illagers/Pillager_JE2.png")],
    entries: [
      make(
        "pillager",
        "Pillager",
        "illagers",
        "Illagers",
        "Usa besta e aparece em patrulhas, postos e raids.",
        M("illagers/Pillager_JE2.png"),
        [
          one(
            "Pillager",
            M("illagers/Pillager_JE2.png"),
            "Saqueador básico armado com besta.",
            ["Escudo ajuda muito contra bestas."],
          ),
          one(
            "Pillager com estandarte",
            M("illagers/Pillager_with_Ominous_Banner.png"),
            "Capitão de patrulha ou raid com estandarte ameaçador.",
            ["Pode estar ligado ao Mau Presságio."],
          ),
        ],
      ),
      make(
        "vindicator",
        "Vingador",
        "illagers",
        "Illagers",
        "Illager com machado e muito dano corpo a corpo.",
        M("illagers/Vindicator_JE3.png"),
        [
          one(
            "Vingador",
            M("illagers/Vindicator_JE3.png"),
            "Ataca com machado e chega perto rápido.",
            ["Mantenha distância."],
          ),
          one(
            "Vingador atacando",
            M("illagers/Vindicator_attacking.png"),
            "Versão em pose de ataque.",
            ["Arco e escudo ajudam bastante."],
          ),
        ],
      ),
      make(
        "evoker",
        "Invocador",
        "illagers",
        "Illagers",
        "Magia, vexes e Totem da Imortalidade.",
        M("illagers/Evoker_JE2.png"),
        [
          one(
            "Invocador",
            M("illagers/Evoker_JE2.png"),
            "Illager mágico encontrado em mansões e raids.",
            ["Dropa Totem da Imortalidade."],
          ),
          one(
            "Invocador atacando",
            M("illagers/Evoker_attacking.png"),
            "Pose de ataque mágico.",
            ["Prioridade máxima em raids."],
          ),
        ],
      ),
      make(
        "illusioner",
        "Ilusionista",
        "illagers",
        "Illagers",
        "Mob raro/não usado normalmente, mas faz parte da família illager.",
        M("illagers/Illusioner_with_Ominous_Banner.png"),
        [
          one(
            "Ilusionista",
            M("illagers/Illusioner_with_Ominous_Banner.png"),
            "Illager incomum ligado a ilusões e arco.",
            ["Bom para mostrar curiosidade da família illager."],
          ),
        ],
      ),
    ],
  },
  {
    id: "passivos",
    title: "Passivos",
    desc: "Animais e mobs tranquilos para comida, lã, couro, transporte e decoração.",
    img: [M("passivos/Cow_JE5_BE2.png")],
    entries: [
      make(
        "cow",
        "Vaca",
        "passivos",
        "Passivo",
        "Couro, leite e comida forte.",
        M("passivos/Cow_JE5_BE2.png"),
        [
          one(
            "Vaca",
            M("passivos/Cow_JE5_BE2.png"),
            "Animal passivo muito útil para comida, couro e leite.",
            ["Trigo atrai e reproduz vacas.", "Leite remove efeitos."],
          ),
        ],
      ),
      make(
        "pig",
        "Porco",
        "passivos",
        "Passivo",
        "Fonte simples de carne.",
        M("passivos/Pig_JE3_BE2.png"),
        [
          one(
            "Porco",
            M("passivos/Pig_JE3_BE2.png"),
            "Animal passivo usado principalmente como fonte de carne.",
            ["Pode ser montado com sela."],
          ),
        ],
      ),
      make(
        "chicken",
        "Galinha",
        "passivos",
        "Passivo",
        "Ovos, penas e frango.",
        M("passivos/Chicken_JE2_BE2.png"),
        [
          one(
            "Galinha",
            M("passivos/Chicken_JE2_BE2.png"),
            "Pequena, fácil de reproduzir e ótima para farm simples.",
            ["Sementes atraem galinhas."],
          ),
        ],
      ),
      make(
        "sheep",
        "Ovelha",
        "passivos",
        "Passivo",
        "Lã para cama, decoração e construções.",
        M("passivos/Ovelha.png"),
        [
          one("Ovelha", M("passivos/Ovelha.png"), "Fornece lã e carne.", [
            "Tesoura coleta lã sem matar.",
          ]),
        ],
      ),
      make(
        "rabbit",
        "Coelho",
        "passivos",
        "Passivo",
        "Animal pequeno de biomas variados.",
        M("passivos/Coelho.png"),
        [
          one(
            "Coelho",
            M("passivos/Coelho.png"),
            "Mob passivo pequeno e rápido.",
            ["Pode ser atraído com cenoura."],
          ),
        ],
      ),
      make(
        "camel",
        "Camelo",
        "passivos",
        "Passivo",
        "Montaria alta e estilosa.",
        M("passivos/Camel.png"),
        [
          one(
            "Camelo",
            M("passivos/Camel.png"),
            "Montaria passiva que pode carregar jogador.",
            ["A altura ajuda contra alguns mobs."],
          ),
        ],
      ),
      make(
        "fox",
        "Raposa",
        "passivos",
        "Passivo",
        "Mob rápido e carismático.",
        M("passivos/Fox.png"),
        [
          one(
            "Raposa",
            M("passivos/Fox.png"),
            "Aparece em biomas frios e taigas.",
            ["Pode segurar itens na boca."],
          ),
          one(
            "Raposa da neve",
            M("passivos/Snow_Fox.png"),
            "Variação branca de biomas nevados.",
            ["Visual ótimo para biomas frios."],
          ),
        ],
      ),
      make(
        "parrots",
        "Papagaios",
        "passivos",
        "Passivo",
        "Variações coloridas para selvas.",
        M("passivos/Sitting_Red_Parrot.png"),
        [
          one(
            "Papagaio vermelho",
            M("passivos/Sitting_Red_Parrot.png"),
            "Variação vermelha sentada.",
            ["Pode imitar sons de mobs."],
          ),
          one(
            "Papagaio azul",
            M("passivos/Sitting_Blue_Parrot.png"),
            "Variação azul sentada.",
          ),
          one(
            "Papagaio verde",
            M("passivos/Sitting_Green_Parrot.png"),
            "Variação verde sentada.",
          ),
          one(
            "Papagaio cinza",
            M("passivos/Sitting_Gray_Parrot.png"),
            "Variação cinza sentada.",
          ),
          one(
            "Papagaio ciano",
            M("passivos/Sitting_Cyan_Parrot.png"),
            "Variação ciano sentada.",
          ),
        ],
      ),
    ],
  },
  {
    id: "aquaticos",
    title: "Aquáticos",
    desc: "Criaturas da água, peixes, lulas, axolotes e tartarugas.",
    img: [M("aquaticos/Lula.png")],
    entries: [
      make(
        "squid",
        "Lula",
        "aquaticos",
        "Aquático",
        "Fonte de bolsa de tinta.",
        M("aquaticos/Lula.png"),
        [
          one(
            "Lula",
            M("aquaticos/Lula.png"),
            "Nada em água e dropa bolsa de tinta.",
            ["Útil para tinta preta."],
          ),
        ],
      ),
      make(
        "glow-squid",
        "Lula brilhante",
        "aquaticos",
        "Aquático",
        "Dropa tinta brilhante.",
        M("aquaticos/Glow_Squid_JE1.png"),
        [
          one(
            "Lula brilhante",
            M("aquaticos/Glow_Squid_JE1.png"),
            "Variação brilhante da lula comum.",
            ["Usada para itens brilhantes e placas destacadas."],
          ),
        ],
      ),
      make(
        "axolotl",
        "Axolote",
        "aquaticos",
        "Aquático",
        "Várias cores e comportamento especial.",
        M("aquaticos/Axolotl_Hovering_in_Water_(lucy)_JE2.png"),
        [
          one(
            "Axolote Lucy",
            M("aquaticos/Axolotl_Hovering_in_Water_(lucy)_JE2.png"),
            "Variação rosa/lucy.",
          ),
          one(
            "Axolote ciano",
            M("aquaticos/Axolotl_Hovering_in_Water_(cyan)_JE2.png"),
            "Variação ciano.",
          ),
          one(
            "Axolote dourado",
            M("aquaticos/Axolotl_Hovering_in_Water_(gold)_JE2.png"),
            "Variação dourada.",
          ),
          one(
            "Axolote azul",
            M("aquaticos/Axolotl_Hovering_in_Water_(blue)_JE2.png"),
            "Variação azul rara.",
          ),
        ],
      ),
      make(
        "turtle",
        "Tartaruga",
        "aquaticos",
        "Aquático",
        "Mob passivo ligado a praias.",
        M("aquaticos/Turtle.png"),
        [
          one(
            "Tartaruga",
            M("aquaticos/Turtle.png"),
            "Aparece em praias e tem ciclo com ovos.",
            ["Casco de tartaruga é útil para respiração aquática."],
          ),
        ],
      ),
      make(
        "fish",
        "Peixes",
        "aquaticos",
        "Aquático",
        "Bacalhau, salmão, peixes tropicais e baiacu.",
        M("aquaticos/Salmon.png"),
        [
          one(
            "Salmão",
            M("aquaticos/Salmon.png"),
            "Peixe comum em rios e oceanos frios.",
          ),
          one("Bacalhau", M("passivos/Cod.png"), "Peixe comum e simples."),
          one(
            "Peixe-palhaço",
            M("passivos/Clownfish.png"),
            "Variação tropical colorida.",
          ),
          one(
            "Peixe-anjo",
            M("aquaticos/Queen_Angelfish.png"),
            "Peixe tropical decorativo.",
          ),
          one(
            "Baiacu pequeno",
            M("aquaticos/Pufferfish_small.png"),
            "Baiacu antes de inflar.",
          ),
          one(
            "Baiacu grande",
            M("aquaticos/Pufferfish_large.png"),
            "Baiacu inflado e perigoso.",
          ),
        ],
      ),
    ],
  },
  {
    id: "neutros",
    title: "Neutros",
    desc: "Atacam só em certas situações ou têm comportamento condicional.",
    img: [M("neutros/Bee.png")],
    entries: [
      make(
        "bee",
        "Abelha",
        "neutros",
        "Neutro",
        "Mel, colmeias e polinização.",
        M("neutros/Bee.png"),
        [
          one(
            "Abelha",
            M("neutros/Bee.png"),
            "Fica neutra até você atacar ou mexer em colmeia sem cuidado.",
            ["Use fogueira para colher mel com segurança."],
          ),
        ],
      ),
      make(
        "panda",
        "Panda",
        "neutros",
        "Neutro",
        "Variações de panda para selvas de bambu.",
        M("neutros/Panda_JE1_BE1.png"),
        [
          one(
            "Panda",
            M("neutros/Panda_JE1_BE1.png"),
            "Mob neutro/passivo de bambuzais.",
          ),
          one(
            "Panda marrom",
            M("neutros/Brown_Panda_JE1_BE1.png"),
            "Variação marrom rara.",
          ),
          one(
            "Filhote de panda",
            M("neutros/Baby_Panda_BE1.png"),
            "Versão filhote.",
          ),
        ],
      ),
      make(
        "polar-bear",
        "Urso polar",
        "neutros",
        "Neutro",
        "Perigoso se provocado ou perto de filhotes.",
        M("neutros/Polar_Bear_Revision_1.png"),
        [
          one(
            "Urso polar",
            M("neutros/Polar_Bear_Revision_1.png"),
            "Mob de biomas frios que pode atacar em certas condições.",
            ["Cuidado perto de filhotes."],
          ),
        ],
      ),
    ],
  },
  {
    id: "hostis",
    title: "Hostis",
    desc: "Inimigos comuns do Overworld e cavernas.",
    img: [M("hostis/Creeper.png")],
    entries: [
      make(
        "creeper",
        "Creeper",
        "hostis",
        "Hostil",
        "Explode perto do jogador.",
        M("hostis/Creeper.png"),
        [
          one(
            "Creeper",
            M("hostis/Creeper.png"),
            "Aproxima silenciosamente e explode.",
            ["Gatos afastam creepers."],
          ),
          one(
            "Creeper carregado",
            M("hostis/Charged_Creeper_JE1_BE1.png"),
            "Versão eletrificada com explosão muito maior.",
            ["Pode gerar cabeças de mobs em situações específicas."],
          ),
        ],
      ),
      make(
        "zombie",
        "Zumbi",
        "hostis",
        "Hostil",
        "Inimigo básico da noite.",
        M("hostis/Zombie_JE3_BE2.png"),
        [
          one(
            "Zumbi",
            M("hostis/Zombie_JE3_BE2.png"),
            "Mob comum que persegue o jogador.",
          ),
          one(
            "Zumbi com armadura",
            M("hostis/Zombie_in_chainmail_armor.png"),
            "Variação equipada.",
          ),
          one("Husk", M("hostis/Husk_JE2_BE2.png"), "Variação de deserto."),
        ],
      ),
      make(
        "skeleton",
        "Esqueleto",
        "hostis",
        "Hostil",
        "Ataca de longe com arco.",
        M("hostis/Skeleton_JE6_BE4.png"),
        [
          one(
            "Esqueleto",
            M("hostis/Skeleton_JE6_BE4.png"),
            "Atira flechas e é perigoso em terreno aberto.",
          ),
          one(
            "Esqueleto mirando",
            M("hostis/Skeleton_Aiming_JE2_BE3.png"),
            "Pose de mira com arco.",
          ),
          one(
            "Esqueleto errante",
            M("hostis/esqueleto_errante.png"),
            "Variação fria que aplica lentidão.",
          ),
        ],
      ),
      make(
        "spider",
        "Aranha",
        "hostis",
        "Hostil",
        "Escala paredes e aparece à noite.",
        M("hostis/Aranha.png"),
        [
          one(
            "Aranha",
            M("hostis/Aranha.png"),
            "Pode escalar paredes e pressionar o jogador.",
          ),
          one(
            "Aranha das cavernas",
            M("hostis/Cave_Spider_JE2_BE2.png"),
            "Menor e venenosa, comum em minas abandonadas.",
          ),
        ],
      ),
      make(
        "guardian",
        "Guardião",
        "hostis",
        "Hostil",
        "Inimigo dos monumentos oceânicos.",
        M("hostis/Guardiao.png"),
        [
          one(
            "Guardião",
            M("hostis/Guardiao.png"),
            "Mob aquático hostil que ataca com laser.",
          ),
          one(
            "Elder Guardian",
            M("hostis/Elder_Guardian.png"),
            "Versão mais forte, chefe do monumento oceânico.",
          ),
        ],
      ),
      make(
        "drowned",
        "Afogado",
        "hostis",
        "Hostil",
        "Zumbi aquático que pode usar tridente.",
        M("hostis/Drowned.png"),
        [
          one(
            "Afogado",
            M("hostis/Drowned.png"),
            "Variação aquática do zumbi.",
          ),
          one(
            "Afogado com tridente",
            M("hostis/Drowned_with_Trident.png"),
            "Uma das variações mais perigosas na água.",
          ),
        ],
      ),
      make(
        "witch",
        "Bruxa",
        "hostis",
        "Hostil",
        "Usa poções contra o jogador.",
        M("hostis/Bruxa.png"),
        [
          one(
            "Bruxa",
            M("hostis/Bruxa.png"),
            "Mob hostil que usa poções de dano, veneno e cura.",
            ["Arco ajuda a lidar com segurança."],
          ),
        ],
      ),
      make(
        "phantom",
        "Phantom",
        "hostis",
        "Hostil",
        "Aparece se você passa noites sem dormir.",
        M("hostis/Phantom.png"),
        [
          one(
            "Phantom",
            M("hostis/Phantom.png"),
            "Voa e ataca de cima quando o jogador fica sem dormir.",
            ["Dormir evita o problema."],
          ),
        ],
      ),
    ],
  },
  {
    id: "utilitarios",
    title: "Utilitários",
    desc: "Criaturas úteis para defesa, transporte ou companhia.",
    img: [M("utilitarios/Iron_Golem_JE2_BE2.png")],
    entries: [
      make(
        "iron-golem",
        "Golem de ferro",
        "utilitarios",
        "Utilitário",
        "Defensor pesado de vilas.",
        M("utilitarios/Iron_Golem_JE2_BE2.png"),
        [
          one(
            "Golem de ferro",
            M("utilitarios/Iron_Golem_JE2_BE2.png"),
            "Defende aldeões e ataca mobs hostis.",
            ["Pode ser construído pelo jogador."],
          ),
        ],
      ),
      make(
        "snow-golem",
        "Golem de neve",
        "utilitarios",
        "Utilitário",
        "Ajuda, distração e bola de neve.",
        M("utilitarios/Snow_Golem.png"),
        [
          one(
            "Golem de neve",
            M("utilitarios/Snow_Golem.png"),
            "Cria trilha de neve e atira bolas de neve.",
            ["Mais útil como suporte ou decoração."],
          ),
        ],
      ),
      make(
        "wolf",
        "Lobo / cachorro",
        "utilitarios",
        "Utilitário",
        "Companheiro domesticável.",
        M("utilitarios/Lobo.png"),
        [
          one(
            "Lobo / cachorro",
            M("utilitarios/Lobo.png"),
            "Pode ser domesticado com ossos e ajudar em combate.",
            ["Cuidado com lava, queda e explosões."],
          ),
        ],
      ),
      make(
        "horse",
        "Cavalo",
        "utilitarios",
        "Utilitário",
        "Montaria rápida para exploração.",
        M("utilitarios/Cavalo.png"),
        [
          one(
            "Cavalo",
            M("utilitarios/Cavalo.png"),
            "Montaria útil para viajar pelo Overworld.",
            ["Precisa de sela."],
          ),
        ],
      ),
      make(
        "donkey",
        "Burro",
        "utilitarios",
        "Utilitário",
        "Montaria que pode carregar baú.",
        M("utilitarios/Burro.png"),
        [
          one(
            "Burro",
            M("utilitarios/Burro.png"),
            "Pode carregar itens com baú.",
            ["Ótimo para exploração longa."],
          ),
        ],
      ),
    ],
  },
  {
    id: "nether",
    title: "Nether",
    desc: "Mobs da dimensão inferior e suas variações.",
    img: [M("nether/Blaze.png")],
    entries: [
      make(
        "blaze",
        "Blaze",
        "nether",
        "Nether",
        "Essencial para varas de blaze.",
        M("nether/Blaze.png"),
        [
          one(
            "Blaze",
            M("nether/Blaze.png"),
            "Aparece em fortalezas do Nether e dropa varas de blaze.",
            ["Resistência ao fogo ajuda muito."],
          ),
        ],
      ),
      make(
        "ghast",
        "Ghast",
        "nether",
        "Nether",
        "Fantasma gigante que atira bolas explosivas.",
        M("nether/Ghast_JE2_BE2.png"),
        [
          one(
            "Ghast",
            M("nether/Ghast_JE2_BE2.png"),
            "Voa pelo Nether e atira projéteis explosivos.",
            ["É possível rebater bolas de fogo."],
          ),
        ],
      ),
      make(
        "piglin",
        "Piglin",
        "nether",
        "Nether",
        "Trocas com ouro e economia do Nether.",
        M("nether/Piglin.png"),
        [
          one(
            "Piglin",
            M("nether/Piglin.png"),
            "Mob neutro do Nether que interage com ouro.",
          ),
          one(
            "Piglin com besta",
            M("nether/Piglin_with_Crossbow_targeting_JE.png"),
            "Variação armada com besta.",
          ),
        ],
      ),
      make(
        "wither-skeleton",
        "Wither Skeleton",
        "nether",
        "Nether",
        "Dropa cabeça usada para invocar o Wither.",
        M("nether/Wither_Skeleton.png"),
        [
          one(
            "Wither Skeleton",
            M("nether/Wither_Skeleton.png"),
            "Aparece em fortalezas e aplica efeito Wither.",
            ["Corredores baixos ajudam a enfrentá-lo."],
          ),
        ],
      ),
      make(
        "strider",
        "Strider",
        "nether",
        "Nether",
        "Anda sobre lava com sela.",
        M("nether/Strider_difference.png"),
        [
          one(
            "Strider",
            M("nether/Strider_difference.png"),
            "Mob passivo do Nether usado como montaria na lava.",
          ),
        ],
      ),
      make(
        "magma-cube",
        "Magma Cube",
        "nether",
        "Nether",
        "Slime do Nether.",
        M("nether/Magma_Cube.png"),
        [
          one(
            "Magma Cube",
            M("nether/Magma_Cube.png"),
            "Mob saltador do Nether que se divide em menores.",
          ),
        ],
      ),
    ],
  },
  {
    id: "end",
    title: "End",
    desc: "Criaturas ligadas ao fim do jogo.",
    img: [M("end/Enderman.png")],
    entries: [
      make(
        "enderman",
        "Enderman",
        "end",
        "End",
        "Teleporta e dropa pérola do Ender.",
        M("end/Enderman.png"),
        [
          one(
            "Enderman",
            M("end/Enderman.png"),
            "Neutro até você olhar diretamente ou atacar.",
          ),
          one(
            "Enderman com bloco",
            M("end/Enderman_(holding_Grass_Block).png"),
            "Variação segurando bloco.",
          ),
        ],
      ),
      make(
        "shulker",
        "Shulker",
        "end",
        "End",
        "Protege End Cities e dropa conchas.",
        M("end/Shulker_Closed.png"),
        [
          one(
            "Shulker",
            M("end/Shulker_Closed.png"),
            "Seu projétil levita o jogador.",
            ["Conchas viram caixas de shulker."],
          ),
        ],
      ),
      make(
        "endermite",
        "Endermite",
        "end",
        "End",
        "Pequeno mob que pode aparecer com pérolas.",
        M("end/Endermite.png"),
        [
          one(
            "Endermite",
            M("end/Endermite.png"),
            "Pequeno mob hostil ligado a pérolas do Ender.",
          ),
        ],
      ),
    ],
  },
  {
    id: "bosses",
    title: "Bosses",
    desc: "Chefes e ameaças de fim de jogo.",
    img: [M("bosses/Ender_Dragon.png")],
    entries: [
      make(
        "ender-dragon",
        "Ender Dragon",
        "bosses",
        "Boss final",
        "Chefe principal do End, com card especial e animação própria.",
        M("bosses/Ender_Dragon.gif"),
        [
          one(
            "Ender Dragon",
            M("bosses/Ender_Dragon.gif"),
            "Chefe final clássico do Minecraft. A luta acontece na ilha central do End, com cristais curando o dragão e o portal de retorno abrindo após a vitória.",
            [
              "Destrua os cristais do End antes de focar no dano.",
              "Leve arco, blocos, água, comida boa e pérolas do Ender.",
              "Depois da luta, os gateways levam às ilhas externas e às End Cities.",
            ],
            detailPanelHTML(
              "Preparação recomendada",
              [
                { label: "Arco", img: [item("bow")] },
                { label: "Flechas", img: [item("arrow")] },
                { label: "Balde de água", img: [item("water_bucket")] },
                { label: "Pérolas do Ender", img: [item("ender_pearl")] },
                { label: "Maçã dourada", img: [item("golden_apple")] },
                { label: "Cama reserva", img: [item("red_bed")] },
              ],
              [
                "Use blocos para subir nas torres, mas cuidado com queda.",
                "Água ajuda contra queda e contra Endermen.",
                "O bafo do dragão pode ser coletado em frascos para poções prolongadas.",
              ],
            ) +
              detailPanelHTML(
                "Recompensas e importância",
                [
                  { label: "Portal de retorno", img: [item("ender_eye")] },
                  { label: "Experiência", img: [item("experience_bottle")] },
                  { label: "Dragon breath", img: [item("dragon_breath")] },
                  {
                    label: "Caminho para End Cities",
                    img: [M("end/Shulker_Closed.png")],
                  },
                ],
                [
                  "É o marco simbólico de “zerar” o Minecraft.",
                  "A partir daqui começa a busca por élitro, shulker boxes e exploração do End externo.",
                ],
              ),
          ),
        ],
      ),
      make(
        "wither",
        "Wither",
        "bosses",
        "Boss",
        "Boss invocado com areia das almas e cabeças.",
        M("bosses/Wither_JE2_BE2.png"),
        [
          one(
            "Wither",
            M("bosses/Wither_JE2_BE2.png"),
            "Boss destrutivo invocado manualmente.",
            ["Escolha bem o local da luta."],
          ),
        ],
      ),
    ],
  },
];

const itemExtras = {
  crafting_table: () =>
    chips(
      "Por que fazer cedo",
      [
        { label: "Receitas 3x3", img: I("crafting_table") },
        { label: "Ferramentas", img: I("wooden_pickaxe") },
        { label: "Baús e barcos", img: I("chest") },
        { label: "Levar na exploração", img: I("oak_boat") },
      ],
      [
        "Sem bancada você fica preso às receitas simples do inventário.",
        "Carregar uma bancada evita voltar para a base toda hora.",
      ],
    ),
  furnace: (_entry, slide) => {
    const base = chips(
      "Sistema de fundição",
      [
        { label: "Minérios", img: I("iron_ingot") },
        { label: "Comida", img: I("cooked_beef") },
        { label: "Combustível", img: I("coal") },
        { label: "Produção em série", img: I("chest") },
      ],
      [
        "Use várias fornalhas juntas quando minerar muito.",
        "Alto-forno é para minérios; defumador é para comida.",
      ],
    );
    const byVariant = {
      "Fornalha comum": chips(
        "Vale manter por perto",
        [
          { label: "Comida assada", img: I("cooked_beef") },
          { label: "Minérios fundidos", img: I("iron_ingot") },
          { label: "Combustível", img: I("coal") },
          { label: "Baú de insumos", img: I("chest") },
        ],
        [
          "Uma sala com 4 a 8 fornalhas já agiliza bastante a base.",
          "Carvão, carvão vegetal e lava são combustíveis comuns.",
        ],
      ),
      "Alto-forno": chips(
        "Ideal para",
        [
          { label: "Ferro", img: I("iron_ingot") },
          { label: "Ouro", img: I("gold_ingot") },
          { label: "Armeiro", img: E("villager") },
        ],
        ["Não cozinha comida: foque nele para minério e metal."],
      ),
      "Defumador": chips(
        "Melhor uso",
        [
          { label: "Carne e comida", img: I("cooked_chicken") },
          { label: "Base/fazenda", img: I("barrel") },
          { label: "Açougueiro", img: E("villager") },
        ],
        ["É mais valioso quando sua base já produz muita comida."],
      ),
    };
    return extraJoin(base, byVariant[slide?.name]);
  },
  bed: () =>
    chips(
      "Uso e perigo",
      [
        { label: "Spawn", img: I("red_bed") },
        { label: "Lã", img: I("white_wool") },
        { label: "Tábuas", img: I("oak_planks") },
        { label: "Explode no Nether/End", img: I("gunpowder") },
      ],
      [
        "No Overworld, dormir evita noites perigosas.",
        "No Nether e no End, cama explode e pode ser usada contra bosses com cuidado.",
      ],
    ),
  chest: () =>
    chips(
      "Organização prática",
      [
        { label: "Baú", img: I("chest") },
        { label: "Barril", img: I("barrel") },
        { label: "Placas", img: I("oak_sign") },
        { label: "Moldura", img: I("item_frame") },
      ],
      [
        "Separe mineração, madeira, comida, combate e construção.",
        "Um armazém bom economiza mais tempo do que parece.",
      ],
    ),
  torch: () =>
    chips(
      "Iluminação útil",
      [
        { label: "Tocha", img: I("torch") },
        { label: "Lanterna", img: I("lantern") },
        { label: "Fogueira", img: I("campfire") },
        { label: "Soul lantern", img: I("soul_lantern") },
      ],
      [
        "Tocha é eficiência; lanterna é acabamento.",
        "Iluminar cavernas e arredores da base evita sustos e facilita voltar pelo caminho.",
      ],
    ),
  shield: () =>
    chips(
      "Contra o que brilha",
      [
        { label: "Esqueletos", img: E("skeleton") },
        { label: "Creeper", img: E("creeper") },
        { label: "Pillager", img: E("pillager") },
        { label: "Custo baixo", img: I("iron_ingot") },
      ],
      [
        "É um dos melhores itens de sobrevivência do começo.",
        "Bloquear no momento certo vale mais do que armadura ruim.",
      ],
    ),
  bow: () =>
    chips(
      "Combate seguro",
      [
        { label: "Flechas", img: I("arrow") },
        { label: "Linha", img: I("string") },
        { label: "Esqueletos", img: E("skeleton") },
        { label: "Ghasts e blazes", img: E("ghast") },
      ],
      [
        "Arco controla creepers, esqueletos, blazes e ghasts sem chegar perto.",
        "Encantamentos como Poder e Infinidade mudam completamente o valor dele.",
      ],
    ),
  bucket: () =>
    chips(
      "Sempre leve um",
      [
        { label: "Água", img: I("water_bucket") },
        { label: "Lava", img: I("lava_bucket") },
        { label: "Leite", img: I("milk_bucket") },
        { label: "Ferro", img: I("iron_ingot") },
      ],
      [
        "Balde de água salva de queda, lava e cavernas ruins.",
        "Balde de lava é combustível forte, mas perigoso perto de madeira.",
      ],
    ),
  boat: () =>
    chips(
      "Mais útil do que parece",
      [
        { label: "Transporte", img: I("oak_boat") },
        { label: "Baú com barco", img: I("oak_chest_boat") },
        { label: "Mover mobs", img: I("lead") },
        { label: "Exploração", img: I("map") },
      ],
      [
        "Barcos prendem muitos mobs e ajudam a transportar aldeões.",
        "Com baú, viram mini armazém para viagens longas.",
      ],
    ),
  lead: () =>
    chips(
      "Usos práticos",
      [
        { label: "Animais", img: I("wheat") },
        { label: "Cavalos e lhamas", img: I("saddle") },
        { label: "Cercas", img: I("oak_sign") },
        { label: "Slime", img: I("slime_ball") },
      ],
      [
        "Facilita levar animais para currais.",
        "Prender animais em cerca deixa a base mais organizada.",
      ],
    ),
  mapcompass: () =>
    chips(
      "Não se perder",
      [
        { label: "Mapa", img: I("map") },
        { label: "Bússola", img: I("compass") },
        { label: "Papel", img: I("paper") },
        { label: "Coordenadas", img: I("clock_00") },
      ],
      [
        "Mapa ajuda a visualizar região; coordenadas ainda são a forma mais segura.",
        "Faça cópias de mapas importantes antes de explorar muito longe.",
      ],
    ),
  ender_eye: () =>
    chips(
      "Progressão ao End",
      [
        { label: "Pérola do Ender", img: I("ender_pearl") },
        { label: "Pó de blaze", img: I("blaze_powder") },
        { label: "Portal do End", img: I("ender_eye") },
        { label: "Fortaleza", img: I("map") },
      ],
      [
        "Use para encontrar a fortaleza e completar o portal.",
        "Leve unidades extras: alguns olhos quebram ao serem lançados.",
      ],
    ),
  elytra: () =>
    chips(
      "Voo de fim de jogo",
      [
        { label: "Élitro", img: I("elytra") },
        { label: "Foguetes", img: I("firework_rocket") },
        { label: "End City", img: I("shulker_shell") },
        { label: "Conserto", img: I("enchanted_book") },
      ],
      [
        "Com foguetes, vira o melhor transporte do jogo.",
        "Encantamentos como Remendo e Durabilidade são quase obrigatórios.",
      ],
    ),
  door_stairs: () =>
    chips(
      "Blocos de acabamento",
      [
        { label: "Portas", img: I("oak_door") },
        { label: "Vidro", img: I("glass") },
        { label: "Andaime", img: I("bamboo") },
        { label: "Tábuas", img: I("oak_planks") },
      ],
      [
        "Escadas, lajes e portas quebram paredes retas e deixam a construção menos chapada.",
        "Andaime é ótimo para builds altas.",
      ],
    ),
  enchanting: () =>
    chips(
      "Preparação",
      [
        { label: "Lápis", img: I("lapis_lazuli") },
        { label: "Livros", img: I("book") },
        { label: "Bigorna", img: I("anvil") },
        { label: "XP", img: I("experience_bottle") },
      ],
      [
        "Mesa de encantamento ganha força com estantes ao redor.",
        "Livros encantados são mais flexíveis que encantar item direto.",
      ],
    ),
  food: () =>
    chips(
      "Comida confiável",
      [
        { label: "Pão", img: I("bread") },
        { label: "Bife", img: I("cooked_beef") },
        { label: "Batata assada", img: I("baked_potato") },
        { label: "Maçã dourada", img: I("golden_apple") },
      ],
      [
        "No começo, pão resolve. Depois, bife, porco assado ou batata assada sustentam melhor.",
        "Guarde maçã dourada para perigo real, não para fome comum.",
      ],
    ),
  resources: () =>
    chips(
      "Quando guardar",
      [
        { label: "Diamante", img: I("diamond") },
        { label: "Netherita", img: I("netherite_ingot") },
        { label: "Esmeralda", img: I("emerald") },
        { label: "Obsidiana", img: I("obsidian") },
      ],
      [
        "Diamante e netherita são recursos de progressão: não gaste tudo em decoração cedo.",
        "Esmeralda vale mais quando você monta uma economia com aldeões.",
      ],
    ),
  armor: () =>
    chips(
      "Ordem de progressão",
      [
        { label: "Couro", img: I("leather_chestplate") },
        { label: "Ferro", img: I("iron_chestplate") },
        { label: "Diamante", img: I("diamond_chestplate") },
        { label: "Netherita", img: I("netherite_chestplate") },
      ],
      [
        "Ferro é o melhor custo-benefício do começo.",
        "Diamante e netherita valem mais quando encantados.",
      ],
    ),
  potions: () =>
    chips(
      "Antes de explorar pesado",
      [
        { label: "Suporte de poções", img: I("brewing_stand") },
        { label: "Poção", img: I("potion") },
        { label: "Blaze powder", img: I("blaze_powder") },
        { label: "Nether wart", img: I("nether_wart") },
      ],
      [
        "Resistência ao fogo muda o Nether.",
        "Visão noturna ajuda muito em oceanos e cavernas grandes.",
      ],
    ),
  mobility: () =>
    chips(
      "Movimento e fuga",
      [
        { label: "Pérola", img: I("ender_pearl") },
        { label: "Foguete", img: I("firework_rocket") },
        { label: "Bússola", img: I("compass") },
        { label: "Barco", img: I("oak_boat") },
      ],
      [
        "Mobilidade não é só velocidade: também é sobreviver quando o caminho dá errado.",
      ],
    ),
  more_food: () =>
    chips(
      "Farmar comida",
      [
        { label: "Bife", img: I("cooked_beef") },
        { label: "Frango", img: I("cooked_chicken") },
        { label: "Batata", img: I("baked_potato") },
        { label: "Cenoura", img: I("carrot") },
      ],
      [
        "Escolha uma fonte principal de comida e automatize/organize cedo.",
        "Galinha dá ovo e pena; vaca dá couro e comida forte.",
      ],
    ),
  rare_loot: () =>
    chips(
      "Itens que mudam o jogo",
      [
        { label: "Totem", img: I("totem_of_undying") },
        { label: "Shulker shell", img: I("shulker_shell") },
        { label: "Disco", img: I("music_disc_cat") },
        { label: "Élitro", img: I("elytra") },
      ],
      [
        "Loot especial normalmente vem de estruturas, raids ou End.",
        "Esses itens merecem baú separado.",
      ],
    ),
};

const constructionExtras = {
  Madeiras: {
    Carvalho: () =>
      chips(
        "Onde pega e como usar",
        [
          { label: "Florestas e planícies", img: I("oak_log") },
          { label: "Tábuas", img: I("oak_planks") },
          { label: "Porta", img: I("oak_door") },
          { label: "Barco", img: I("oak_boat") },
        ],
        [
          "É a madeira mais neutra e combina com quase qualquer base.",
          "Use troncos nos cantos e tábuas nas paredes para não ficar plano.",
        ],
      ),
    "Pinheiro / Spruce": () =>
      chips(
        "Estilo recomendado",
        [
          { label: "Taiga", img: I("spruce_boat") },
          { label: "Pedra", img: I("stone") },
          { label: "Lanterna", img: I("lantern") },
          { label: "Barril", img: I("barrel") },
        ],
        [
          "Perfeita para cabanas, vilas medievais e armazéns.",
          "Combina muito com pedra, deepslate e telhados altos.",
        ],
      ),
    "Cerejeira e bambu": () =>
      chips(
        "Paleta mais leve",
        [
          { label: "Cerejeira", img: I("cherry_boat") },
          { label: "Bambu", img: I("bamboo") },
          { label: "Vidro", img: I("glass") },
          { label: "Lanterna", img: I("lantern") },
        ],
        [
          "Cerejeira fica delicada; bambu passa sensação de construção clara e moderna.",
        ],
      ),
  },
  Pedras: {
    "Pedra básica": () =>
      chips(
        "Usos seguros",
        [
          { label: "Pedregulho", img: I("cobblestone") },
          { label: "Pedra", img: I("stone") },
          { label: "Fornalha", img: I("furnace") },
          { label: "Picareta", img: I("stone_pickaxe") },
        ],
        [
          "É a base de minas e abrigos iniciais.",
          "Misture escadas e lajes para criar profundidade.",
        ],
      ),
    "Pedra talhada e tijolos": () =>
      chips(
        "Boa para estruturas",
        [
          { label: "Muros", img: I("stone") },
          { label: "Castelos", img: I("iron_chestplate") },
          { label: "Lanternas", img: I("lantern") },
          { label: "Correntes", img: I("chain") },
        ],
        [
          "Use para muralhas, torres e bases mais limpas.",
          "Variantes rachadas/musgosas quebram a repetição.",
        ],
      ),
    "Deepslate e pedra escura": () =>
      chips(
        "Clima visual",
        [
          { label: "Pedra escura", img: I("cobblestone") },
          { label: "Soul lantern", img: I("soul_lantern") },
          { label: "Corrente", img: I("chain") },
          { label: "Redstone", img: I("redstone") },
        ],
        [
          "Ótima para minas, fortalezas e salas de redstone.",
          "Precisa de iluminação bem pensada para não ficar apagada demais.",
        ],
      ),
  },
  Minérios: {
    "Ferro, carvão e redstone": () =>
      chips(
        "Ferramenta e uso",
        [
          { label: "Carvão", img: I("coal") },
          { label: "Ferro", img: I("iron_ingot") },
          { label: "Redstone", img: I("redstone") },
          { label: "Picareta de pedra/ferro", img: I("iron_pickaxe") },
        ],
        [
          "Carvão sustenta tochas e fornalhas.",
          "Ferro libera escudo, balde, armadura e ferramentas boas.",
          "Redstone começa a valer quando você pensa em farms e mecanismos.",
        ],
      ),
    "Ouro e lapis": () =>
      chips(
        "Para que serve",
        [
          { label: "Ouro", img: I("gold_ingot") },
          { label: "Lápis", img: I("lapis_lazuli") },
          { label: "Encantamento", img: I("enchanted_book") },
          { label: "Piglins", img: I("golden_carrot") },
        ],
        [
          "Ouro é útil no Nether e em itens específicos.",
          "Lápis é necessário para encantar.",
        ],
      ),
    "Diamante e netherita": () =>
      chips(
        "Progressão avançada",
        [
          { label: "Diamante", img: I("diamond") },
          { label: "Netherita", img: I("netherite_ingot") },
          { label: "Picareta de ferro", img: I("iron_pickaxe") },
          { label: "Picareta de diamante", img: I("diamond_pickaxe") },
        ],
        [
          "Diamante precisa de picareta de ferro ou melhor.",
          "Netherita vem depois do diamante e exige exploração no Nether.",
        ],
      ),
  },
  Iluminação: {
    "Tochas e lanternas": () =>
      chips(
        "Eficiência vs estética",
        [
          { label: "Tocha", img: I("torch") },
          { label: "Lanterna", img: I("lantern") },
          { label: "Carvão", img: I("coal") },
          { label: "Corrente", img: I("chain") },
        ],
        [
          "Tocha é barata e ótima para mina.",
          "Lanterna é melhor para base, vila e construção decorativa.",
        ],
      ),
    "Soul lantern e luz temática": () =>
      chips(
        "Onde usar",
        [
          { label: "Soul lantern", img: I("soul_lantern") },
          { label: "Nether brick", img: I("nether_brick") },
          { label: "Corrente", img: I("chain") },
          { label: "Fogueira das almas", img: I("soul_campfire") },
        ],
        ["Combina com builds frias, mágicas, sombrias e do Nether."],
      ),
    "Glowstone e iluminação embutida": () =>
      chips(
        "Luz escondida",
        [
          { label: "Glowstone dust", img: I("glowstone_dust") },
          { label: "Carpetes/decoração", img: I("white_wool") },
          { label: "Alçapões", img: I("oak_door") },
          { label: "Vidro", img: I("glass") },
        ],
        [
          "Esconder luz no chão, teto e atrás de blocos deixa a build mais limpa.",
        ],
      ),
  },
  Redstone: {
    "Portas e pistões": () =>
      chips(
        "Mecanismos iniciais",
        [
          { label: "Redstone", img: I("redstone") },
          { label: "Repetidor", img: I("repeater") },
          { label: "Alavanca/botão", img: I("stone") },
          { label: "Ferro", img: I("iron_ingot") },
        ],
        ["Comece com portas simples antes de tentar máquinas grandes."],
      ),
    "Farms simples": () =>
      chips(
        "Automação útil",
        [
          { label: "Funil", img: I("hopper") },
          { label: "Baú", img: I("chest") },
          { label: "Redstone", img: I("redstone") },
          { label: "Comida", img: I("wheat") },
        ],
        ["Uma farm pequena de coleta já economiza muito tempo."],
      ),
    "Circuitos decorativos": () =>
      chips(
        "Ideias seguras",
        [
          { label: "Luzes", img: I("lantern") },
          { label: "Portas secretas", img: I("redstone") },
          { label: "Sons/efeitos", img: I("note_block") },
          { label: "Baú escondido", img: I("chest") },
        ],
        ["Use redstone para função, mas também para dar vida à base."],
      ),
  },
};

const mobExtras = {
  "villager-biomes": () =>
    chips(
      "Como aproveitar aldeões",
      [
        { label: "Camas", img: I("red_bed") },
        { label: "Profissões", img: I("lectern") },
        { label: "Trocas", img: I("emerald") },
        { label: "Proteção", img: E("iron_golem") },
      ],
      [
        "Bloco de trabalho define profissão.",
        "Curar aldeão zumbi pode melhorar trocas.",
        "Ilumine e proteja a vila antes de depender dela.",
      ],
    ),
  librarian: () =>
    chips(
      "Por que é forte",
      [
        { label: "Atril", img: I("lectern") },
        { label: "Livros encantados", img: I("enchanted_book") },
        { label: "Esmeraldas", img: I("emerald") },
        { label: "Papel", img: I("paper") },
      ],
      [
        "É um dos melhores aldeões para equipamentos definitivos.",
        "Trocas de papel ajudam a subir nível.",
      ],
    ),
  farmer: () =>
    chips(
      "Economia inicial",
      [
        { label: "Composteira", img: I("composter") },
        { label: "Trigo", img: I("wheat") },
        { label: "Cenoura", img: I("carrot") },
        { label: "Esmeraldas", img: I("emerald") },
      ],
      [
        "Ótimo para converter plantação em esmeralda.",
        "Também ajuda com comida e progressão de vila.",
      ],
    ),
  cleric: () =>
    chips(
      "Itens mágicos",
      [
        { label: "Suporte de poções", img: I("brewing_stand") },
        { label: "Pérola", img: I("ender_pearl") },
        { label: "Redstone", img: I("redstone") },
        { label: "Poções", img: I("potion") },
      ],
      ["Pode ajudar na rota para o End.", "Combina com base focada em poções."],
    ),
  armorer: () =>
    chips(
      "Equipamento por troca",
      [
        { label: "Alto-forno", img: I("blast_furnace") },
        { label: "Armadura", img: I("iron_chestplate") },
        { label: "Diamante", img: I("diamond_chestplate") },
        { label: "Esmeralda", img: I("emerald") },
      ],
      ["Pode vender armaduras úteis sem depender só de mineração."],
    ),
  toolsmith: () =>
    chips(
      "Ferramentas",
      [
        { label: "Bancada de ferraria", img: I("smithing_table") },
        { label: "Picareta", img: I("iron_pickaxe") },
        { label: "Machado", img: I("iron_axe") },
        { label: "Esmeralda", img: I("emerald") },
      ],
      ["Bom para manter ferramentas boas sem craftar tudo manualmente."],
    ),
  weaponsmith: () =>
    chips(
      "Armas",
      [
        { label: "Rebolo", img: I("grindstone") },
        { label: "Espada", img: I("iron_sword") },
        { label: "Machado", img: I("iron_axe") },
        { label: "Esmeralda", img: I("emerald") },
      ],
      ["Ajuda bastante se você quer armas encantadas cedo."],
    ),
  cartographer: () =>
    chips(
      "Exploração",
      [
        { label: "Mesa de cartografia", img: I("cartography_table") },
        { label: "Mapa", img: I("map") },
        { label: "Papel", img: I("paper") },
        { label: "Bússola", img: I("compass") },
      ],
      ["Bom para mapas e rotas de exploração."],
    ),
  fletcher: () =>
    chips(
      "Troca clássica",
      [
        { label: "Mesa de arquearia", img: I("fletching_table") },
        { label: "Gravetos", img: I("stick") },
        { label: "Flechas", img: I("arrow") },
        { label: "Esmeralda", img: I("emerald") },
      ],
      [
        "Trocar gravetos por esmeraldas costuma ser uma das economias mais fáceis.",
      ],
    ),
  "zombie-farmer": () =>
    chips(
      "Cura e recompensa",
      [
        { label: "Maçã dourada", img: I("golden_apple") },
        { label: "Poção de fraqueza", img: I("potion") },
        { label: "Aldeão curado", img: E("villager") },
        { label: "Trocas melhores", img: I("emerald") },
      ],
      [
        "Cura com fraqueza + maçã dourada.",
        "Vale muito se você pretende montar mercado de aldeões.",
      ],
    ),
  pillager: () =>
    chips(
      "Combate e drops",
      [
        { label: "Besta", img: I("crossbow") },
        { label: "Flechas", img: I("arrow") },
        { label: "Escudo", img: I("shield") },
        { label: "Raid", img: I("totem_of_undying") },
      ],
      [
        "Escudo reduz demais o perigo das bestas.",
        "Capitães podem causar Mau Presságio.",
      ],
    ),
  vindicator: () =>
    chips(
      "Perigo de curta distância",
      [
        { label: "Machado", img: I("iron_axe") },
        { label: "Escudo", img: I("shield") },
        { label: "Totem em raids", img: I("totem_of_undying") },
        { label: "Distância", img: I("bow") },
      ],
      ["Não deixe encostar: o dano é alto.", "Arco e terreno elevado ajudam."],
    ),
  evoker: () =>
    chips(
      "Prioridade máxima",
      [
        { label: "Totem", img: I("totem_of_undying") },
        { label: "Vexes", img: I("iron_sword") },
        { label: "Arco", img: I("bow") },
        { label: "Escudo", img: I("shield") },
      ],
      [
        "Mate rápido em raids e mansões.",
        "Vexes atravessam blocos e podem virar o caos.",
      ],
    ),
  illusioner: () =>
    chips(
      "Curiosidade",
      [
        { label: "Arco", img: I("bow") },
        { label: "Magia", img: I("potion") },
        { label: "Hostil raro", img: I("enchanted_book") },
      ],
      [
        "É mais um mob especial/menos comum dependendo da versão/modo.",
        "Combina com a família dos illagers mágicos.",
      ],
    ),
  cow: () =>
    chips(
      "Drops e utilidade",
      [
        { label: "Carne crua", img: I("beef") },
        { label: "Bife", img: I("cooked_beef") },
        { label: "Couro", img: I("leather") },
        { label: "Leite", img: I("milk_bucket") },
      ],
      [
        "Trigo reproduz vacas.",
        "Fazenda de vaca dá comida forte e couro para livros/estantes.",
      ],
    ),
  pig: () =>
    chips(
      "Drops e criação",
      [
        { label: "Carne de porco", img: I("porkchop") },
        { label: "Porco assado", img: I("cooked_porkchop") },
        { label: "Cenoura", img: I("carrot") },
        { label: "Sela", img: I("saddle") },
      ],
      ["É simples de criar, mas normalmente tem menos utilidade que vaca."],
    ),
  chicken: () =>
    chips(
      "Drops e farm",
      [
        { label: "Frango", img: I("chicken") },
        { label: "Frango assado", img: I("cooked_chicken") },
        { label: "Pena", img: I("feather") },
        { label: "Ovo", img: I("egg") },
      ],
      [
        "Sementes reproduzem galinhas.",
        "Penas ajudam com flechas; ovos ajudam a expandir o galinheiro.",
      ],
    ),
  sheep: () =>
    chips(
      "Lã sem matar",
      [
        { label: "Lã", img: I("white_wool") },
        { label: "Tesoura", img: I("shears") },
        { label: "Cama", img: I("red_bed") },
        { label: "Carneiro", img: I("mutton") },
      ],
      [
        "Use tesoura se quer lã renovável.",
        "Trigo reproduz ovelhas e ajuda a garantir camas cedo.",
      ],
    ),
  rabbit: () =>
    chips(
      "Uso e drops",
      [
        { label: "Carne de coelho", img: I("rabbit") },
        { label: "Cenoura", img: I("carrot") },
        { label: "Couro", img: I("leather") },
        { label: "Pulo rápido", img: I("golden_carrot") },
      ],
      ["É mais temático/decorativo do que essencial para progressão."],
    ),
  camel: () =>
    chips(
      "Transporte",
      [
        { label: "Sela", img: I("saddle") },
        { label: "Cacto", img: I("cactus") },
        { label: "Dois jogadores", img: I("lead") },
        { label: "Deserto", img: I("sand") },
      ],
      [
        "É alto e ajuda contra alguns mobs comuns.",
        "Bom para exploração em regiões abertas.",
      ],
    ),
  fox: () =>
    chips(
      "Comportamento",
      [
        { label: "Bagas doces", img: I("sweet_berries") },
        { label: "Raposa", img: E("wolf") },
        { label: "Itens na boca", img: I("emerald") },
        { label: "Taiga", img: I("spruce_boat") },
      ],
      [
        "Pode carregar itens.",
        "É mais um mob de ambientação/coleção do que de progressão.",
      ],
    ),
  parrots: () =>
    chips(
      "Companhia",
      [
        { label: "Sementes", img: I("wheat_seeds") },
        { label: "Jungle", img: I("bamboo") },
        { label: "Imita mobs", img: E("creeper") },
      ],
      [
        "Pode pousar no ombro do jogador.",
        "Imitar sons de mobs pode ajudar ou assustar.",
      ],
    ),
  squid: () =>
    chips(
      "Drops",
      [
        { label: "Bolsa de tinta", img: I("ink_sac") },
        { label: "Corante preto", img: I("black_dye") },
        { label: "Água", img: I("water_bucket") },
      ],
      ["Serve basicamente para tinta/corante e ambientação aquática."],
    ),
  "glow-squid": () =>
    chips(
      "Drops",
      [
        { label: "Bolsa brilhante", img: I("glow_ink_sac") },
        { label: "Placas brilhantes", img: I("oak_sign") },
        { label: "Molduras brilhantes", img: I("item_frame") },
      ],
      ["O drop é útil para destacar textos e itens em decoração."],
    ),
  axolotl: () =>
    chips(
      "Aquático e útil",
      [
        { label: "Balde", img: I("water_bucket") },
        { label: "Peixe tropical", img: I("tropical_fish") },
        { label: "Combate aquático", img: I("trident") },
      ],
      [
        "Pode ajudar contra mobs aquáticos.",
        "Precisa de água e cuidado para não ficar perdido.",
      ],
    ),
  turtle: () =>
    chips(
      "Recursos",
      [
        { label: "Ovos", img: I("egg") },
        { label: "Capacete/tartaruga", img: I("turtle_helmet") },
        { label: "Erva marinha", img: I("seagrass") },
      ],
      [
        "Filhotes voltam para a praia de nascimento.",
        "É um mob mais lento e de criação cuidadosa.",
      ],
    ),
  fish: () =>
    chips(
      "Peixes e uso",
      [
        { label: "Bacalhau", img: I("cod") },
        { label: "Salmão", img: I("salmon") },
        { label: "Peixe tropical", img: I("tropical_fish") },
        { label: "Baiacu", img: I("pufferfish") },
      ],
      [
        "Cod e salmão servem para comida e gatos.",
        "Peixe tropical é ótimo para aquários; baiacu entra em poções.",
      ],
    ),
  bee: () =>
    chips(
      "Mel e farms",
      [
        { label: "Mel", img: I("honey_bottle") },
        { label: "Favo", img: I("honeycomb") },
        { label: "Flores", img: I("dandelion") },
        { label: "Fogueira", img: I("campfire") },
      ],
      [
        "Coloque fogueira sob colmeia para coletar com segurança.",
        "Abelhas deixam jardins e farms mais vivos.",
      ],
    ),
  panda: () =>
    chips(
      "Ambiente",
      [
        { label: "Bambu", img: I("bamboo") },
        { label: "Jungle", img: I("bamboo") },
        { label: "Mob pacífico", img: I("apple") },
      ],
      ["É mais decorativo/ambiental, mas combina muito com áreas de bambu."],
    ),
  "polar-bear": () =>
    chips(
      "Cuidado",
      [
        { label: "Biomas frios", img: I("snowball") },
        { label: "Neutro perigoso", img: I("iron_sword") },
        { label: "Filhotes", img: I("white_wool") },
      ],
      [
        "Pode ficar agressivo perto de filhotes.",
        "Não é um mob para farm comum.",
      ],
    ),
  creeper: () =>
    chips(
      "Risco e drops",
      [
        { label: "Pólvora", img: I("gunpowder") },
        { label: "Escudo", img: I("shield") },
        { label: "Gatos afastam", img: I("cod") },
        { label: "Discos", img: I("music_disc_cat") },
      ],
      [
        "Explode silenciosamente e destrói terreno.",
        "Se um esqueleto matar o creeper, pode dropar disco de música.",
      ],
    ),
  zombie: () =>
    chips(
      "Drops e risco",
      [
        { label: "Carne podre", img: I("rotten_flesh") },
        { label: "Ferro raro", img: I("iron_ingot") },
        { label: "Aldeões em perigo", img: E("villager") },
        { label: "Sol queima", img: I("torch") },
      ],
      [
        "O maior risco é transformar aldeões e aparecer em grupos.",
        "Às vezes nasce com armadura ou ferramenta.",
      ],
    ),
  skeleton: () =>
    chips(
      "Drops e como lidar",
      [
        { label: "Osso", img: I("bone") },
        { label: "Flecha", img: I("arrow") },
        { label: "Arco", img: I("bow") },
        { label: "Escudo", img: I("shield") },
      ],
      [
        "Perigoso em terreno aberto por causa do empurrão das flechas.",
        "Pode dropar arco normal/encantado se nascer equipado.",
      ],
    ),
  spider: () =>
    chips(
      "Drops e comportamento",
      [
        { label: "Linha", img: I("string") },
        { label: "Olho de aranha", img: I("spider_eye") },
        { label: "Sobe paredes", img: E("spider") },
        { label: "Arco ajuda", img: I("bow") },
      ],
      [
        "Durante o dia pode ficar neutra em certas condições.",
        "O maior problema é a mobilidade e o salto.",
      ],
    ),
  guardian: () =>
    chips(
      "Monumento oceânico",
      [
        { label: "Prismarine shard", img: I("prismarine_shard") },
        { label: "Cristais", img: I("prismarine_crystals") },
        { label: "Leite/poções", img: I("milk_bucket") },
        { label: "Tridente ajuda", img: I("trident") },
      ],
      [
        "É perigoso em água aberta e perto de monumentos.",
        "Poções de respiração/visão noturna ajudam muito.",
      ],
    ),
  drowned: () =>
    chips(
      "Drops e perigo",
      [
        { label: "Carne podre", img: I("rotten_flesh") },
        { label: "Tridente raro", img: I("trident") },
        { label: "Cobre", img: I("copper_ingot") },
        { label: "Água", img: I("water_bucket") },
      ],
      [
        "Drowned com tridente é muito perigoso.",
        "Fique atento em rios, oceanos e ruínas submersas.",
      ],
    ),
  witch: () =>
    chips(
      "Poções e drops",
      [
        { label: "Redstone", img: I("redstone") },
        { label: "Glowstone", img: I("glowstone_dust") },
        { label: "Açúcar", img: I("sugar") },
        { label: "Poções", img: I("potion") },
      ],
      [
        "Usa poções ofensivas e defensivas.",
        "Atacar de longe costuma ser mais seguro.",
      ],
    ),
  phantom: () =>
    chips(
      "Sono e drop",
      [
        { label: "Membrana", img: I("phantom_membrane") },
        { label: "Cama evita", img: I("red_bed") },
        { label: "Élitro", img: I("elytra") },
        { label: "Arco", img: I("bow") },
      ],
      [
        "Aparece quando você passa muitos dias sem dormir.",
        "Membrana ajuda a reparar élitro sem Remendo.",
      ],
    ),
  "iron-golem": () =>
    chips(
      "Defesa e cuidado",
      [
        { label: "Defende vila", img: E("iron_golem") },
        { label: "Ferro", img: I("iron_ingot") },
        { label: "Papoula", img: I("poppy") },
        { label: "Não ataque sem motivo", img: I("shield") },
      ],
      [
        "Protege aldeões e pode acabar com mobs comuns.",
        "Atacar um golem sem preparo costuma dar ruim.",
      ],
    ),
  "snow-golem": () =>
    chips(
      "Utilidade",
      [
        { label: "Bolas de neve", img: I("snowball") },
        { label: "Abóbora", img: I("carved_pumpkin") },
        { label: "Distração", img: I("bow") },
      ],
      ["Serve mais para distração, brincadeira e projetos específicos."],
    ),
  wolf: () =>
    chips(
      "Domesticação",
      [
        { label: "Ossos", img: I("bone") },
        { label: "Carne cura", img: I("cooked_beef") },
        { label: "Senta na base", img: E("wolf") },
        { label: "Evite lava", img: I("lava_bucket") },
      ],
      [
        "Domesticado com ossos.",
        "Ajuda em combate, mas morre fácil para queda, lava e explosões.",
      ],
    ),
  horse: () =>
    chips(
      "Montaria",
      [
        { label: "Sela", img: I("saddle") },
        { label: "Armadura de cavalo", img: I("iron_horse_armor") },
        { label: "Trigo", img: I("wheat") },
        { label: "Laço", img: I("lead") },
      ],
      [
        "Bom para viagens terrestres longas.",
        "Velocidade e salto variam entre cavalos.",
      ],
    ),
  donkey: () =>
    chips(
      "Carga",
      [
        { label: "Baú", img: I("chest") },
        { label: "Sela", img: I("saddle") },
        { label: "Laço", img: I("lead") },
        { label: "Transporte", img: I("map") },
      ],
      ["Burro com baú é útil para carregar itens antes de shulker boxes."],
    ),
  blaze: () =>
    chips(
      "Progressão obrigatória",
      [
        { label: "Blaze rod", img: I("blaze_rod") },
        { label: "Blaze powder", img: I("blaze_powder") },
        { label: "Poções", img: I("brewing_stand") },
        { label: "Olho do Ender", img: I("ender_eye") },
      ],
      [
        "Blazes são necessários para ir ao End e fazer poções.",
        "Escudo, arco e blocos ajudam muito em fortalezas.",
      ],
    ),
  ghast: () =>
    chips(
      "Perigo aéreo",
      [
        { label: "Lágrima de ghast", img: I("ghast_tear") },
        { label: "Pólvora", img: I("gunpowder") },
        { label: "Arco", img: I("bow") },
        { label: "Bola rebatida", img: I("shield") },
      ],
      [
        "Dá para rebater a bola de fogo com timing.",
        "Pontes no Nether precisam de proteção lateral.",
      ],
    ),
  piglin: () =>
    chips(
      "Ouro e troca",
      [
        { label: "Use ouro", img: I("golden_helmet") },
        { label: "Troca com ouro", img: I("gold_ingot") },
        { label: "Pérola possível", img: I("ender_pearl") },
        { label: "Bastion", img: I("chest") },
      ],
      [
        "Com pelo menos uma peça de ouro, eles ficam menos problemáticos.",
        "Abrir baús perto deles pode causar agressão.",
      ],
    ),
  "wither-skeleton": () =>
    chips(
      "Drop importante",
      [
        { label: "Crânio raro", img: I("wither_skeleton_skull") },
        { label: "Carvão", img: I("coal") },
        { label: "Osso", img: I("bone") },
        { label: "Espada/escudo", img: I("shield") },
      ],
      [
        "Aplica efeito Wither.",
        "Crânios são necessários para invocar o Wither.",
      ],
    ),
  strider: () =>
    chips(
      "Transporte na lava",
      [
        { label: "Sela", img: I("saddle") },
        { label: "Fungo distorcido", img: I("warped_fungus_on_a_stick") },
        { label: "Lava", img: I("lava_bucket") },
        { label: "Nether", img: I("gold_ingot") },
      ],
      ["É um jeito seguro e estiloso de atravessar mares de lava."],
    ),
  "magma-cube": () =>
    chips(
      "Drops",
      [
        { label: "Magma cream", img: I("magma_cream") },
        { label: "Nether", img: I("netherrack") },
        { label: "Blocos ajudam", img: I("cobblestone") },
      ],
      [
        "Divide-se em cubos menores.",
        "Cuidado para não cair em lava durante a luta.",
      ],
    ),
  enderman: () =>
    chips(
      "Pérolas e comportamento",
      [
        { label: "Pérola", img: I("ender_pearl") },
        { label: "Água afasta", img: I("water_bucket") },
        { label: "Não olhe", img: E("enderman") },
        { label: "End", img: I("ender_eye") },
      ],
      [
        "Fica agressivo se você olhar diretamente.",
        "Água e teto baixo ajudam a controlar a luta.",
      ],
    ),
  shulker: () =>
    chips(
      "Drop de fim de jogo",
      [
        { label: "Concha", img: I("shulker_shell") },
        { label: "Caixa de shulker", img: I("chest") },
        { label: "Levitação", img: I("elytra") },
        { label: "End City", img: I("ender_pearl") },
      ],
      [
        "O projétil causa levitação.",
        "Conchas viram caixas de shulker, essenciais para armazenamento avançado.",
      ],
    ),
  endermite: () =>
    chips(
      "Uso específico",
      [
        { label: "Pérola do Ender", img: I("ender_pearl") },
        { label: "Farm de enderman", img: E("enderman") },
        { label: "Pequeno e hostil", img: I("iron_sword") },
      ],
      [
        "Pode aparecer ao usar pérolas.",
        "É usado em algumas farms por atrair endermen.",
      ],
    ),
  wither: () =>
    chips(
      "Boss destrutivo",
      [
        { label: "Crânios", img: I("wither_skeleton_skull") },
        { label: "Areia das almas", img: I("soul_sand") },
        { label: "Estrela do Nether", img: I("nether_star") },
        { label: "Beacon", img: I("beacon") },
      ],
      [
        "A luta destrói blocos e exige arena preparada.",
        "A estrela do Nether permite fazer sinalizador/beacon.",
      ],
    ),
};
