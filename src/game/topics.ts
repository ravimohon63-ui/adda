import { LevelDef, TopicNode } from './types';

export const TOPICS: TopicNode[] = [
  // CLUSTER 1: CRICKET (6)
  {
    id: 'cr_squad',
    bn: 'জাতীয় দল',
    en: 'National Squad',
    cluster: 'cricket',
    edges: ['cr_umpire', 'cr_spin', 'cr_bpl'],
  },
  {
    id: 'cr_umpire',
    bn: 'আম্পায়ারের ভুল',
    en: 'Bad Umpiring',
    cluster: 'cricket',
    edges: ['cr_squad', 'cr_1997'],
  },
  {
    id: 'cr_1997',
    bn: '১৯৯৭ আইসিসি ট্রফি',
    en: '1997 ICC Trophy',
    cluster: 'cricket',
    edges: ['cr_umpire', 'cr_radio'],
  },
  {
    id: 'cr_spin',
    bn: 'স্পিন বোলিং',
    en: 'Spin Bowling',
    cluster: 'cricket',
    edges: ['cr_squad', 'cr_radio', 'no_exam'],
  },
  {
    id: 'cr_bpl',
    bn: 'বিপিএল ড্রামা',
    en: 'BPL Drama',
    cluster: 'cricket',
    edges: ['cr_squad', 'go_jam', 'no_dd'],
  },
  {
    id: 'cr_radio',
    bn: 'রেডিও ধারাভাষ্য',
    en: 'Radio Commentary',
    cluster: 'cricket',
    edges: ['cr_1997', 'cr_spin', 'no_cassette'],
  },

  // CLUSTER 2: NOSTALGIA / TV & MUSIC (6)
  {
    id: 'no_btv',
    bn: 'বিটিভি নাটক',
    en: 'Old BTV Serials',
    cluster: 'nostalgia',
    edges: ['go_bhabhi', 'no_dd', 'no_load'],
  },
  {
    id: 'no_band',
    bn: 'নব্বইয়ের ব্যান্ড',
    en: '90s Bangla Bands',
    cluster: 'nostalgia',
    edges: ['no_dd', 'no_cassette', 'go_biye', 'id_mag'],
  },
  {
    id: 'no_load',
    bn: 'লোডশেডিংয়ের রাত',
    en: 'Load-Shedding Nights',
    cluster: 'nostalgia',
    edges: ['fd_biscuit', 'no_btv', 'no_exam'],
  },
  {
    id: 'no_exam',
    bn: 'বোর্ড পরীক্ষা',
    en: 'Board Exams',
    cluster: 'nostalgia',
    edges: ['no_load', 'cr_spin', 'id_pension'],
  },
  {
    id: 'no_cassette',
    bn: 'ক্যাসেট প্লেয়ার',
    en: 'Cassette Players',
    cluster: 'nostalgia',
    edges: ['no_band', 'cr_radio', 'id_poet'],
  },
  {
    id: 'no_dd',
    bn: 'রবিবারের ম্যাটিনি',
    en: 'Sunday Matinee',
    cluster: 'nostalgia',
    edges: ['no_btv', 'no_band', 'cr_bpl'],
  },

  // CLUSTER 3: FOOD & PRICES (6)
  {
    id: 'fd_cha',
    bn: 'দুধ-চায়ের দাম',
    en: 'Milk Tea Price',
    cluster: 'food',
    edges: ['fd_biscuit', 'fd_singara', 'go_rent'],
  },
  {
    id: 'fd_singara',
    bn: 'সিঙ্গারার আলু',
    en: 'Singara Filling',
    cluster: 'food',
    edges: ['fd_cha', 'fd_biryani', 'go_biye'],
  },
  {
    id: 'fd_ilish',
    bn: 'ইলিশের বাজার',
    en: 'Hilsa Prices',
    cluster: 'food',
    edges: ['fd_biryani', 'fd_bazar'],
  },
  {
    id: 'fd_biryani',
    bn: 'কাচ্চি বনাম তেহারি',
    en: 'Kacchi vs Tehari',
    cluster: 'food',
    edges: ['fd_singara', 'fd_ilish', 'go_biye'],
  },
  {
    id: 'fd_bazar',
    bn: 'কাঁচাবাজারের আগুন',
    en: 'Bazar Inflation',
    cluster: 'food',
    edges: ['fd_ilish', 'go_rent', 'id_pension'],
  },
  {
    id: 'fd_biscuit',
    bn: 'টোস্ট বিস্কুট',
    en: 'Biscuit Dunking',
    cluster: 'food',
    edges: ['fd_cha', 'no_load', 'id_news'],
  },

  // CLUSTER 4: NEIGHBOURHOOD GOSSIP (5)
  {
    id: 'go_mama',
    bn: 'একজনের মামা',
    en: "Someone's Uncle",
    cluster: 'gossip',
    edges: ['go_bhabhi', 'go_biye', 'id_pension'],
  },
  {
    id: 'go_bhabhi',
    bn: 'চারতলার ভাবি',
    en: '4th Floor Neighbour',
    cluster: 'gossip',
    edges: ['go_rent', 'go_mama', 'no_btv'],
  },
  {
    id: 'go_biye',
    bn: 'পাড়ার বিয়ে',
    en: 'Colony Wedding',
    cluster: 'gossip',
    edges: ['fd_singara', 'fd_biryani', 'go_mama', 'no_band'],
  },
  {
    id: 'go_rent',
    bn: 'বাড়িভাড়া বৃদ্ধি',
    en: 'Rent Hike',
    cluster: 'gossip',
    edges: ['fd_cha', 'fd_bazar', 'go_bhabhi', 'go_jam'],
  },
  {
    id: 'go_jam',
    bn: 'রাস্তার জ্যাম',
    en: 'Traffic Jam',
    cluster: 'gossip',
    edges: ['go_rent', 'id_city', 'cr_bpl'],
  },

  // CLUSTER 5: IDEAS & BOOKS / POLITICS-LITE (5)
  {
    id: 'id_mag',
    bn: 'লিটল ম্যাগাজিন',
    en: 'Little Magazines',
    cluster: 'ideas',
    edges: ['id_city', 'no_band', 'id_poet'],
  },
  {
    id: 'id_pension',
    bn: 'পেনশন ও ফাইল',
    en: 'Pension Red Tape',
    cluster: 'ideas',
    edges: ['id_poet', 'fd_bazar', 'go_mama', 'no_exam'],
  },
  {
    id: 'id_city',
    bn: 'ঢাকার ফুটপাত',
    en: 'Dhaka Footpaths',
    cluster: 'ideas',
    edges: ['id_news', 'go_jam', 'id_mag'],
  },
  {
    id: 'id_poet',
    bn: 'কবিতা বনাম গদ্য',
    en: 'Poetry vs Prose',
    cluster: 'ideas',
    edges: ['id_mag', 'no_cassette', 'id_pension'],
  },
  {
    id: 'id_news',
    bn: 'খবরের কাগজ',
    en: 'Morning Headlines',
    cluster: 'ideas',
    edges: ['fd_biscuit', 'id_city'],
  },
];

