import type { ModelId } from '../models/types.ts';

export interface WonderInfo {
  id: string;
  model: ModelId;
  asiNumber: string;
  title: string;
  category: 'Hydraulic Engineering' | 'Urban Defense' | 'Architectural Fusion' | 'Sacred Urbanism' | 'Imperial Civic Center';
  eraNote: string;
  greatness: string;
  cityPlanning: string;
  culturalConnections: string;
}

export const WONDERS: Record<string, WonderInfo> = {
  gopuram_virupaksha: {
    id: 'gopuram_virupaksha',
    model: 'gopuram_virupaksha',
    asiNumber: 'ASI Valley Model #1 & #3',
    title: 'Virupaksha Raya Gopuram & Hampi Bazaar',
    category: 'Sacred Urbanism',
    eraNote: 'Inner hall & tower expanded c. 1509–1510 for Krishnadevaraya’s coronation',
    greatness:
      'A towering nine-tiered golden-ochre gateway anchoring a 730-metre-long colonnaded avenue. Two-storey granite mandapas lined both sides so merchants could trade below and lodge above while pilgrims walked straight toward the shrine.',
    cityPlanning:
      'Vijayanagara fused religion, transit, and commerce into one spine: monumental temple streets doubled as shaded public marketplaces supplied by adjacent water tanks (Manamatha Honda).',
    culturalConnections:
      'Synthesizes classic Dravidian Tamil temple tower geometry with Vijayanagara’s signature colossal "Raya Gopuram" proportions.',
  },
  stone_chariot: {
    id: 'stone_chariot',
    model: 'stone_chariot',
    asiNumber: 'ASI Valley Model #21 & #22',
    title: 'Vitthala Stone Chariot & Bazaar',
    category: 'Architectural Fusion',
    eraNote: 'Expanded under Krishnadevaraya & Achyuta Deva Raya',
    greatness:
      'Carved from interlocking granite blocks to look like a monolithic wooden festival ratha with stone wheels and sculpted elephants, standing beside halls famed for musical granite pillars.',
    cityPlanning:
      'Vitthala Bazaar stretched nearly a kilometre toward the Tungabhadra ferry, serving as the empire’s premier international exchange for Arabian warhorses, pearls, and foreign embassies.',
    culturalConnections:
      'Blends Chola-inspired courtyard planning with Kalinga/Konark chariot motifs and cosmopolitan trade right on its doorstep.',
  },
  lotus_mahal: {
    id: 'lotus_mahal',
    model: 'lotus_mahal',
    asiNumber: 'ASI Valley Model #45',
    title: 'Lotus Mahal (Chitrangini Mahal)',
    category: 'Architectural Fusion',
    eraNote: 'Royal Zenana Enclosure · 15th–16th century',
    greatness:
      'A two-storey cream lime-plaster council pavilion engineered for passive climate cooling: recessed terracotta water channels and open cusped arches channeled breezes across the stone floor during blistering Deccan summers.',
    cityPlanning:
      'Set inside the walled Zenana Enclosure with watchtowers and landscaped courts—demonstrating advanced thermal comfort and civic privacy architecture.',
    culturalConnections:
      'The supreme icon of Vijayanagara syncretism: Deccan Indo-Islamic foliated arches and vaulted bays crowned with nine Dravidian stepped pyramidal temple roofs.',
  },
  elephant_stables: {
    id: 'elephant_stables',
    model: 'elephant_stables',
    asiNumber: 'ASI Valley Model #47',
    title: 'The Eleven-Domed Elephant Stables',
    category: 'Imperial Civic Center',
    eraNote: 'Royal Centre Parade Ground · 15th–16th century',
    greatness:
      'Eleven vast arched chambers housing the ceremonial state elephants, each topped by a distinct roof form arranged in strict architectural symmetry—smooth domes, fluted ribbed domes, and octagonal stepped vaults.',
    cityPlanning:
      'Positioned right beside the royal parade ground and Guards’ House so imperial processions could muster effortlessly during the nine-night Mahanavami festival.',
    culturalConnections:
      'Designed with Deccan Bahmani / Indo-Islamic dome engineering paired seamlessly with South Indian temple pavilion silhouettes at the center.',
  },
  mahanavami_dibba: {
    id: 'mahanavami_dibba',
    model: 'mahanavami_dibba',
    asiNumber: 'ASI Valley Model #35 · Royal Model #1',
    title: 'Mahanavami Dibba (House of Victory)',
    category: 'Imperial Civic Center',
    eraNote: 'Enlarged by Krishnadevaraya after the 1513 Udayagiri campaign',
    greatness:
      'A massive three-tiered granite and dark-schist ceremonial platform covered in crisp carved friezes depicting Arabian horse dealers, Chinese-style dancers, marching cavalry, and foreign envoys.',
    cityPlanning:
      'Built as the visual apex of the Royal Enclosure, giving the emperor an unobstructed elevated stage to inspect tribute, military reviews, and festival trade.',
    culturalConnections:
      'Portuguese chronicler Domingo Paes (c. 1520) stood right here and marveled that the city was as grand as Rome and the best-provisioned metropolis on earth.',
  },
  stepped_tank: {
    id: 'stepped_tank',
    model: 'stepped_tank',
    asiNumber: 'ASI Valley Model #36 · Royal Model #5',
    title: 'The Geometric Stepped Tank (Pushkarani)',
    category: 'Hydraulic Engineering',
    eraNote: 'Excavated 1980s · Dark chlorite schist masonry',
    greatness:
      'Five descending tiers of razor-precise interlocking dark-schist pyramid steps—each stone originally numbered like a prefabricated kit by master masons so the entire tank could be assembled with mathematical symmetry.',
    cityPlanning:
      'Part of an integrated urban water amenity grid supplying clean ceremonial and cooling water to the heart of the Royal Centre.',
    culturalConnections:
      'Inherits the precision stone-carving geometry of earlier Chalukya and Hoysala master-builder guilds.',
  },
  aqueduct: {
    id: 'aqueduct',
    model: 'aqueduct',
    asiNumber: 'ASI Royal Centre Model #4',
    title: 'Elevated Stone Aqueduct & Canal Network',
    category: 'Hydraulic Engineering',
    eraNote: 'Gravity-fed from the Tungabhadra & Kamalapura Tank',
    greatness:
      'Dressed granite troughs mounted on stone piers carried fresh river water across kilometres of rocky terrain straight into palace baths, fountains, public cisterns, and the Stepped Tank.',
    cityPlanning:
      'Gravity-driven canals transformed a boulder-strewn semi-arid valley into a lush green agricultural fortress able to feed ~300,000–500,000 residents year-round.',
    culturalConnections:
      'In his own Telugu poem Amuktamalyada, Krishnadevaraya wrote that a king’s wealth grows not by squeezing taxes, but by digging tanks and canals for farmers.',
  },
  nine_domed_mosque: {
    id: 'nine_domed_mosque',
    model: 'nine_domed_mosque',
    asiNumber: 'ASI Royal Centre Model #18',
    title: 'Nine-Domed Mosque & Cosmopolitan Quarter',
    category: 'Architectural Fusion',
    eraNote: 'Built openly inside the imperial capital (c. 15th c.)',
    greatness:
      'A crisp 3×3 grid of nine low domes resting on slender stone arches in the heart of the Moorish Quarter—standing proudly inside the fortified capital walls.',
    cityPlanning:
      'Vijayanagara deliberately allocated residential quarters, places of worship, and trade halls to Muslim cavalrymen, Persian Hormuz brokers, and foreign merchants.',
    culturalConnections:
      'Deva Raya II and Krishnadevaraya actively recruited Deccan and Persian horsemen and kept a copy of the Quran at court so Muslim officers could swear oaths in honor.',
  },
  moorish_watchtower: {
    id: 'moorish_watchtower',
    model: 'moorish_watchtower',
    asiNumber: 'ASI Royal Centre Model #19',
    title: 'Octagonal Indo-Islamic Watchtower',
    category: 'Urban Defense',
    eraNote: 'Royal & Moorish Quarter perimeter',
    greatness:
      'An octagonal plastered lookout shaft with bracketed stone balconies and a ribbed dome crown, providing elevated 360-degree sightlines over trade approaches and palace compounds.',
    cityPlanning:
      'Paired with elevated beacon lamps at night, watchtowers let guards monitor both foreign caravan traffic and internal city security across the boulder valley.',
    culturalConnections:
      'Demonstrates how Vijayanagara adopted the strongest civic and military masonry techniques from neighboring Deccan courts.',
  },
  gateway_zigzag: {
    id: 'gateway_zigzag',
    model: 'gateway_zigzag',
    asiNumber: 'ASI Valley Model #24 & #26',
    title: 'Fortified Zigzag Sunka Gateways',
    category: 'Urban Defense',
    eraNote: 'Talarigatta & Bhima’s Gate',
    greatness:
      'Rather than a vulnerable straight doorway, Vijayanagara engineers built S-bend stone corridors wedged directly into natural granite boulder dykes, topped by elevated guard platforms.',
    cityPlanning:
      'The zigzag turn broke enemy elephant/cavalry charges in wartime and forced merchant bullock trains into single file during peacetime for orderly Sunka customs inspection.',
    culturalConnections:
      'Bhima’s Gate pairs a South Indian defensive baffle with carved bracket corbels: military engineering meeting imperial style.',
  },
};

export const WONDER_IDS = Object.keys(WONDERS);
