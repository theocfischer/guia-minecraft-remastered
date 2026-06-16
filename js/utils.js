// Funções utilitárias e mapeamento de assets do Guia Minecraft Remastered.
const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
const BASE = document.body.dataset.base || ".";
const A = BASE + "/assets/";

const esc = (s = "") =>
  String(s)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const BLOCK_ITEM_MAP = {
  crafting_table_front: "crafting_table",
  furnace_front: "furnace",
  furnace: "furnace",
  blast_furnace_front: "blast_furnace",
  smoker_front: "smoker",
  enchanting_table_top: "enchanting_table",
  chest: "chest",
  torch: "torch",
  cobblestone: "cobblestone",
  glass: "glass",
  oak_log: "oak_log",
  oak_planks: "oak_planks",
  obsidian: "obsidian",
  stone: "stone",
  white_wool: "white_wool",
};
const ENTITY_ICON_MAP = {
  villager: "assets/selected/villagers/biomas/Plains_Villager_Base.png",
  zombie: "assets/selected/mobs/hostis/Zombie_JE3_BE2.png",
  zombie_villager: "assets/selected/villagers/zumbis/Zombie_Farmer.png",
  creeper: "assets/selected/mobs/hostis/Creeper.png",
  skeleton: "assets/selected/mobs/hostis/Skeleton_JE6_BE4.png",
  wither_skeleton: "assets/selected/mobs/nether/Wither_Skeleton.png",
  enderman: "assets/selected/mobs/end/Enderman.png",
  blaze: "assets/selected/mobs/nether/Blaze.png",
  ghast: "assets/selected/mobs/nether/Ghast_JE2_BE2.png",
  spider: "assets/selected/mobs/hostis/Aranha.png",
  cave_spider: "assets/selected/mobs/hostis/Cave_Spider_JE2_BE2.png",
  iron_golem: "assets/selected/mobs/utilitarios/Iron_Golem_JE2_BE2.png",
  pillager: "assets/selected/mobs/illagers/Pillager_JE2.png",
  vindicator: "assets/selected/mobs/illagers/Vindicator_JE3.png",
  evoker: "assets/selected/mobs/illagers/Evoker_JE2.png",
  ravager: "",
  piglin: "assets/selected/mobs/nether/Piglin.png",
  wolf: "assets/selected/mobs/utilitarios/Lobo.png",
};
const WIKI_LOCAL = {
  "Anvil_JE3_BE2.png": "assets/selected/items/encantamentos/anvil.png",
  "Apple_JE3_BE3.png": "assets/selected/items/alimentos/apple.png",
  "Baked_Potato_JE4_BE3.png":
    "assets/selected/items/alimentos/baked_potato.png",
  "Bamboo_JE2_BE2.png": "",
  "Barrel_JE2_BE2.png": "assets/selected/blocks/armazenamento/barrel.png",
  "Blast_Furnace_JE3_BE2.png":
    "assets/selected/blocks/armazenamento/blast_furnace.png",
  "Blaze_Powder_JE2_BE2.png": "assets/selected/items/drops/blaze_powder.png",
  "Blue_Bed_JE4_BE3.png": "",
  "Book_JE2_BE2.png": "",
  "Bow_JE2_BE1.png": "assets/selected/items/armas/bow.png",
  "Bread_JE3_BE3.png": "assets/selected/items/alimentos/bread.png",
  "Bucket_JE2_BE2.png": "assets/selected/items/ferramentas/bucket.png",
  "Carrot_JE3_BE2.png": "assets/selected/items/alimentos/carrot.png",
  "Chest_JE4_BE2.png": "assets/selected/blocks/armazenamento/chest.png",
  "Coal_JE4_BE3.png": "assets/selected/items/materiais_basicos/coal.png",
  "Cobblestone_JE5_BE3.png": "assets/selected/blocks/pedra/cobblestone.png",
  "Compass_JE3_BE3.gif": "assets/selected/items/ferramentas/compass.png",
  "Cooked_Chicken_JE3_BE3.png":
    "assets/selected/items/alimentos/cooked_chicken.png",
  "Crafting_Table_JE4_BE3.png":
    "assets/selected/blocks/armazenamento/crafting_table.png",
  "Crossbow_JE2_BE2.png": "assets/selected/items/armas/crossbow.png",
  "Diamond_JE3_BE3.png": "assets/selected/items/recursos_raros/diamond.png",
  "Diamond_Pickaxe_JE3_BE3.png":
    "assets/selected/items/ferramentas/Diamond_Pickaxe_JE3_BE3.png",
  "Egg_JE2_BE2.png": "",
  "Elytra_JE2_BE2.png":
    "assets/selected/items/armor/especiais/Steve_in_elytra.png",
  "Emerald_JE3_BE3.png": "assets/selected/items/recursos_raros/emerald.png",
  "Empty_Map_JE2_BE2.png": "",
  "Enchanted_Book_JE2_BE2.gif":
    "assets/selected/items/encantamentos/enchanted_book.png",
  "Enchanting_Table_JE4_BE2.gif":
    "assets/selected/items/encantamentos/enchanting_table.png",
  "Ender_Chest_JE2_BE2.png":
    "assets/selected/blocks/armazenamento/ender_chest.png",
  "Ender_Pearl_JE3_BE2.png":
    "assets/selected/items/recursos_raros/ender_pearl.png",
  "Eye_of_Ender_JE2_BE2.png":
    "assets/selected/items/recursos_raros/eye_of_ender.png",
  "Feather_JE3_BE2.png": "assets/selected/items/materiais_basicos/feather.png",
  "Filled_Map_JE2_BE2.png": "",
  "Firework_Rocket_JE2_BE2.png": "",
  "Flint_JE3_BE3.png": "assets/selected/items/materiais_basicos/flint.png",
  "Furnace_JE4_BE2.png": "assets/selected/blocks/armazenamento/furnace.png",
  "Glass_JE4_BE3.png": "assets/selected/blocks/decoracao/glass.png",
  "Gold_Ingot_JE4_BE2.png":
    "assets/selected/items/materiais_basicos/gold_ingot.png",
  "Golden_Apple_JE2_BE2.png":
    "assets/selected/items/alimentos/golden_apple.png",
  "Golden_Carrot_JE4_BE3.png": "",
  "Grass_Block_JE7_BE6.png": "assets/selected/blocks/natureza/grass_block.png",
  "Gunpowder_JE2_BE2.png":
    "assets/selected/items/materiais_basicos/gunpowder.png",
  "Iron_Ingot_JE3_BE2.png":
    "assets/selected/items/materiais_basicos/iron_ingot.png",
  "Iron_Pickaxe_JE3_BE2.png":
    "assets/selected/items/ferramentas/Iron_Pickaxe_JE3_BE2.png",
  "Lantern_JE3_BE2.png": "assets/selected/blocks/iluminacao/lantern.png",
  "Lapis_Lazuli_JE2_BE2.png":
    "assets/selected/items/recursos_raros/lapis_lazuli.png",
  "Lava_Bucket_JE2_BE2.png":
    "assets/selected/items/ferramentas/lava_bucket.png",
  "Lead_JE2_BE2.png": "assets/selected/items/ferramentas/Lead_JE2_BE2.png",
  "Leather_JE2_BE2.png": "assets/selected/items/materiais_basicos/leather.png",
  "Music_Disc_Cat_JE1_BE1.png": "",
  "Netherite_Ingot_JE1_BE2.png":
    "assets/selected/items/recursos_raros/netherite_ingot.png",
  "Netherite_Pickaxe_JE3_BE2.png":
    "assets/selected/items/ferramentas/Netherite_Pickaxe_JE3.png",
  "Oak_Boat_JE2_BE2.png": "",
  "Oak_Boat_with_Chest_JE1_BE1.png": "",
  "Oak_Door_JE5_BE2.png": "",
  "Oak_Log_Axis_Y_JE5_BE3.png": "assets/selected/blocks/madeira/oak_log.png",
  "Oak_Planks_JE6_BE3.png": "assets/selected/blocks/madeira/oak_planks.png",
  "Oak_Stairs_JE5_BE2.png": "",
  "Obsidian_JE3_BE2.png": "assets/selected/blocks/end/obsidian.png",
  "Paper_JE3_BE3.png": "assets/selected/items/materiais_basicos/paper.png",
  "Red_Bed_JE4_BE3.png": "",
  "Redstone_Dust_JE2_BE2.png": "assets/selected/items/redstone/redstone.png",
  "Scaffolding_JE2_BE2.png": "",
  "Shield_JE2_BE1.png": "assets/selected/items/armas/shield.png",
  "Shulker_Shell_JE2_BE2.png": "assets/selected/items/drops/shulker_shell.png",
  "Slimeball_JE2_BE2.png": "assets/selected/items/drops/slimeball.png",
  "Smoker_JE2_BE2.png": "assets/selected/blocks/armazenamento/smoker.png",
  "Steak_JE4_BE3.png": "assets/selected/items/alimentos/cooked_beef.png",
  "Stick_JE1_BE1.png": "assets/selected/items/materiais_basicos/stick.png",
  "Stone_JE6_BE3.png": "assets/selected/blocks/pedra/stone.png",
  "Stone_Pickaxe_JE3_BE2.png":
    "assets/selected/items/ferramentas/Stone_Pickaxe_JE2_BE2.png",
  "String_JE2_BE2.png": "assets/selected/items/materiais_basicos/string.png",
  "Sugar_JE2_BE2.png": "",
  "Torch_JE4_BE2.png": "assets/selected/blocks/iluminacao/torch.png",
  "Totem_of_Undying_JE2_BE2.png":
    "assets/selected/items/utilitarios/Totem_of_Undying_JE2_BE2.png",
  "Water_Bucket_JE2_BE2.png":
    "assets/selected/items/ferramentas/water_bucket.png",
  "Wheat_JE2_BE2.png": "",
  "White_Wool_JE3_BE3.png": "",
  "Wooden_Pickaxe_JE3_BE2.png":
    "assets/selected/items/ferramentas/Wooden_Pickaxe_JE3_BE3.png",
  "Villager_JE1_BE1.png":
    "assets/selected/villagers/biomas/Plains_Villager_Base.png",
  "Plains_Villager.png":
    "assets/selected/villagers/biomas/Plains_Villager_Base.png",
  "Desert_Villager.png":
    "assets/selected/villagers/biomas/Desert_Villager_Base.png",
  "Savanna_Villager.png":
    "assets/selected/villagers/biomas/Savanna_Villager_Base.png",
  "Snowy_Villager.png":
    "assets/selected/villagers/biomas/Snowy_Villager_Base.png",
  "Taiga_Villager.png":
    "assets/selected/villagers/biomas/Taiga_Villager_Base.png",
  "Pillager_JE2_BE2.png": "assets/selected/mobs/illagers/Pillager_JE2.png",
  "Vindicator_JE2_BE2.png": "assets/selected/mobs/illagers/Vindicator_JE3.png",
  "Evoker_JE2_BE2.png": "assets/selected/mobs/illagers/Evoker_JE2.png",
  "Ravager_JE2_BE2.png": "",
  "Iron_Golem_JE2_BE2.png":
    "assets/selected/mobs/utilitarios/Iron_Golem_JE2_BE2.png",
  "Creeper_JE2_BE2.png": "assets/selected/mobs/hostis/Creeper.png",
  "Charged_Creeper_JE2_BE2.png":
    "assets/selected/mobs/hostis/Charged_Creeper_JE1_BE1.png",
  "Zombie_JE3_BE2.png": "assets/selected/mobs/hostis/Zombie_JE3_BE2.png",
  "Zombie_Villager_JE2_BE2.png":
    "assets/selected/villagers/zumbis/Zombie_Farmer.png",
  "Skeleton_JE6_BE4.png": "assets/selected/mobs/hostis/Skeleton_JE6_BE4.png",
  "Wither_Skeleton_JE4_BE3.png":
    "assets/selected/mobs/nether/Wither_Skeleton.png",
  "Enderman_JE3_BE2.png": "assets/selected/mobs/end/Enderman.png",
  "Blaze_JE2_BE2.png": "assets/selected/mobs/nether/Blaze.png",
  "Ghast_JE2_BE2.png": "assets/selected/mobs/nether/Ghast_JE2_BE2.png",
  "Spider_JE4_BE3.png": "assets/selected/mobs/hostis/Aranha.png",
  "Cave_Spider_JE3_BE2.png":
    "assets/selected/mobs/hostis/Cave_Spider_JE2_BE2.png",
  "Bastion_Remnant.png": "assets/backgrounds/bastion.webp",
  "Crimson_Forest.png": "assets/backgrounds/nether.jpg",
  "Desert_Pyramid.png": "assets/backgrounds/templo.avif",
  "Desert_Village.png": "assets/backgrounds/deserto.jpeg",
  "End_City.png": "assets/backgrounds/endcity.webp",
  "End_Ship.png": "assets/backgrounds/endcity.webp",
  "Jungle_Pyramid.png": "assets/backgrounds/jungle.webp",
  "Nether_Fortress.png": "assets/backgrounds/netherforte.avif",
  "Ocean_Monument.png": "assets/backgrounds/oceantemple.webp",
  "Plains_Village.png": "assets/backgrounds/vila1.jpg",
  "Savanna_Village.png": "assets/backgrounds/savana.jpeg",
  "Snowy_Village.png": "assets/backgrounds/ice.jpg.webp",
  "Soul_Sand_Valley.png": "assets/backgrounds/nether.jpg",
  "Taiga_Village.png": "assets/backgrounds/taiga.jpg",
  "Woodland_Mansion.png": "assets/backgrounds/mansao.avif",
};

