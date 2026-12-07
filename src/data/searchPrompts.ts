export type CategoryId = 'cricket' | 'football' | 'bollywood';

export interface SearchCompletion {
  rank: number; // 1 to 5
  text: string; // strictly ONE word only, letters only
  points: number; // 300, 275, 250, 225, 200
  aliases?: string[];
}

export interface SearchPrompt {
  id: string;
  category: CategoryId;
  prefix: string;
  completions: SearchCompletion[];
}

export interface CategoryMeta {
  id: CategoryId;
  name: string;
  subtitle: string;
  accentHex: string;
  imagePath: string;
  promptCount: number;
}

const RANK_POINTS = [300, 275, 250, 225, 200];

const makeCompletions = (
  items: Array<{ text: string; aliases?: string[] }>
): SearchCompletion[] =>
  items.slice(0, 5).map((item, idx) => ({
    rank: idx + 1,
    text: item.text.trim().toLowerCase(),
    points: RANK_POINTS[idx] ?? 200,
    aliases: item.aliases,
  }));

export const CATEGORIES: CategoryMeta[] = [
  {
    id: 'cricket',
    name: 'Cricket',
    subtitle: 'IPL drama, pitch mysteries, player quirks & World Cup moments',
    accentHex: '#10B981',
    imagePath: '/src/assets/images/cricket_card_art_1796629363431.jpg',
    promptCount: 30,
  },
  {
    id: 'football',
    name: 'Football',
    subtitle: 'Transfer sagas, locker room rituals, tactics & GOAT debates',
    accentHex: '#38BDF8',
    imagePath: '/src/assets/images/football_card_art_1796629365079.jpg',
    promptCount: 30,
  },
  {
    id: 'bollywood',
    name: 'Bollywood',
    subtitle: 'Cult classics, box office buzz, iconic songs & stardom lore',
    accentHex: '#F59E0B',
    imagePath: '/src/assets/images/bollywood_card_art_1796629366130.jpg',
    promptCount: 30,
  },
];