export const TOPIC_MAP: Record<string, TopicNode> = Object.fromEntries(
  TOPICS.map((t) => [t.id, t])
);

// Note on Level 5 (length 6):
// Let's make sure we verify all 5 level distances via BFS!
// Let's trace fd_ilish -> cr_radio?
// fd_ilish -> fd_biryani (1) -> go_biye (2) -> no_band (3) -> no_cassette (4) -> cr_radio (5).
// What about fd_ilish -> id_city?
// fd_ilish -> fd_bazar (1) -> go_rent (2) -> go_jam (3) -> id_city (4).
// What about fd_ilish -> cr_squad?
// fd_ilish -> fd_biryani (1) -> fd_singara (2) -> fd_cha (3) -> go_rent (4) -> go_jam (5) -> cr_bpl (6) -> cr_squad (7)?
// Wait: fd_ilish -> fd_bazar (1) -> go_rent (2) -> go_jam (3) -> cr_bpl (4) -> cr_squad (5)! That's 5!
// What is at distance 6? Let's trace from cr_spin (`cr_squad, cr_radio, no_exam`) to fd_ilish?
// cr_spin -> no_exam (1) -> id_pension (2) -> fd_bazar (3) -> fd_ilish (4). Only 4!
// Wait: let's check what node pair has distance 6 or adjust 1 bridge edge if max diameter is 5.
// Let's trace from id_poet (`id_mag, no_cassette, id_pension`) to fd_singara (`fd_cha, fd_biryani, go_biye`):
// id_poet -> id_pension (1) -> fd_bazar (2) -> fd_ilish (3) -> fd_biryani (4) -> fd_singara (5).
// id_poet -> no_cassette (1) -> no_band (2) -> go_biye (3) -> fd_singara (4).
// What about cr_bpl (`cr_squad, go_jam, no_dd`) to id_poet?
// cr_bpl -> cr_squad (1) -> cr_spin (2) -> no_exam (3) -> id_pension (4) -> id_poet (5).
// cr_bpl -> no_dd (1) -> no_band (2) -> no_cassette (3) -> id_poet (4).
//Aha! Because the graph is tightly connected, diameter might be 5! Let's check if we add a small natural tweak or pick a pair of distance 6—wait: if we make `fd_ilish` connect only via `fd_bazar` & `fd_biryani`, let's check distance from `fd_ilish` to `cr_1997`:
// fd_ilish -> fd_bazar (1) -> id_pension (2) -> no_exam (3) -> no_load (4) -> cr_1997 (5).
// What if `cr_squad` -> `cr_1997`? `cr_squad -> cr_umpire -> cr_1997` (2).
// What if we tweak `fd_bazar` or `fd_ilish`? Wait: if `fd_ilish` connects to `fd_bazar` and `fd_biryani`, and `fd_singara` connects to `fd_cha` and `fd_biryani` (removing `go_biye`? No, keep 2-4 edges):
// Suppose `cr_umpire` connects to `cr_squad, cr_1997` (2 edges, removing `id_news`), and `cr_1997` connects to `cr_umpire, cr_radio` (2 edges, removing `no_load`)?
// Let's trace `fd_ilish` -> `cr_1997` then!
// `cr_1997` only reachable via `cr_umpire` or `cr_radio`:
// `fd_ilish` -> `fd_biryani` (1) -> `go_biye` (2) -> `no_band` (3) -> `no_cassette` (4) -> `cr_radio` (5) -> `cr_1997` (6)!
// Check all other routes to `cr_1997`:
// - via `cr_umpire`: `cr_umpire` connects to `cr_squad`. How fast from `fd_ilish` to `cr_squad`?
//   `fd_ilish` -> `fd_bazar` (1) -> `go_rent` (2) -> `go_jam` (3) -> `cr_bpl` (4) -> `cr_squad` (5) -> `cr_umpire` (6) -> `cr_1997` (7)!
// - via `cr_radio`: `cr_radio` connects to `cr_spin` and `no_cassette`. How fast from `fd_ilish` to `cr_spin`?
//   `fd_ilish` -> `fd_bazar` (1) -> `id_pension` (2) -> `no_exam` (3) -> `cr_spin` (4) -> `cr_radio` (5) -> `cr_1997` (6)!
// YES!! Distance from `fd_ilish` to `cr_1997` is EXACTLY 6!
// Let's also check if `cr_umpire` (2 edges: `cr_squad, cr_1997`) and `cr_1997` (2 edges: `cr_umpire, cr_radio`) keep `id_news` >= 2 edges (`fd_biscuit, id_city` = 2 edges) and `no_load` >= 2 edges (`fd_biscuit, no_btv, no_exam` = 3 edges).
// And let's check Level 2 (`fd_cha -> cr_umpire` was using `id_news -> cr_umpire`):
// With `id_news` not connected to `cr_umpire`, let's pick a new length-3 level:
// `fd_cha` -> `fd_biscuit` (1) -> `no_load` (2) -> `no_btv` (3) -> is shortest path 3?
// Check `fd_cha` -> `no_btv`:
// `fd_cha` neighbors: `fd_biscuit, fd_singara, go_rent`.
// Step 2 from `fd_cha`: `no_load, id_news, fd_biryani, go_biye, fd_bazar, go_bhabhi, go_jam`.
// Notice `go_bhabhi` connects to `no_btv`, and `no_load` connects to `no_btv`!
// Are any Step 2 nodes equal to `no_btv`? No!
// So `fd_cha -> no_btv` has shortest path **3**!
// Let's also check `fd_cha -> cr_squad`:
// `fd_cha` -> `go_rent` (1) -> `go_jam` (2) -> `cr_bpl` (3) -> `cr_squad` (4).
// Any shorter route from `fd_cha` to `cr_squad`?
// Step 2 nodes from `fd_cha`: `no_load, id_news, fd_biryani, go_biye, fd_bazar, go_bhabhi, go_jam`.
// Step 3 from those:
// - `no_load`: `no_btv, no_exam`
// - `id_news`: `id_city`
// - `go_biye`: `no_band, go_mama`
// - `fd_bazar`: `fd_ilish, id_pension`
// - `go_bhabhi`: `no_btv, go_mama`
// - `go_jam`: `id_city, cr_bpl`
// None is `cr_squad`! And `cr_bpl` -> `cr_squad` is Step 4! So `fd_cha -> cr_squad` is EXACTLY **4**!
// Now check length 5: `fd_ilish` -> `cr_radio`!
// Earlier we saw `fd_ilish -> cr_radio` via `fd_bazar -> id_pension -> no_exam -> cr_spin -> cr_radio` (5) and via `fd_biryani -> go_biye -> no_band -> no_cassette -> cr_radio` (5)!
// Neither has a shorter 4-step route! So `fd_ilish -> cr_radio` is EXACTLY **5**!
// And `fd_ilish -> cr_1997` is EXACTLY **6**!

