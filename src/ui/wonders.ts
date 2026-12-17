import type { DeedId } from '../sim/data.ts';

export interface WonderInfo {
  asiNumber: string;
  title: string;
  /** all the visit panel says; the rest lives in the codex */
  line: string;
  /** offered when the monument stands in a district the deed allows */
  deeds: readonly DeedId[];
  category: 'Hydraulic Engineering' | 'Urban Defense' | 'Architectural Fusion' | 'Sacred Urbanism' | 'Imperial Civic Center';
  eraNote: string;
  greatness: string;
  cityPlanning: string;
  culturalConnections: string;
}

export const WONDERS: Record<string, WonderInfo> = {
  gopuram_virupaksha: {
    asiNumber: 'ASI Valley Model #1 & #3',
    title: 'Virupaksha Temple',
    line: 'Nine tiers of gold above the bazaar, and pilgrims since dawn.',
    deeds: ['lamps', 'scribe'],
    category: 'Sacred Urbanism',
    eraNote: 'Inner hall & tower expanded c. 1509–1510 for Krishnadevaraya’s coronation',
    greatness:
      'A towering nine-tiered golden-ochre gateway anchoring a 730-metre-long colonnaded avenue. Two-storey granite mandapas lined both sides so merchants could trade below and lodge above while pilgrims walked straight toward the shrine.',
    cityPlanning:
      'Vijayanagara fused religion, transit, and commerce into one spine: monumental temple streets doubled as shaded public marketplaces supplied by adjacent water tanks (Manamatha Honda).',
    culturalConnections:
      'Synthesizes classic Dravidian Tamil temple tower geometry with Vijayanagara’s signature colossal "Raya Gopuram" proportions.',
  },
  hemakuta_hill: {
    asiNumber: 'ASI Valley Model #5',
    title: 'Hemakuta Hill',
    line: 'Old shrines, a wide view, and thirsty pilgrims at the top of the stair.',
    deeds: [],
    category: 'Sacred Urbanism',
    eraNote: 'Shrines from the 9th–14th century, older than the empire',
    greatness:
      'A bare granite hill beside Virupaksha carries more than thirty small shrines, many with the plain stepped pyramid roofs that came before the great towers.',
    cityPlanning:
      'The walled hill linked the temple street to Krishna Bazaar, so pilgrims and porters crossed it all day.',
    culturalConnections: 'Its roofs follow Deccan building habits; the towers below follow the Tamil south.',
  },
  vitthala_temple: {
    asiNumber: 'ASI Valley Model #21',
    title: 'Vitthala Temple',
    line: 'Songs spill out of the halls, and half the world waits at the gate.',
    deeds: ['guide'],
    category: 'Sacred Urbanism',
    eraNote: 'Expanded under Krishnadevaraya (c. 1513–1529)',
    greatness:
      'The crown jewel of Vijayanagara temple architecture beside the Tungabhadra riverbend, celebrated for intricate granite carvings and towering gopurams.',
    cityPlanning:
      'Anchored the northeastern river-port quarter where royal ceremonies met international sea-road caravans.',
    culturalConnections:
      'Associated with composer-saint Purandara Dasa and the synthesis of Kannada, Telugu, and Tamil temple guilds.',
  },
  musical_hall: {
    asiNumber: 'ASI Valley Model #21 · Ranga Mandapa',
    title: 'Musical Pillars',
    line: 'Tap the slender pillars and the granite answers in tune.',
    deeds: [],
    category: 'Architectural Fusion',
    eraNote: 'Vitthala Temple Complex · 16th century',
    greatness:
      'Fifty-six slender monolithic granite columns clustered around main piers—tapped gently, they resonate with the seven Carnatic notes (saptaswara).',
    cityPlanning:
      'Open-sided pillared pavilions doubled as acoustic performance chambers right beside the bustling trade square.',
    culturalConnections:
      'Strike the granite pillars here to tune Pampapura’s ragas across every quarter of the city.',
  },
  royal_palace: {
    asiNumber: 'ASI Valley Model #38 & #39',
    title: 'Royal Palace',
    line: 'Gilded pillars, sandalwood, and petitioners waiting on every step.',
    deeds: ['errand'],
    category: 'Imperial Civic Center',
    eraNote: 'Heart of the Royal Enclosure',
    greatness:
      'Stepped dark-schist plinths carrying a hundred-pillared timber-and-stone audience pavilion where the emperor received envoys, poets, and merchant elders.',
    cityPlanning:
      'Set beside Mahanavami Dibba and linked directly to the stone aqueduct and royal water pavilion.',
    culturalConnections:
      'Chroniclers Paes and Abdur Razzak described gilded pillars, sandalwood chambers, and tribute from across the Indian Ocean.',
  },
  palace_pavilion: {
    asiNumber: 'ASI Valley Model #33 & #34',
    title: 'Queen’s Bath',
    line: 'Cool arches around a lotus pool, filled by the canal.',
    deeds: ['water'],
    category: 'Hydraulic Engineering',
    eraNote: 'Adjacent to the Royal Palace Enclosure',
    greatness:
      'A serene Indo-Islamic arched courtyard surrounding a sunken lotus pool fed by gravity-driven stone channels from the Hiriya Canal.',
    cityPlanning:
      'Placed right beside the Palace to provide shaded cooling and royal hospitality amidst the dry Deccan heat.',
    culturalConnections:
      'Fuses Deccan pointed arches and domed cupolas with South Indian temple water-tank engineering.',
  },
  stone_chariot: {
    asiNumber: 'ASI Valley Model #21 & #22',
    title: 'Stone Chariot',
    line: 'A festival chariot that will never roll: every wheel is granite.',
    deeds: ['guide'],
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
    asiNumber: 'ASI Valley Model #45',
    title: 'Lotus Mahal',
    line: 'Cool air moves through the arches. Someone always needs a message carried.',
    deeds: ['errand'],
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
    asiNumber: 'ASI Valley Model #47',
    title: 'Elephant Stables',
    line: 'Eleven domes, eleven elephants, and never enough grooms.',
    deeds: ['groom'],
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
    asiNumber: 'ASI Valley Model #35 · Royal Model #1',
    title: 'Mahanavami Dibba',
    line: 'From this platform the Raya watches nine nights of festival.',
    deeds: ['errand'],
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
    asiNumber: 'ASI Valley Model #36 · Royal Model #5',
    title: 'Stepped Tank',
    line: 'Every step is numbered, and every step needs sweeping and water.',
    deeds: ['water', 'sluice'],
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
    asiNumber: 'ASI Royal Centre Model #4',
    title: 'Stone Aqueduct',
    line: 'River water walks over the fields on granite legs.',
    deeds: ['water', 'sluice'],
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
    asiNumber: 'ASI Royal Centre Model #18',
    title: 'Nine-Domed Mosque',
    line: 'Horsemen and brokers from Hormuz pray here, then look for someone who speaks Kannada.',
    deeds: ['translate'],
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
    asiNumber: 'ASI Royal Centre Model #19',
    title: 'Moorish Watchtower',
    line: 'The guards see every caravan first, and understand about half of them.',
    deeds: ['translate'],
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
    asiNumber: 'ASI Valley Model #24 & #26',
    title: 'Zigzag Gateways',
    line: 'No charge, by elephant or by merchant, gets through in a straight line.',
    deeds: [],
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
