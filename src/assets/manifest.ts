export type AssetCategory = 'character' | 'prop' | 'mood';

export interface AssetSlotDef {
  id: string;
  label: string;
  category: AssetCategory;
  expectedPath: string;
  targetSize: string;
  description: string;
  optional?: boolean;
  fallbackBaseId?: string;
}

export const ASSET_MANIFEST: AssetSlotDef[] = [
  // CORE CHARACTERS (4)
  {
    id: 'char_shamim',
    label: 'Shamim Bhai (Base)',
    category: 'character',
    expectedPath: '/assets/char_shamim.png',
    targetSize: '~520 x 900 px PNG',
    description:
      'Lanky man with wavy shoulder-length black hair, thick black rectangular glasses, arms crossed, skeptical look, pale green striped panjabi with mandarin collar, mustard-yellow jhola bag, slim blue-grey jeans and black flip-flops, rough black crayon outline and grainy texture.',
  },
  {
    id: 'char_kabir',
    label: 'Kabir Chacha (Base)',
    category: 'character',
    expectedPath: '/assets/char_kabir.png',
    targetSize: '~520 x 900 px PNG',
    description:
      'Enthusiastic cricket uncle in an unbuttoned short-sleeve check shirt, gesturing mid-commentary, greying side-parted hair and neat moustache, rough black crayon outline and grainy texture.',
  },
  {
    id: 'char_rahim',
    label: 'Rahim Sir (Base)',
    category: 'character',
    expectedPath: '/assets/char_rahim.png',
    targetSize: '~520 x 900 px PNG',
    description:
      'Retired schoolteacher/clerk with round wire spectacles perched low, tucked cream bush shirt, folded umbrella or file folder under one arm, nostalgic expression, rough black crayon outline and grainy texture.',
  },
  {
    id: 'char_dulal',
    label: 'Dulal Mama (Base)',
    category: 'character',
    expectedPath: '/assets/char_dulal.png',
    targetSize: '~520 x 900 px PNG',
    description:
      'Grumpy neighbourhood rumour man in a striped lungi or loose fatua with a gamcha over one shoulder, eyebrows knitted in suspicion, rough black crayon outline and grainy texture.',
  },

  // CORE PROPS (7)
  {
    id: 'prop_cup',
    label: 'Hero Tea Cup',
    category: 'prop',
    expectedPath: '/assets/prop_cup.png',
    targetSize: '~400 x 400 px PNG',
    description: 'Transparent cutout photo of a steaming Dhaka roadside glass or clay milk-tea cup.',
  },
  {
    id: 'prop_kettle',
    label: 'Aluminium Kettle',
    category: 'prop',
    expectedPath: '/assets/prop_kettle.png',
    targetSize: '~450 x 400 px PNG',
    description: 'Transparent cutout photo of a battered aluminium tea-stall kettle.',
  },
  {
    id: 'prop_biscuit',
    label: 'Toast Biscuits',
    category: 'prop',
    expectedPath: '/assets/prop_biscuit.png',
    targetSize: '~360 x 360 px PNG',
    description: 'Transparent cutout photo of a glass jar or small plate of crisp toast/Marie biscuits.',
  },
  {
    id: 'prop_singara',
    label: 'Crispy Singara',
    category: 'prop',
    expectedPath: '/assets/prop_singara.png',
    targetSize: '~380 x 340 px PNG',
    description: 'Transparent cutout photo of hot fried singaras on a steel plate or newspaper scrap.',
  },
  {
    id: 'prop_newspaper',
    label: 'Folded Newspaper',
    category: 'prop',
    expectedPath: '/assets/prop_newspaper.png',
    targetSize: '~440 x 320 px PNG',
    description: 'Transparent cutout photo of a folded Bengali daily newspaper.',
  },
  {
    id: 'prop_radio',
    label: 'Transistor Radio',
    category: 'prop',
    expectedPath: '/assets/prop_radio.png',
    targetSize: '~400 x 320 px PNG',
    description: 'Transparent cutout photo of a vintage portable AM/FM transistor radio.',
  },
  {
    id: 'prop_stool',
    label: 'Tea Stall Stool',
    category: 'prop',
    expectedPath: '/assets/prop_stool.png',
    targetSize: '~420 x 420 px PNG',
    description: 'Transparent cutout photo of a weathered wooden tea-stall stool or bench.',
  },

  // OPTIONAL MOOD VARIANTS (8)
  {
    id: 'char_shamim_talk',
    label: 'Shamim Bhai (Talking)',
    category: 'mood',
    expectedPath: '/assets/char_shamim_talk.png',
    targetSize: '~520 x 900 px PNG',
    description: 'Optional talking expression variant for Shamim Bhai. Falls back to char_shamim.',
    optional: true,
    fallbackBaseId: 'char_shamim',
  },
  {
    id: 'char_shamim_annoyed',
    label: 'Shamim Bhai (Annoyed)',
    category: 'mood',
    expectedPath: '/assets/char_shamim_annoyed.png',
    targetSize: '~520 x 900 px PNG',
    description: 'Optional annoyed expression variant for Shamim Bhai. Falls back to char_shamim.',
    optional: true,
    fallbackBaseId: 'char_shamim',
  },
  {
    id: 'char_kabir_talk',
    label: 'Kabir Chacha (Talking)',
    category: 'mood',
    expectedPath: '/assets/char_kabir_talk.png',
    targetSize: '~520 x 900 px PNG',
    description: 'Optional talking expression variant for Kabir Chacha. Falls back to char_kabir.',
    optional: true,
    fallbackBaseId: 'char_kabir',
  },
  {
    id: 'char_kabir_annoyed',
    label: 'Kabir Chacha (Annoyed)',
    category: 'mood',
    expectedPath: '/assets/char_kabir_annoyed.png',
    targetSize: '~520 x 900 px PNG',
    description: 'Optional annoyed expression variant for Kabir Chacha. Falls back to char_kabir.',
    optional: true,
    fallbackBaseId: 'char_kabir',
  },
  {
    id: 'char_rahim_talk',
    label: 'Rahim Sir (Talking)',
    category: 'mood',
    expectedPath: '/assets/char_rahim_talk.png',
    targetSize: '~520 x 900 px PNG',
    description: 'Optional talking expression variant for Rahim Sir. Falls back to char_rahim.',
    optional: true,
    fallbackBaseId: 'char_rahim',
  },
  {
    id: 'char_rahim_annoyed',
    label: 'Rahim Sir (Annoyed)',
    category: 'mood',
    expectedPath: '/assets/char_rahim_annoyed.png',
    targetSize: '~520 x 900 px PNG',
    description: 'Optional annoyed expression variant for Rahim Sir. Falls back to char_rahim.',
    optional: true,
    fallbackBaseId: 'char_rahim',
  },
  {
    id: 'char_dulal_talk',
    label: 'Dulal Mama (Talking)',
    category: 'mood',
    expectedPath: '/assets/char_dulal_talk.png',
    targetSize: '~520 x 900 px PNG',
    description: 'Optional talking expression variant for Dulal Mama. Falls back to char_dulal.',
    optional: true,
    fallbackBaseId: 'char_dulal',
  },
  {
    id: 'char_dulal_annoyed',
    label: 'Dulal Mama (Annoyed)',
    category: 'mood',
    expectedPath: '/assets/char_dulal_annoyed.png',
    targetSize: '~520 x 900 px PNG',
    description: 'Optional annoyed expression variant for Dulal Mama. Falls back to char_dulal.',
    optional: true,
    fallbackBaseId: 'char_dulal',
  },
];

export const CORE_ASSET_SLOTS = ASSET_MANIFEST.filter((s) => !s.optional);