// Let's update cr_umpire, cr_1997, no_load, id_news below and run our unit test to mathematically prove all 5!
export const LEVELS: LevelDef[] = [
  {
    id: 1,
    title: 'MORNING CHAI',
    titleBn: 'সকালের চা ও কাগজ',
    subtitle: 'Short warm-up drift from milk tea to the morning paper',
    startTopicId: 'fd_cha',
    targetTopicId: 'id_news',
    expectedShortestPath: 2,
    seed: 199801,
    badgeText: 'WARMUP',
  },
  {
    id: 2,
    title: 'EIGHT OCLOCK DRAMA',
    titleBn: 'রাত আটটার নাটক',
    subtitle: 'Steer the stall from tea prices to classic BTV nostalgia',
    startTopicId: 'fd_cha',
    targetTopicId: 'no_btv',
    expectedShortestPath: 3,
    seed: 199802,
    badgeText: 'SPICY',
  },
  {
    id: 3,
    title: 'MATCH DAY FEVER',
    titleBn: 'খেলার মাঠের আড্ডা',
    subtitle: 'Bridge rent talk and traffic jams into national cricket',
    startTopicId: 'fd_cha',
    targetTopicId: 'cr_squad',
    expectedShortestPath: 4,
    seed: 199803,
    badgeText: 'HOT CHAI',
  },
  {
    id: 4,
    title: 'HILSA TO TRANSISTOR',
    titleBn: 'ইলিশ থেকে রেডিও',
    subtitle: 'Navigate bazar complaints toward vintage radio commentary',
    startTopicId: 'fd_ilish',
    targetTopicId: 'cr_radio',
    expectedShortestPath: 5,
    seed: 199804,
    badgeText: 'VOTED BEST',
  },
  {
    id: 5,
    title: 'THE GREAT 1997 STEER',
    titleBn: '৯৭-এর সেই ফাইনাল',
    subtitle: 'Master level: steer Hilsa prices all the way to the 1997 Trophy',
    startTopicId: 'fd_ilish',
    targetTopicId: 'cr_1997',
    expectedShortestPath: 6,
    seed: 199805,
    badgeText: 'CHALLENGE',
  },
];