const asset = (p) => {
  if (!p) return "";
  const value = String(p);
  if (/^https?:\/\//i.test(value)) return "";
  if (
    value.startsWith("./assets/") ||
    value.startsWith("../assets/") ||
    value.startsWith("/assets/")
  )
    return value;
  if (value.startsWith("assets/")) return BASE + "/" + value;
  return A + value;
};
function absoluteUrl(u) {
  try {
    return new URL(u, document.baseURI).href;
  } catch {
    return u;
  }
}
function cssUrl(u) {
  if (!u) return "none";
  return `url(${absoluteUrl(u).replace(/[\"'()]/g, encodeURIComponent)})`;
}
const ITEM_PATH_MAP = {
  chain: "",
  beacon: "",
  brewing_stand: "assets/selected/items/pocoes/brewing_stand.png",
  clock_00: "assets/selected/items/ferramentas/clock.png",
  cooked_porkchop: "assets/selected/items/alimentos/cooked_porkchop.png",
  copper_ingot: "assets/selected/items/materiais_basicos/copper_ingot.png",
  ghast_tear: "assets/selected/items/drops/ghast_tear.png",
  glowstone_dust: "",
  golden_helmet: "assets/selected/items/armor/ouro/Golden_Helmet_JE2_BE2.png",
  grindstone: "assets/selected/items/encantamentos/grindstone.png",
  magma_cream: "assets/selected/items/drops/magma_cream.png",
  milk_bucket: "",
  nether_star: "assets/selected/items/recursos_raros/nether_star.png",
  netherrack: "assets/selected/blocks/nether/netherrack.png",
  note_block: "",
  phantom_membrane: "assets/selected/items/drops/phantom_membrane.png",
  repeater: "assets/selected/items/redstone/repeater.png",
  rotten_flesh: "assets/selected/items/drops/rotten_flesh.png",
  saddle: "assets/selected/items/utilitarios/Saddle_JE2_BE2.png",
  sand: "assets/selected/blocks/natureza/sand.png",
  soul_sand: "assets/selected/blocks/nether/soul_sand.png",
  soul_torch: "assets/selected/blocks/iluminacao/soul_torch.png",
  spider_eye: "assets/selected/items/drops/spider_eye.png",
  spruce_boat: "",
  cherry_boat: "",
  trident: "assets/selected/items/armas/trident.png",
  warped_fungus_on_a_stick: "",
  wither_skeleton_skull: "",
  blaze_rod: "assets/selected/items/drops/blaze_rod.png",
  bone: "assets/selected/items/materiais_basicos/bone.png",
  campfire: "assets/selected/blocks/decoracao/campfire.png",
  hopper: "assets/selected/blocks/redstone/hopper.png",
  nether_brick: "assets/selected/blocks/nether/nether_bricks.png",
  nether_wart: "assets/selected/items/pocoes/nether_wart.png",
  soul_lantern: "assets/selected/blocks/iluminacao/soul_lantern.png",
  beef: "",
  black_dye: "",
  chicken: "",
  chorus_fruit: "",
  crimson_sign: "",
  ink_sac: "",
  item_frame: "",
  mutton: "",
  oak_sign: "",
  porkchop: "",
  shears: "assets/selected/items/ferramentas/Shears_JE2_BE2.png",
  soul_campfire: "",
  arrow: "assets/selected/items/armas/arrow.png",
  experience_bottle: "assets/selected/items/pocoes/experience_bottle.png",
  dragon_breath: "",
  bamboo: "",
  blue_bed: "",
  book: "",
  egg: "",
  map: "",
  filled_map: "",
  firework_rocket: "",
  golden_carrot: "",
  music_disc_cat: "",
  oak_boat: "",
  oak_chest_boat: "",
  oak_door: "",
  oak_stairs: "",
  red_bed: "",
  scaffolding: "",
  sugar: "",
  wheat: "",
  white_wool: "",
  tropical_fish: "",
  pufferfish: "",
  smithing_table: "",
  anvil: "assets/selected/items/encantamentos/anvil.png",
  apple: "assets/selected/items/alimentos/apple.png",
  baked_potato: "assets/selected/items/alimentos/baked_potato.png",
  blaze_powder: "assets/selected/items/drops/blaze_powder.png",
  bow: "assets/selected/items/armas/bow.png",
  bread: "assets/selected/items/alimentos/bread.png",
  bucket: "assets/selected/items/ferramentas/bucket.png",
  carrot: "assets/selected/items/alimentos/carrot.png",
  coal: "assets/selected/items/materiais_basicos/coal.png",
  compass: "assets/selected/items/ferramentas/compass.png",
  cooked_beef: "assets/selected/items/alimentos/cooked_beef.png",
  cooked_chicken: "assets/selected/items/alimentos/cooked_chicken.png",
  crossbow: "assets/selected/items/armas/crossbow.png",
  diamond: "assets/selected/items/recursos_raros/diamond.png",
  emerald: "assets/selected/items/recursos_raros/emerald.png",
  enchanted_book: "assets/selected/items/encantamentos/enchanted_book.png",
  enchanting_table: "assets/selected/items/encantamentos/enchanting_table.png",
  ender_eye: "assets/selected/items/recursos_raros/eye_of_ender.png",
  ender_pearl: "assets/selected/items/recursos_raros/ender_pearl.png",
  feather: "assets/selected/items/materiais_basicos/feather.png",
  flint: "assets/selected/items/materiais_basicos/flint.png",
  gold_ingot: "assets/selected/items/materiais_basicos/gold_ingot.png",
  golden_apple: "assets/selected/items/alimentos/golden_apple.png",
  gunpowder: "assets/selected/items/materiais_basicos/gunpowder.png",
  iron_ingot: "assets/selected/items/materiais_basicos/iron_ingot.png",
  lapis_lazuli: "assets/selected/items/recursos_raros/lapis_lazuli.png",
  lava_bucket: "assets/selected/items/ferramentas/lava_bucket.png",
  leather: "assets/selected/items/materiais_basicos/leather.png",
  netherite_ingot: "assets/selected/items/recursos_raros/netherite_ingot.png",
  paper: "assets/selected/items/materiais_basicos/paper.png",
  redstone: "assets/selected/items/redstone/redstone.png",
  shield: "assets/selected/items/armas/shield.png",
  shulker_shell: "assets/selected/items/drops/shulker_shell.png",
  slime_ball: "assets/selected/items/drops/slimeball.png",
  slimeball: "assets/selected/items/drops/slimeball.png",
  stick: "assets/selected/items/materiais_basicos/stick.png",
  string: "assets/selected/items/materiais_basicos/string.png",
  totem_of_undying:
    "assets/selected/items/utilitarios/Totem_of_Undying_JE2_BE2.png",
  water_bucket: "assets/selected/items/ferramentas/water_bucket.png",
  barrel: "assets/selected/blocks/armazenamento/barrel.png",
  blast_furnace: "assets/selected/blocks/armazenamento/blast_furnace.png",
  chest: "assets/selected/blocks/armazenamento/chest.png",
  cobblestone: "assets/selected/blocks/pedra/cobblestone.png",
  crafting_table: "assets/selected/blocks/armazenamento/crafting_table.png",
  ender_chest: "assets/selected/blocks/armazenamento/ender_chest.png",
  furnace: "assets/selected/blocks/armazenamento/furnace.png",
  glass: "assets/selected/blocks/decoracao/glass.png",
  grass_block: "assets/selected/blocks/natureza/grass_block.png",
  lantern: "assets/selected/blocks/iluminacao/lantern.png",
  oak_log: "assets/selected/blocks/madeira/oak_log.png",
  oak_planks: "assets/selected/blocks/madeira/oak_planks.png",
  obsidian: "assets/selected/blocks/end/obsidian.png",
  smoker: "assets/selected/blocks/armazenamento/smoker.png",
  stone: "assets/selected/blocks/pedra/stone.png",
  torch: "assets/selected/blocks/iluminacao/torch.png",
  diamond_pickaxe:
    "assets/selected/items/ferramentas/Diamond_Pickaxe_JE3_BE3.png",
  iron_pickaxe: "assets/selected/items/ferramentas/Iron_Pickaxe_JE3_BE2.png",
  stone_pickaxe: "assets/selected/items/ferramentas/Stone_Pickaxe_JE2_BE2.png",
  wooden_pickaxe:
    "assets/selected/items/ferramentas/Wooden_Pickaxe_JE3_BE3.png",
  netherite_pickaxe:
    "assets/selected/items/ferramentas/Netherite_Pickaxe_JE3.png",
  lead: "assets/selected/items/ferramentas/Lead_JE2_BE2.png",
  iron_chestplate:
    "assets/selected/items/armor/ferro/Iron_Chestplate_JE2_BE2.png",
  diamond_chestplate:
    "assets/selected/items/armor/diamante/Diamond_Chestplate_JE3_BE2.png",
  netherite_chestplate:
    "assets/selected/items/armor/netherite/Netherite_Chestplate_JE2_BE1.png",
  leather_chestplate:
    "assets/selected/items/armor/couro/Leather_Armor_JE5_BE3.png",
  elytra: "assets/selected/items/armor/especiais/Steve_in_elytra.png",
  potion: "assets/selected/items/pocoes/potion.png",
  cod: "assets/selected/items/alimentos/cooked_cod.png",
  salmon: "assets/selected/items/alimentos/cooked_salmon.png",
  iron_axe: "assets/selected/items/ferramentas/iron_axe.png",
  diamond_axe: "assets/selected/items/ferramentas/diamond_axe.png",
  netherite_axe: "assets/selected/items/ferramentas/netherite_axe.png",
  golden_axe: "assets/selected/items/ferramentas/golden_axe.png",
  stone_axe: "assets/selected/items/ferramentas/stone_axe.png",
  wooden_axe: "assets/selected/items/ferramentas/wooden_axe.png",
  oak_axe: "assets/selected/items/ferramentas/wooden_axe.png",
  iron_sword: "assets/selected/items/armas/iron_sword.png",
  diamond_sword: "assets/selected/items/armas/diamond_sword.png",
  netherite_sword: "assets/selected/items/armas/netherite_sword.png",
  golden_sword: "assets/selected/items/armas/golden_sword.png",
  stone_sword: "assets/selected/items/armas/stone_sword.png",
  wooden_sword: "assets/selected/items/armas/wooden_sword.png",
  wooden_shovel: "assets/selected/items/ferramentas/Wooden_Shovel_JE2_BE2.png",
  stone_shovel: "assets/selected/items/ferramentas/Stone_Shovel_JE2_BE2.png",
  iron_shovel: "assets/selected/items/ferramentas/Iron_Shovel_JE3_BE2.png",
  golden_shovel: "assets/selected/items/ferramentas/Golden_Shovel_JE3_BE2.png",
  diamond_shovel:
    "assets/selected/items/ferramentas/Diamond_Shovel_JE3_BE3.png",
  netherite_shovel:
    "assets/selected/items/ferramentas/Netherite_Shovel_JE2_BE1.png",
};
const item = (name) => {
  const key = String(name).replace(/\.png$/i, "");
  const p = ITEM_PATH_MAP[key];
  return p ? asset(p) : "";
};
const block = (name) => {
  const bname = BLOCK_ITEM_MAP[name] || name;
  const p = ITEM_PATH_MAP[bname];
  return p ? asset(p) : "";
};
const entity = (name) => {
  if (!Object.prototype.hasOwnProperty.call(ENTITY_ICON_MAP, name)) return "";
  const v = ENTITY_ICON_MAP[name];
  if (!v) return "";
  if (v.startsWith("../selected/")) return asset(v.slice(3));
  return v.startsWith("assets/") ? asset(v) : "";
};
const wiki = (file) => asset(WIKI_LOCAL[file] || "");
const imgs = (arr) =>
  Array.isArray(arr)
    ? arr.map(asset).filter(Boolean)
    : [asset(arr)].filter(Boolean);
const preferredImgs = (srcs) => [...new Set(imgs(srcs).filter(Boolean))];
function imgTag(srcs, cls = "", alt = "") {
  const list = preferredImgs(srcs);
  if (!list.length) return "";
  return `<img class="${esc(cls)}" src="${esc(list[0])}" loading="lazy" decoding="async" alt="${esc(alt)}">`;
}
function imageUrl(src) {
  return preferredImgs(src)[0] || "";
}

function detailChipHTML(label, srcs = []) {
  return `<span class="detail-chip">${imgTag(srcs, "", label)}<span>${esc(label)}</span></span>`;
}
function detailPanelHTML(title, items = [], notes = []) {
  return `<div class="detail-panel"><strong>${esc(title)}</strong><div class="detail-chip-grid">${items.map((itemEntry) => detailChipHTML(itemEntry.label, itemEntry.img)).join("")}</div>${notes.length ? `<ul class="detail-list">${notes.map((note) => `<li>${esc(note)}</li>`).join("")}</ul>` : ""}</div>`;
}

const unique = (list) => [...new Set((list || []).filter(Boolean))];
const chips = (title, items, notes = []) =>
  detailPanelHTML(title, items, notes);
const I = (name) => [item(name)];
const E = (name) => [entity(name)];
const withFacts = (base = [], extra = []) =>
  unique([...(base || []), ...(extra || [])]);
const extraJoin = (...html) => html.filter(Boolean).join("");