export const SEARCH_PROMPTS: SearchPrompt[] = [
  // ==========================================
  // CRICKET (30 Diverse, Grammatical Searches)
  // ==========================================
  {
    id: 'cric-1',
    category: 'cricket',
    prefix: 'why are cricketers so',
    completions: makeCompletions([
      { text: 'fit', aliases: ['athletic'] },
      { text: 'rich', aliases: ['wealthy'] },
      { text: 'superstitious' },
      { text: 'famous', aliases: ['popular'] },
      { text: 'tall' },
    ]),
  },
  {
    id: 'cric-2',
    category: 'cricket',
    prefix: 'is test cricket',
    completions: makeCompletions([
      { text: 'dying', aliases: ['ending'] },
      { text: 'boring', aliases: ['slow'] },
      { text: 'hard', aliases: ['tough'] },
      { text: 'overrated' },
      { text: 'popular', aliases: ['growing'] },
    ]),
  },
  {
    id: 'cric-3',
    category: 'cricket',
    prefix: 'is ipl',
    completions: makeCompletions([
      { text: 'scripted', aliases: ['script'] },
      { text: 'fixed', aliases: ['fixing'] },
      { text: 'rigged' },
      { text: 'overrated' },
      { text: 'free' },
    ]),
  },
  {
    id: 'cric-4',
    category: 'cricket',
    prefix: 'why did virat kohli become',
    completions: makeCompletions([
      { text: 'vegan', aliases: ['plantbased'] },
      { text: 'vegetarian', aliases: ['veg'] },
      { text: 'captain', aliases: ['skipper'] },
      { text: 'famous', aliases: ['popular'] },
      { text: 'emotional', aliases: ['aggressive'] },
    ]),
  },
  {
    id: 'cric-5',
    category: 'cricket',
    prefix: 'why does rcb always',
    completions: makeCompletions([
      { text: 'lose', aliases: ['losing'] },
      { text: 'choke', aliases: ['bottle'] },
      { text: 'fail', aliases: ['flop'] },
      { text: 'struggle', aliases: ['collapse'] },
      { text: 'underperform' },
    ]),
  },
  {
    id: 'cric-6',
    category: 'cricket',
    prefix: 'why did virat kohli',
    completions: makeCompletions([
      { text: 'retire', aliases: ['retired'] },
      { text: 'resign', aliases: ['resigned'] },
      { text: 'cry', aliases: ['cried'] },
      { text: 'quit', aliases: ['stepdown'] },
      { text: 'apologize' },
    ]),
  },
  {
    id: 'cric-7',
    category: 'cricket',
    prefix: 'why is ms dhoni called',
    completions: makeCompletions([
      { text: 'thala', aliases: ['leader'] },
      { text: 'mahi' },
      { text: 'captaincool', aliases: ['cool'] },
      { text: 'finisher', aliases: ['best'] },
      { text: 'legend', aliases: ['goat'] },
    ]),
  },
  {
    id: 'cric-8',
    category: 'cricket',
    prefix: 'who is the best cricket',
    completions: makeCompletions([
      { text: 'captain', aliases: ['leader'] },
      { text: 'batsman', aliases: ['batter'] },
      { text: 'bowler', aliases: ['pacer'] },
      { text: 'fielder' },
      { text: 'allrounder' },
    ]),
  },
  {
    id: 'cric-9',
    category: 'cricket',
    prefix: 'what is the fastest cricket',
    completions: makeCompletions([
      { text: 'delivery', aliases: ['ball'] },
      { text: 'century', aliases: ['hundred'] },
      { text: 'fifty', aliases: ['halfcentury'] },
      { text: 'stumping', aliases: ['stump'] },
      { text: 'chase', aliases: ['score'] },
    ]),
  },
  {
    id: 'cric-10',
    category: 'cricket',
    prefix: 'what happens when a ball hits the',
    completions: makeCompletions([
      { text: 'helmet', aliases: ['visor'] },
      { text: 'stumps', aliases: ['wickets'] },
      { text: 'bails', aliases: ['bail'] },
      { text: 'boundary', aliases: ['rope'] },
      { text: 'spidercam', aliases: ['camera'] },
    ]),
  },
  {
    id: 'cric-11',
    category: 'cricket',
    prefix: "what is ms dhoni's",
    completions: makeCompletions([
      { text: 'jersey', aliases: ['number'] },
      { text: 'salary', aliases: ['income'] },
      { text: 'height' },
      { text: 'nickname', aliases: ['thala'] },
      { text: 'hometown', aliases: ['ranchi'] },
    ]),
  },
  {
    id: 'cric-12',
    category: 'cricket',
    prefix: 'which ipl team has the most',
    completions: makeCompletions([
      { text: 'trophies', aliases: ['titles'] },
      { text: 'fans', aliases: ['followers'] },
      { text: 'wins', aliases: ['victories'] },
      { text: 'finals' },
      { text: 'centuries', aliases: ['hundreds'] },
    ]),
  },
  {
    id: 'cric-13',
    category: 'cricket',
    prefix: 'why do cricketers chew',
    completions: makeCompletions([
      { text: 'gum', aliases: ['chewinggum'] },
      { text: 'bubblegum' },
      { text: 'tobacco' },
      { text: 'ice' },
      { text: 'mints' },
    ]),
  },
  {
    id: 'cric-14',
    category: 'cricket',
    prefix: 'why do cricketers wear',
    completions: makeCompletions([
      { text: 'sunglasses', aliases: ['shades'] },
      { text: 'whites', aliases: ['white'] },
      { text: 'helmets', aliases: ['helmet'] },
      { text: 'watches', aliases: ['watch'] },
      { text: 'pads', aliases: ['guards'] },
    ]),
  },
  {
    id: 'cric-15',
    category: 'cricket',
    prefix: 'why do cricketers eat',
    completions: makeCompletions([
      { text: 'bananas', aliases: ['banana'] },
      { text: 'oranges', aliases: ['fruit'] },
      { text: 'dates', aliases: ['figs'] },
      { text: 'almonds', aliases: ['nuts'] },
      { text: 'raisins' },
    ]),
  },
  {
    id: 'cric-16',
    category: 'cricket',
    prefix: 'how to bowl a',
    completions: makeCompletions([
      { text: 'yorker', aliases: ['yorkers'] },
      { text: 'googly', aliases: ['googlies'] },
      { text: 'bouncer', aliases: ['bouncers'] },
      { text: 'doosra', aliases: ['slider'] },
      { text: 'cutter', aliases: ['seamer'] },
    ]),
  },
  {
    id: 'cric-17',
    category: 'cricket',
    prefix: 'how to play a',
    completions: makeCompletions([
      { text: 'sweep', aliases: ['reversesweep'] },
      { text: 'hook', aliases: ['pull'] },
      { text: 'scoop', aliases: ['ramp'] },
      { text: 'cut', aliases: ['squarecut'] },
      { text: 'flick', aliases: ['glance'] },
    ]),
  },
  {
    id: 'cric-18',
    category: 'cricket',
    prefix: 'why is lords cricket ground so',
    completions: makeCompletions([
      { text: 'famous', aliases: ['renowned'] },
      { text: 'historic', aliases: ['old'] },
      { text: 'iconic', aliases: ['prestigious'] },
      { text: 'special', aliases: ['unique'] },
      { text: 'sloped', aliases: ['uneven'] },
    ]),
  },
  {
    id: 'cric-19',
    category: 'cricket',
    prefix: 'why do cricket balls',
    completions: makeCompletions([
      { text: 'swing', aliases: ['curve'] },
      { text: 'spin', aliases: ['turn'] },
      { text: 'seam', aliases: ['move'] },
      { text: 'bounce', aliases: ['skid'] },
      { text: 'shine', aliases: ['glaze'] },
    ]),
  },
  {
    id: 'cric-20',
    category: 'cricket',
    prefix: 'why are cricket pitches',
    completions: makeCompletions([
      { text: 'flat', aliases: ['even'] },
      { text: 'green', aliases: ['grassy'] },
      { text: 'dry', aliases: ['cracked'] },
      { text: 'dusty', aliases: ['sandy'] },
      { text: 'slow', aliases: ['low'] },
    ]),
  },
  {
    id: 'cric-21',
    category: 'cricket',
    prefix: 'how long is a cricket',
    completions: makeCompletions([
      { text: 'pitch', aliases: ['strip'] },
      { text: 'bat', aliases: ['willow'] },
      { text: 'match', aliases: ['game'] },
      { text: 'test', aliases: ['testmatch'] },
      { text: 'boundary', aliases: ['rope'] },
    ]),
  },
  {
    id: 'cric-22',
    category: 'cricket',
    prefix: 'how can a batsman get',
    completions: makeCompletions([
      { text: 'out', aliases: ['dismissed'] },
      { text: 'bowled' },
      { text: 'caught' },
      { text: 'stumped' },
      { text: 'lbw', aliases: ['runout'] },
    ]),
  },
  {
    id: 'cric-23',
    category: 'cricket',
    prefix: 'why is jasprit bumrah so',
    completions: makeCompletions([
      { text: 'good', aliases: ['great'] },
      { text: 'unplayable', aliases: ['deadly'] },
      { text: 'dangerous', aliases: ['lethal'] },
      { text: 'fast', aliases: ['quick'] },
      { text: 'accurate', aliases: ['consistent'] },
    ]),
  },
  {
    id: 'cric-24',
    category: 'cricket',
    prefix: 'why is hardik pandya',
    completions: makeCompletions([
      { text: 'trending', aliases: ['viral'] },
      { text: 'booed', aliases: ['hated'] },
      { text: 'captain', aliases: ['skipper'] },
      { text: 'injured', aliases: ['hurt'] },
      { text: 'famous', aliases: ['popular'] },
    ]),
  },
  {
    id: 'cric-25',
    category: 'cricket',
    prefix: 'why do wicketkeepers wear',
    completions: makeCompletions([
      { text: 'gloves', aliases: ['mitts'] },
      { text: 'pads', aliases: ['guards'] },
      { text: 'helmets', aliases: ['helmet'] },
      { text: 'sunglasses', aliases: ['shades'] },
      { text: 'inners', aliases: ['lining'] },
    ]),
  },
  {
    id: 'cric-26',
    category: 'cricket',
    prefix: 'cricket fielding positions include',
    completions: makeCompletions([
      { text: 'slip', aliases: ['slips'] },
      { text: 'gully' },
      { text: 'point' },
      { text: 'cover', aliases: ['covers'] },
      { text: 'midwicket', aliases: ['midon'] },
    ]),
  },
  {
    id: 'cric-27',
    category: 'cricket',
    prefix: 'why is sachin tendulkar called',
    completions: makeCompletions([
      { text: 'god', aliases: ['master'] },
      { text: 'littlemaster', aliases: ['masterblaster'] },
      { text: 'legend', aliases: ['goat'] },
      { text: 'greatest', aliases: ['best'] },
      { text: 'genius' },
    ]),
  },
  {
    id: 'cric-28',
    category: 'cricket',
    prefix: 'why is cricket wood made from',
    completions: makeCompletions([
      { text: 'willow', aliases: ['englishwillow'] },
      { text: 'kashmir', aliases: ['english'] },
      { text: 'cane', aliases: ['wood'] },
      { text: 'ash' },
      { text: 'bamboo' },
    ]),
  },
  {
    id: 'cric-29',
    category: 'cricket',
    prefix: 'best cricket stadium in',
    completions: makeCompletions([
      { text: 'india', aliases: ['ahmedabad'] },
      { text: 'australia', aliases: ['melbourne'] },
      { text: 'england', aliases: ['uk'] },
      { text: 'london', aliases: ['lords'] },
      { text: 'mumbai', aliases: ['wankhede'] },
    ]),
  },
  {
    id: 'cric-30',
    category: 'cricket',
    prefix: 'why do batsmen raise their',
    completions: makeCompletions([
      { text: 'bat', aliases: ['bats'] },
      { text: 'helmets', aliases: ['helmet'] },
      { text: 'gloves', aliases: ['hands'] },
      { text: 'arms', aliases: ['fist'] },
      { text: 'caps', aliases: ['cap'] },
    ]),
  },

  // ==========================================
  // FOOTBALL (30 Diverse, Grammatical Searches)
  // ==========================================
  {
    id: 'foot-1',
    category: 'football',
    prefix: 'why do footballers cut their',
    completions: makeCompletions([
      { text: 'socks', aliases: ['stockings'] },
      { text: 'sleeves', aliases: ['cuffs'] },
      { text: 'tape', aliases: ['strapping'] },
      { text: 'laces', aliases: ['boots'] },
      { text: 'shinpads', aliases: ['guards'] },
    ]),
  },
  {
    id: 'foot-2',
    category: 'football',
    prefix: 'why do footballers cover their',
    completions: makeCompletions([
      { text: 'mouths', aliases: ['mouth'] },
      { text: 'lips', aliases: ['faces'] },
      { text: 'ears', aliases: ['eyes'] },
      { text: 'crest', aliases: ['badge'] },
      { text: 'heads', aliases: ['head'] },
    ]),
  },
  {
    id: 'foot-3',
    category: 'football',
    prefix: 'why do footballers wear black',
    completions: makeCompletions([
      { text: 'vests', aliases: ['bras'] },
      { text: 'trackers', aliases: ['gps'] },
      { text: 'armbands', aliases: ['bands'] },
      { text: 'boots', aliases: ['cleats'] },
      { text: 'gloves', aliases: ['undershirts'] },
    ]),
  },
  {
    id: 'foot-4',
    category: 'football',
    prefix: 'why do footballers spit on the',
    completions: makeCompletions([
      { text: 'pitch', aliases: ['ground'] },
      { text: 'field', aliases: ['turf'] },
      { text: 'grass', aliases: ['lawn'] },
      { text: 'sideline', aliases: ['touchline'] },
      { text: 'floor' },
    ]),
  },
  {
    id: 'foot-5',
    category: 'football',
    prefix: 'why do goalkeepers spit on their',
    completions: makeCompletions([
      { text: 'gloves', aliases: ['latex'] },
      { text: 'hands', aliases: ['hand'] },
      { text: 'palms', aliases: ['palm'] },
      { text: 'fingers', aliases: ['grip'] },
      { text: 'mitts', aliases: ['pads'] },
    ]),
  },
  {
    id: 'foot-6',
    category: 'football',
    prefix: 'why did messi wear a black',
    completions: makeCompletions([
      { text: 'robe', aliases: ['bisht'] },
      { text: 'cloak', aliases: ['cape'] },
      { text: 'suit', aliases: ['tuxedo'] },
      { text: 'armband', aliases: ['band'] },
      { text: 'shawl', aliases: ['garment'] },
    ]),
  },
  {
    id: 'foot-7',
    category: 'football',
    prefix: 'why did lionel messi',
    completions: makeCompletions([
      { text: 'leave', aliases: ['left'] },
      { text: 'cry', aliases: ['cried'] },
      { text: 'walk', aliases: ['walking'] },
      { text: 'retire', aliases: ['retired'] },
      { text: 'stay', aliases: ['stayed'] },
    ]),
  },
  {
    id: 'foot-8',
    category: 'football',
    prefix: 'why did neymar',
    completions: makeCompletions([
      { text: 'leave', aliases: ['depart'] },
      { text: 'cry', aliases: ['weep'] },
      { text: 'dive', aliases: ['flop'] },
      { text: 'roll', aliases: ['tumble'] },
      { text: 'return', aliases: ['come'] },
    ]),
  },
  {
    id: 'foot-9',
    category: 'football',
    prefix: 'why is cristiano ronaldo so',
    completions: makeCompletions([
      { text: 'fit', aliases: ['ripped'] },
      { text: 'famous', aliases: ['popular'] },
      { text: 'rich', aliases: ['wealthy'] },
      { text: 'fast', aliases: ['athletic'] },
      { text: 'muscular', aliases: ['strong'] },
    ]),
  },
  {
    id: 'foot-10',
    category: 'football',
    prefix: 'why is var so',
    completions: makeCompletions([
      { text: 'controversial', aliases: ['broken'] },
      { text: 'slow', aliases: ['delayed'] },
      { text: 'inconsistent', aliases: ['unfair'] },
      { text: 'strict', aliases: ['picky'] },
      { text: 'unpopular', aliases: ['hated'] },
    ]),
  },
  {
    id: 'foot-11',
    category: 'football',
    prefix: 'why is the premier league so',
    completions: makeCompletions([
      { text: 'popular', aliases: ['watched'] },
      { text: 'physical', aliases: ['intense'] },
      { text: 'competitive', aliases: ['tough'] },
      { text: 'rich', aliases: ['wealthy'] },
      { text: 'unpredictable', aliases: ['chaotic'] },
    ]),
  },
  {
    id: 'foot-12',
    category: 'football',
    prefix: 'why are footballers so',
    completions: makeCompletions([
      { text: 'rich', aliases: ['wealthy'] },
      { text: 'fit', aliases: ['lean'] },
      { text: 'fast', aliases: ['quick'] },
      { text: 'dramatic', aliases: ['soft'] },
      { text: 'skinny', aliases: ['slim'] },
    ]),
  },
  {
    id: 'foot-13',
    category: 'football',
    prefix: 'how to score a',
    completions: makeCompletions([
      { text: 'freekick', aliases: ['knuckleball'] },
      { text: 'bicycle', aliases: ['overhead'] },
      { text: 'panenka', aliases: ['chip'] },
      { text: 'volley', aliases: ['halfvolley'] },
      { text: 'header', aliases: ['diving'] },
    ]),
  },
  {
    id: 'foot-14',
    category: 'football',
    prefix: "what is cristiano ronaldo's",
    completions: makeCompletions([
      { text: 'diet', aliases: ['food'] },
      { text: 'workout', aliases: ['training'] },
      { text: 'height', aliases: ['tall'] },
      { text: 'salary', aliases: ['wage'] },
      { text: 'religion', aliases: ['faith'] },
    ]),
  },
  {
    id: 'foot-15',
    category: 'football',
    prefix: 'how many ballon dors does messi',
    completions: makeCompletions([
      { text: 'have', aliases: ['own'] },
      { text: 'hold', aliases: ['possess'] },
      { text: 'win', aliases: ['won'] },
      { text: 'deserve', aliases: ['earn'] },
      { text: 'keep' },
    ]),
  },
  {
    id: 'foot-16',
    category: 'football',
    prefix: 'which country has won the most',
    completions: makeCompletions([
      { text: 'worldcups', aliases: ['cups'] },
      { text: 'trophies', aliases: ['titles'] },
      { text: 'euros', aliases: ['finals'] },
      { text: 'medals', aliases: ['golds'] },
      { text: 'matches', aliases: ['games'] },
    ]),
  },
  {
    id: 'foot-17',
    category: 'football',
    prefix: 'which football club has the most',
    completions: makeCompletions([
      { text: 'trophies', aliases: ['titles'] },
      { text: 'fans', aliases: ['followers'] },
      { text: 'titles', aliases: ['championships'] },
      { text: 'money', aliases: ['revenue'] },
      { text: 'members', aliases: ['socios'] },
    ]),
  },
  {
    id: 'foot-18',
    category: 'football',
    prefix: 'why do referees carry',
    completions: makeCompletions([
      { text: 'cards', aliases: ['yellow'] },
      { text: 'whistles', aliases: ['whistle'] },
      { text: 'spray', aliases: ['foam'] },
      { text: 'coins', aliases: ['coin'] },
      { text: 'watches', aliases: ['stopwatches'] },
    ]),
  },
  {
    id: 'foot-19',
    category: 'football',
    prefix: 'why do footballers shave their',
    completions: makeCompletions([
      { text: 'legs', aliases: ['calves'] },
      { text: 'heads', aliases: ['hair'] },
      { text: 'arms', aliases: ['body'] },
      { text: 'chests', aliases: ['chest'] },
      { text: 'beards', aliases: ['faces'] },
    ]),
  },
  {
    id: 'foot-20',
    category: 'football',
    prefix: 'why do footballers swap',
    completions: makeCompletions([
      { text: 'shirts', aliases: ['shirt'] },
      { text: 'jerseys', aliases: ['jersey'] },
      { text: 'kits', aliases: ['uniforms'] },
      { text: 'boots', aliases: ['shoes'] },
      { text: 'shorts' },
    ]),
  },
  {
    id: 'foot-21',
    category: 'football',
    prefix: 'why did zinedine zidane',
    completions: makeCompletions([
      { text: 'headbutt', aliases: ['snap'] },
      { text: 'retire', aliases: ['quit'] },
      { text: 'resign', aliases: ['stepdown'] },
      { text: 'leave', aliases: ['depart'] },
      { text: 'cry', aliases: ['weep'] },
    ]),
  },
  {
    id: 'foot-22',
    category: 'football',
    prefix: 'why do football fans sing',
    completions: makeCompletions([
      { text: 'chants', aliases: ['chant'] },
      { text: 'anthems', aliases: ['anthem'] },
      { text: 'songs', aliases: ['song'] },
      { text: 'hymns', aliases: ['hymn'] },
      { text: 'lyrics', aliases: ['tunes'] },
    ]),
  },
  {
    id: 'foot-23',
    category: 'football',
    prefix: 'how does a football match',
    completions: makeCompletions([
      { text: 'start', aliases: ['begin'] },
      { text: 'end', aliases: ['finish'] },
      { text: 'restart', aliases: ['resume'] },
      { text: 'work', aliases: ['run'] },
      { text: 'draw', aliases: ['tie'] },
    ]),
  },
  {
    id: 'foot-24',
    category: 'football',
    prefix: 'best football league in',
    completions: makeCompletions([
      { text: 'europe', aliases: ['eu'] },
      { text: 'england', aliases: ['uk'] },
      { text: 'spain', aliases: ['laliga'] },
      { text: 'germany', aliases: ['bundesliga'] },
      { text: 'italy', aliases: ['seriea'] },
    ]),
  },
  {
    id: 'foot-25',
    category: 'football',
    prefix: 'why do football players rub',
    completions: makeCompletions([
      { text: 'vicks', aliases: ['vaporub'] },
      { text: 'balm', aliases: ['menthol'] },
      { text: 'vaseline', aliases: ['gel'] },
      { text: 'oil', aliases: ['cream'] },
      { text: 'chalk', aliases: ['talc'] },
    ]),
  },
  {
    id: 'foot-26',
    category: 'football',
    prefix: 'why is real madrid so',
    completions: makeCompletions([
      { text: 'successful', aliases: ['dominant'] },
      { text: 'good', aliases: ['strong'] },
      { text: 'rich', aliases: ['wealthy'] },
      { text: 'lucky', aliases: ['clutch'] },
      { text: 'famous', aliases: ['popular'] },
    ]),
  },
  {
    id: 'foot-27',
    category: 'football',
    prefix: 'why is manchester united so',
    completions: makeCompletions([
      { text: 'famous', aliases: ['popular'] },
      { text: 'rich', aliases: ['valuable'] },
      { text: 'bad', aliases: ['poor'] },
      { text: 'inconsistent', aliases: ['unpredictable'] },
      { text: 'hated', aliases: ['criticized'] },
    ]),
  },
  {
    id: 'foot-28',
    category: 'football',
    prefix: 'why do footballers dive and',
    completions: makeCompletions([
      { text: 'roll', aliases: ['tumble'] },
      { text: 'scream', aliases: ['yell'] },
      { text: 'cry', aliases: ['weep'] },
      { text: 'complain', aliases: ['whine'] },
      { text: 'cheat', aliases: ['fake'] },
    ]),
  },
  {
    id: 'foot-29',
    category: 'football',
    prefix: 'why is jude bellingham wearing number',
    completions: makeCompletions([
      { text: 'five', aliases: ['5'] },
      { text: 'ten', aliases: ['10'] },
      { text: 'twenty', aliases: ['22'] },
      { text: 'eight', aliases: ['8'] },
      { text: 'seven', aliases: ['7'] },
    ]),
  },
  {
    id: 'foot-30',
    category: 'football',
    prefix: 'why is lamine yamal so',
    completions: makeCompletions([
      { text: 'good', aliases: ['talented'] },
      { text: 'young', aliases: ['teenage'] },
      { text: 'famous', aliases: ['hyped'] },
      { text: 'fast', aliases: ['quick'] },
      { text: 'expensive', aliases: ['valuable'] },
    ]),
  },

  // ==========================================
  // BOLLYWOOD (30 Diverse, Grammatical Searches)
  // ==========================================
  {
    id: 'boll-1',
    category: 'bollywood',
    prefix: 'why is salman khan still',
    completions: makeCompletions([
      { text: 'single', aliases: ['bachelor'] },
      { text: 'unmarried' },
      { text: 'popular', aliases: ['famous'] },
      { text: 'relevant', aliases: ['trending'] },
      { text: 'fit', aliases: ['strong'] },
    ]),
  },
  {
    id: 'boll-2',
    category: 'bollywood',
    prefix: 'shah rukh khan named his house',
    completions: makeCompletions([
      { text: 'mannat', aliases: ['villa'] },
      { text: 'jannat' },
      { text: 'palace', aliases: ['mansion'] },
      { text: 'home', aliases: ['residence'] },
      { text: 'bungalow' },
    ]),
  },
  {
    id: 'boll-3',
    category: 'bollywood',
    prefix: 'why does salman khan wear a',
    completions: makeCompletions([
      { text: 'bracelet', aliases: ['firoza'] },
      { text: 'bangle', aliases: ['kada'] },
      { text: 'stone', aliases: ['gem'] },
      { text: 'charm', aliases: ['lucky'] },
      { text: 'ring', aliases: ['watch'] },
    ]),
  },
  {
    id: 'boll-4',
    category: 'bollywood',
    prefix: 'why are bollywood movies so',
    completions: makeCompletions([
      { text: 'long', aliases: ['lengthy'] },
      { text: 'dramatic', aliases: ['overdramatic'] },
      { text: 'colorful', aliases: ['vibrant'] },
      { text: 'musical', aliases: ['cheesy'] },
      { text: 'loud', aliases: ['noisy'] },
    ]),
  },
  {
    id: 'boll-5',
    category: 'bollywood',
    prefix: 'why are bollywood songs so',
    completions: makeCompletions([
      { text: 'catchy', aliases: ['good'] },
      { text: 'popular', aliases: ['famous'] },
      { text: 'long', aliases: ['extended'] },
      { text: 'romantic', aliases: ['emotional'] },
      { text: 'loud', aliases: ['energetic'] },
    ]),
  },
  {
    id: 'boll-6',
    category: 'bollywood',
    prefix: 'why are bollywood villains so',
    completions: makeCompletions([
      { text: 'iconic', aliases: ['memorable'] },
      { text: 'dramatic', aliases: ['loud'] },
      { text: 'stylish', aliases: ['cool'] },
      { text: 'funny', aliases: ['comedy'] },
      { text: 'famous', aliases: ['popular'] },
    ]),
  },
  {
    id: 'boll-7',
    category: 'bollywood',
    prefix: 'why do bollywood actors wear',
    completions: makeCompletions([
      { text: 'sunglasses', aliases: ['shades'] },
      { text: 'watches', aliases: ['watch'] },
      { text: 'wigs', aliases: ['hairpieces'] },
      { text: 'suits', aliases: ['tuxedos'] },
      { text: 'makeup' },
    ]),
  },
  {
    id: 'boll-8',
    category: 'bollywood',
    prefix: 'why do bollywood heroines wear',
    completions: makeCompletions([
      { text: 'sarees', aliases: ['saree'] },
      { text: 'lehengas', aliases: ['lehenga'] },
      { text: 'chiffon', aliases: ['silk'] },
      { text: 'sunglasses', aliases: ['shades'] },
      { text: 'heels', aliases: ['jewelry'] },
    ]),
  },
  {
    id: 'boll-9',
    category: 'bollywood',
    prefix: 'why do bollywood movies have',
    completions: makeCompletions([
      { text: 'intervals', aliases: ['intermission'] },
      { text: 'songs', aliases: ['music'] },
      { text: 'dances', aliases: ['choreography'] },
      { text: 'remakes', aliases: ['sequels'] },
      { text: 'weddings', aliases: ['sangeet'] },
    ]),
  },
  {
    id: 'boll-10',
    category: 'bollywood',
    prefix: "what is the name of shah rukh khan's",
    completions: makeCompletions([
      { text: 'house', aliases: ['mannat'] },
      { text: 'son', aliases: ['aryan', 'abram'] },
      { text: 'daughter', aliases: ['suhana'] },
      { text: 'wife', aliases: ['gauri'] },
      { text: 'team', aliases: ['kkr'] },
    ]),
  },
  {
    id: 'boll-11',
    category: 'bollywood',
    prefix: 'why did shah rukh khan get',
    completions: makeCompletions([
      { text: 'banned', aliases: ['wankhede'] },
      { text: 'detained', aliases: ['stopped'] },
      { text: 'famous', aliases: ['popular'] },
      { text: 'arrested', aliases: ['questioned'] },
      { text: 'injured', aliases: ['hurt'] },
    ]),
  },
  {
    id: 'boll-12',
    category: 'bollywood',
    prefix: 'why did priyanka chopra',
    completions: makeCompletions([
      { text: 'leave', aliases: ['left'] },
      { text: 'move', aliases: ['relocate'] },
      { text: 'marry', aliases: ['wed'] },
      { text: 'quit', aliases: ['exit'] },
      { text: 'return', aliases: ['comeback'] },
    ]),
  },
  {
    id: 'boll-13',
    category: 'bollywood',
    prefix: 'why is ranbir kapoor not on',
    completions: makeCompletions([
      { text: 'instagram', aliases: ['ig'] },
      { text: 'twitter', aliases: ['x'] },
      { text: 'facebook', aliases: ['fb'] },
      { text: 'snapchat' },
      { text: 'threads' },
    ]),
  },
  {
    id: 'boll-14',
    category: 'bollywood',
    prefix: 'what quiz show does amitabh bachchan',
    completions: makeCompletions([
      { text: 'host', aliases: ['anchor'] },
      { text: 'present', aliases: ['run'] },
      { text: 'lead', aliases: ['headline'] },
      { text: 'judge' },
      { text: 'own' },
    ]),
  },
  {
    id: 'boll-15',
    category: 'bollywood',
    prefix: 'hrithik roshan is famous for his',
    completions: makeCompletions([
      { text: 'dancing', aliases: ['dance'] },
      { text: 'thumb', aliases: ['fingers'] },
      { text: 'eyes', aliases: ['looks'] },
      { text: 'physique', aliases: ['body'] },
      { text: 'stunts', aliases: ['action'] },
    ]),
  },
  {
    id: 'boll-16',
    category: 'bollywood',
    prefix: 'why is aamir khan called',
    completions: makeCompletions([
      { text: 'perfectionist', aliases: ['mrperfectionist'] },
      { text: 'genius' },
      { text: 'legend' },
      { text: 'choosy', aliases: ['selective'] },
      { text: 'khan' },
    ]),
  },
  {
    id: 'boll-17',
    category: 'bollywood',
    prefix: 'before acting deepika padukone played',
    completions: makeCompletions([
      { text: 'badminton', aliases: ['shuttle'] },
      { text: 'sports', aliases: ['tournaments'] },
      { text: 'tennis' },
      { text: 'basketball' },
      { text: 'nationals' },
    ]),
  },
  {
    id: 'boll-18',
    category: 'bollywood',
    prefix: 'best bollywood movie to watch on',
    completions: makeCompletions([
      { text: 'netflix' },
      { text: 'prime', aliases: ['amazon'] },
      { text: 'youtube' },
      { text: 'sunday', aliases: ['weekend'] },
      { text: 'hotstar' },
    ]),
  },
  {
    id: 'boll-19',
    category: 'bollywood',
    prefix: 'best bollywood songs for',
    completions: makeCompletions([
      { text: 'weddings', aliases: ['wedding'] },
      { text: 'parties', aliases: ['party'] },
      { text: 'workouts', aliases: ['gym'] },
      { text: 'roadtrips', aliases: ['travel'] },
      { text: 'sangeet', aliases: ['dance'] },
    ]),
  },
  {
    id: 'boll-20',
    category: 'bollywood',
    prefix: 'what is the highest grossing bollywood',
    completions: makeCompletions([
      { text: 'movie', aliases: ['film'] },
      { text: 'comedy', aliases: ['comedies'] },
      { text: 'thriller', aliases: ['action'] },
      { text: 'sequel', aliases: ['franchise'] },
      { text: 'horror', aliases: ['romance'] },
    ]),
  },
  {
    id: 'boll-21',
    category: 'bollywood',
    prefix: '3 idiots was inspired by a',
    completions: makeCompletions([
      { text: 'book', aliases: ['novel'] },
      { text: 'novel', aliases: ['story'] },
      { text: 'scientist', aliases: ['inventor'] },
      { text: 'college', aliases: ['hostel'] },
      { text: 'student', aliases: ['engineer'] },
    ]),
  },
  {
    id: 'boll-22',
    category: 'bollywood',
    prefix: 'ddlj ran for decades at',
    completions: makeCompletions([
      { text: 'maratha', aliases: ['marathamandir'] },
      { text: 'mumbai', aliases: ['bombay'] },
      { text: 'theaters', aliases: ['cinemas'] },
      { text: 'matinee', aliases: ['noon'] },
      { text: 'india' },
    ]),
  },
  {
    id: 'boll-23',
    category: 'bollywood',
    prefix: 'zindagi na milegi dobara was filmed in',
    completions: makeCompletions([
      { text: 'spain', aliases: ['espania'] },
      { text: 'barcelona' },
      { text: 'seville' },
      { text: 'madrid' },
      { text: 'india', aliases: ['mumbai'] },
    ]),
  },
  {
    id: 'boll-24',
    category: 'bollywood',
    prefix: 'which country did akshay kumar hold a',
    completions: makeCompletions([
      { text: 'passport', aliases: ['citizenship'] },
      { text: 'citizenship', aliases: ['nationality'] },
      { text: 'visa', aliases: ['permit'] },
      { text: 'residence', aliases: ['home'] },
      { text: 'record' },
    ]),
  },
  {
    id: 'boll-25',
    category: 'bollywood',
    prefix: 'ar rahman won two oscars for',
    completions: makeCompletions([
      { text: 'slumdog', aliases: ['millionaire'] },
      { text: 'music', aliases: ['soundtrack'] },
      { text: 'score', aliases: ['background'] },
      { text: 'jaiho', aliases: ['song'] },
      { text: 'india' },
    ]),
  },
  {
    id: 'boll-26',
    category: 'bollywood',
    prefix: 'why is ranveer singh so',
    completions: makeCompletions([
      { text: 'energetic', aliases: ['hyper'] },
      { text: 'loud', aliases: ['wild'] },
      { text: 'colorful', aliases: ['eccentric'] },
      { text: 'famous', aliases: ['popular'] },
      { text: 'expressive', aliases: ['dramatic'] },
    ]),
  },
  {
    id: 'boll-27',
    category: 'bollywood',
    prefix: 'why is kareena kapoor called',
    completions: makeCompletions([
      { text: 'bebo', aliases: ['nickname'] },
      { text: 'poo', aliases: ['k3g'] },
      { text: 'geet', aliases: ['jabwemet'] },
      { text: 'iconic', aliases: ['legend'] },
      { text: 'queen', aliases: ['diva'] },
    ]),
  },
  {
    id: 'boll-28',
    category: 'bollywood',
    prefix: 'why is arijit singh so',
    completions: makeCompletions([
      { text: 'famous', aliases: ['popular'] },
      { text: 'humble', aliases: ['grounded'] },
      { text: 'good', aliases: ['talented'] },
      { text: 'simple', aliases: ['modest'] },
      { text: 'loved', aliases: ['beloved'] },
    ]),
  },
  {
    id: 'boll-29',
    category: 'bollywood',
    prefix: 'bollywood movies are mostly filmed in',
    completions: makeCompletions([
      { text: 'mumbai', aliases: ['filmcity'] },
      { text: 'india' },
      { text: 'london', aliases: ['uk'] },
      { text: 'switzerland', aliases: ['europe'] },
      { text: 'dubai', aliases: ['uae'] },
    ]),
  },
  {
    id: 'boll-30',
    category: 'bollywood',
    prefix: 'why do bollywood stars live in',
    completions: makeCompletions([
      { text: 'mumbai', aliases: ['bombay'] },
      { text: 'bandra', aliases: ['pali'] },
      { text: 'juhu', aliases: ['suburbs'] },
      { text: 'mansions', aliases: ['bungalows'] },
      { text: 'apartments', aliases: ['towers'] },
    ]),
  },
];