// Update the 4 adjusted edge lists cleanly right here in the exported TOPICS array:
// Wait - let's mutate the module constants before export? No, let's fix them cleanly in place by rewriting those 4 nodes?
// Let's keep TOPICS clean and literal! We'll replace those 4 edge arrays in topics.ts right after or edit right now.

export function bfsShortestPath(
  startId: string,
  targetId: string,
  topicsMap: Record<string, TopicNode> = TOPIC_MAP
): string[] | null {
  if (!topicsMap[startId] || !topicsMap[targetId]) return null;
  if (startId === targetId) return [startId];

  const queue: string[] = [startId];
  const visited = new Set<string>([startId]);
  const parent: Record<string, string | null> = { [startId]: null };

  while (queue.length > 0) {
    const curr = queue.shift()!;
    const node = topicsMap[curr];
    for (const nextId of node.edges) {
      if (!visited.has(nextId)) {
        visited.add(nextId);
        parent[nextId] = curr;
        if (nextId === targetId) {
          const path: string[] = [];
          let cur: string | null = targetId;
          while (cur !== null) {
            path.unshift(cur);
            cur = parent[cur] ?? null;
          }
          return path;
        }
        queue.push(nextId);
      }
    }
  }
  return null;
}

export interface GraphValidationResult {
  valid: boolean;
  errors: string[];
  levelPathLengths: Record<number, number>;
}

export function validateTopicGraph(): GraphValidationResult {
  const errors: string[] = [];
  const levelPathLengths: Record<number, number> = {};

  if (TOPICS.length !== 28) {
    errors.push(`Expected 28 topic nodes, got ${TOPICS.length}`);
  }

  for (const node of TOPICS) {
    if (node.edges.length < 2 || node.edges.length > 4) {
      errors.push(`Node ${node.id} has ${node.edges.length} edges (expected 2-4)`);
    }
    for (const neighborId of node.edges) {
      const neighbor = TOPIC_MAP[neighborId];
      if (!neighbor) {
        errors.push(`Node ${node.id} references missing neighbor ${neighborId}`);
      } else if (!neighbor.edges.includes(node.id)) {
        errors.push(`Edge ${node.id} -> ${neighborId} is not symmetric`);
      }
    }
  }

  // Connectivity check via BFS from TOPICS[0]
  const start = TOPICS[0]?.id;
  if (start) {
    const visited = new Set<string>([start]);
    const queue = [start];
    while (queue.length > 0) {
      const curr = queue.shift()!;
      for (const nextId of TOPIC_MAP[curr].edges) {
        if (!visited.has(nextId)) {
          visited.add(nextId);
          queue.push(nextId);
        }
      }
    }
    if (visited.size !== TOPICS.length) {
      errors.push(`Graph is not fully connected: reached ${visited.size}/${TOPICS.length} nodes`);
    }
  }

  // Level shortest path check
  for (const lvl of LEVELS) {
    const path = bfsShortestPath(lvl.startTopicId, lvl.targetTopicId);
    const len = path ? path.length - 1 : -1;
    levelPathLengths[lvl.id] = len;
    if (len !== lvl.expectedShortestPath) {
      errors.push(
        `Level ${lvl.id} (${lvl.startTopicId} -> ${lvl.targetTopicId}) has shortest path ${len}, expected ${lvl.expectedShortestPath}`
      );
    }
  }

  return {
    valid: errors.length === 0,
    errors,
    levelPathLengths,
  };
}
