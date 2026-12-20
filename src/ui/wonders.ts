import { WONDER_IDS } from '../sim/data.ts';
import type { DeedId, WonderId } from '../sim/data.ts';
import { onLang, overlay } from './i18n.ts';

export { WONDER_IDS };

export interface WonderInfo {
  asiNumber: string;
  title: string;
  /** all the visit panel says by itself; the rest waits in its Read History fold and in the codex */
  line: string;
  /** offered when the monument stands in a district the deed allows */
  deeds: readonly DeedId[];
  category: 'Hydraulic Engineering' | 'Urban Defense' | 'Architectural Fusion' | 'Sacred Urbanism' | 'Imperial Civic Center';
  eraNote: string;
  greatness: string;
  cityPlanning: string;
  culturalConnections: string;
  /** what travellers, inscriptions and excavators tell of this place; legend and doubt are named as such */
  chronicle: string;
}

const EN: Record<WonderId, WonderInfo> = {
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
      'Vijayanagara fused religion, transit, and commerce into one spine: monumental temple streets doubled as shaded public marketplaces supplied by adjacent water tanks (Manmatha Honda).',
    culturalConnections:
      'Synthesizes classic Dravidian Tamil temple tower geometry with Vijayanagara’s signature colossal "Raya Gopuram" proportions.',
    chronicle:
      'An inscription here records that Krishnadevaraya built the pillared hall and renewed the tower to mark his coronation. Worship on this spot is older than the empire, and it did not stop when the city fell in 1565. Virupaksha is still a living temple today.',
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
    chronicle:
      'Legend says the river goddess Pampa did penance on these rocks to win Shiva, and Pampapura carries her name. Prayers rose here before Harihara and Bukka, the first Sangama kings, founded their city in the 1300s. Two giant Ganeshas, each cut from a single boulder, still sit on the slopes.',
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
      'Anchored the northeastern river-port quarter where royal ceremonies met distant caravans.',
    culturalConnections:
      'Associated with composer-saint Purandara Dasa and the synthesis of Kannada, Telugu, and Tamil donors.',
    chronicle:
      'Vitthala is a form of Vishnu much loved in the Maratha country to the north. Tradition places the singer-saint Purandara Dasa in the riverside hall nearby, and every student of Carnatic music still begins with the exercises credited to him. King after king added to the temple, and it may never have been finished.',
  },
  musical_hall: {
    asiNumber: 'ASI Valley Model #21 · Ranga Mandapa',
    title: 'Musical Pillars',
    line: 'Tap the slender pillars and the granite answers in tune.',
    deeds: [],
    category: 'Architectural Fusion',
    eraNote: 'Vitthala Temple Complex · 16th century',
    greatness:
      'Fifty-six slender monolithic granite columns clustered around main piers—tapped gently, they ring at different pitches, often likened to the saptaswara.',
    cityPlanning:
      'Open-sided pillared pavilions doubled as acoustic performance chambers right beside the bustling trade square.',
    culturalConnections:
      'Strike the granite pillars here to tune Pampapura’s ragas across every quarter of the city.',
    chronicle:
      'Each cluster is cut from one block of granite, and its slender shafts ring at different pitches. In 1443 the Persian envoy Abdur Razzak wrote of singers and dancers who filled the royal festival nights. Please do not tap the real pillars: centuries of hands have worn them, and visitors are now kept off them.',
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
      'Paes described gilded pillars and a room lined with ivory; Abdur Razzak recorded tribute from across the Indian Ocean.',
    chronicle:
      'Abdur Razzak wrote in 1443 that the eye had never seen, nor the ear heard of, a city to equal this one. About 1520 Domingo Paes was shown a palace room lined with ivory from floor to ceiling. The timber halls burned when the city was sacked, so only their stone floors remain.',
  },
  palace_pavilion: {
    asiNumber: 'ASI Valley Model #33 & #34',
    title: 'Queen’s Bath',
    line: 'Cool arches around a lotus pool, filled by the canal.',
    deeds: ['water'],
    category: 'Hydraulic Engineering',
    eraNote: 'Adjacent to the Royal Palace Enclosure',
    greatness:
      'A serene Indo-Islamic arched courtyard surrounding a sunken lotus pool fed by gravity-driven stone channels from Kamalapura Tank.',
    cityPlanning:
      'Placed right beside the Palace to provide shaded cooling and royal hospitality amidst the dry Deccan heat.',
    culturalConnections:
      'Fuses Deccan pointed arches and domed cupolas with South Indian temple water-tank engineering.',
    chronicle:
      'The name is a later guess: nobody knows which queen, or king, bathed here. The outside is plain and the inside is all balconies and carved plaster, so the surprise waits behind the door. A small moat fed by its own channel ran round the walls and kept them cool.',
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
      'Vitthala Bazaar runs nearly a kilometre from the temple gate; carvings here show horse traders from abroad.',
    culturalConnections:
      'Blends Chola-inspired courtyard planning with Kalinga/Konark chariot motifs and cosmopolitan trade right on its doorstep.',
    chronicle:
      'It is really a shrine for Garuda, the eagle who carries Vishnu, built in the shape of the wooden temple cars that still roll at festivals. The two elephants were set in front later; parts of the older carved horses can be seen behind them. Today it rides on India’s fifty-rupee note.',
  },
  lotus_mahal: {
    asiNumber: 'ASI Valley Model #45',
    title: 'Lotus Mahal',
    line: 'Cool air moves through the arches. Someone always needs a message carried.',
    deeds: ['errand'],
    category: 'Architectural Fusion',
    eraNote: 'Royal Zenana Enclosure · 15th–16th century',
    greatness:
      'A two-storey cream lime-plaster council pavilion engineered for passive climate cooling: thick walls and open cusped arches channeled breezes across the stone floor during blistering Deccan summers.',
    cityPlanning:
      'Set inside the walled Zenana Enclosure with watchtowers and landscaped courts—demonstrating advanced thermal comfort and civic privacy architecture.',
    culturalConnections:
      'The supreme icon of Vijayanagara syncretism: Deccan Indo-Islamic foliated arches and vaulted bays crowned with nine Dravidian stepped pyramidal temple roofs.',
    chronicle:
      'Nobody recorded its first name; ‘Lotus Mahal’ comes from domes that look like opening buds. Paes noted that no man might enter the women’s quarter, so what travellers tell of life inside is mostly hearsay. Traces of birds and foliage in fine plaster still cling to the arches.',
  },
  elephant_stables: {
    asiNumber: 'ASI Valley Model #47',
    title: 'Elephant Stables',
    line: 'Eleven domes, eleven elephants, and never enough grooms.',
    deeds: ['groom'],
    category: 'Imperial Civic Center',
    eraNote: 'Royal Centre Parade Ground · 15th–16th century',
    greatness:
      'Eleven vast arched chambers housing the ceremonial state elephants, roofed with differing domes mirrored about the centre—smooth domes, fluted ribbed domes, and octagonal stepped vaults.',
    cityPlanning:
      'Positioned right beside the royal parade ground and Guards’ House so imperial processions could muster effortlessly during the nine-night Mahanavami festival.',
    culturalConnections:
      'Designed with Deccan Bahmani / Indo-Islamic dome engineering paired seamlessly with South Indian temple pavilion silhouettes at the center.',
    chronicle:
      'In 1443 Abdur Razzak wrote that the king kept more than a thousand elephants, as tall as hills. He watched them being fed balls of cooked rice and lentils with salt, sugar and butter. Eleven rooms could house only a favoured few, which is why many think these were the ceremonial elephants.',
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
      'Domingo Paes (c. 1520), looking from a hill, thought the city as large as Rome and the best provided in the world.',
    chronicle:
      'About 1520 Paes watched the nine nights of Mahanavami here: wrestlers, fireworks, dancers heavy with gold, and lines of decorated horses and elephants. Fernão Nuniz, writing some fifteen years later, says the great lords paid the king their dues at this feast. The Mysuru Dasara still carries on its memory.',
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
    chronicle:
      'The tank lay forgotten under the soil until archaeologists dug it out in the 1980s. Marks cut into its blocks tell the mason each stone’s row and side, so it was probably shaped elsewhere and put together here. Rows of stone channels around it once carried the water in.',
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
      'Gravity-driven canals transformed a boulder-strewn semi-arid valley into green farmland that helped feed a very large city.',
    culturalConnections:
      'In his own Telugu poem Amuktamalyada, Krishnadevaraya wrote that a king’s wealth grows not by squeezing taxes, but by digging tanks and canals for farmers.',
    chronicle:
      'Paes saw Krishnadevaraya’s new reservoir being dug by some fifteen or twenty thousand people, so many that they looked like ants. Nuniz tells of an earlier king who dammed the river and led its water into the city, and grew rich from the new fields. Canals from that age still water the land around Hampi.',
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
      'Deva Raya II recruited Muslim horsemen and, Ferishta says, set a Quran before his throne so they could bow without breaking their faith.',
    chronicle:
      'In 1439 Ahmad Khan, an officer of Deva Raya II, built a hall elsewhere in the city and gave its merit to his Hindu king. In the 1510s Duarte Barbosa wrote that here every man could live by his own creed, and nobody asked him which it was. Scholars still debate whether this nine-domed hall was a mosque or a reception room.',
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
      'Watchtowers let guards monitor both foreign caravan traffic and internal city security across the boulder valley.',
    culturalConnections:
      'Demonstrates how Vijayanagara adopted the strongest civic and military masonry techniques from neighboring Deccan courts.',
    chronicle:
      'Niccolò de’ Conti, who came about 1420, put the city’s circuit at sixty miles, with walls running up to the hills. In 1443 Abdur Razzak counted seven rings of walls, one inside another. Towers like this one kept watch over the innermost ring, the king’s own.',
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
      'The turn would have broken enemy elephant/cavalry charges in wartime and forced merchant bullock trains into single file during peacetime for orderly Sunka customs inspection.',
    culturalConnections:
      'Bhima’s Gate pairs a South Indian defensive baffle with carved bracket corbels: military engineering meeting imperial style.',
    chronicle:
      'Nuniz wrote that the tolls of one city gate were leased out for twelve thousand gold pieces a year, and that nobody passed without paying what the leaseholders asked. Bhima’s Gate takes its name from a carving of Bhima, the strong man of the Mahabharata.',
  },
  anegundi_bastion: {
    asiNumber: 'ASI Valley Model #53',
    title: 'Anegundi Citadel',
    line: 'The old fort across the river, already ancient when Hampi was young.',
    deeds: [],
    category: 'Urban Defense',
    eraNote: '14th century and earlier · older than the city',
    greatness:
      'A citadel whose ramparts are stitched between natural boulders, so that it is hard to say where the hill ends and the wall begins.',
    cityPlanning:
      'The Tungabhadra was its moat. An army from the north had to pass Anegundi, then the river, before it ever saw the walls of the great city.',
    culturalConnections:
      'Pilgrims know these hills as Kishkindha, the monkey kingdom of the Ramayana, and nearby Anjanadri as the birthplace of Hanuman.',
    chronicle:
      'By tradition the brothers Harihara and Bukka, first kings of the Sangama line, held this bank before they founded Vijayanagara across the river in 1336. Two centuries later Paes wrote that people crossed to it in round boats like baskets, woven of cane and covered with hide. The town never died with the empire: families live inside its old walls today.',
  },
  kamalapura_arch: {
    asiNumber: 'ASI Valley Model #30 & #50',
    title: 'Kamalapura Gatehouse',
    line: 'Every caravan from the south halts here, and every exile leaves this way.',
    deeds: [],
    category: 'Urban Defense',
    eraNote: 'The southern road · 14th–16th century',
    greatness:
      'The southern royal highway entered here, past a suburb of inns, wells and pack bullocks where caravans waited their turn for the bazaars.',
    cityPlanning:
      'Beside it lies Kamalapura Tank, a great reservoir that stored canal water for the palaces and fields. It still holds water.',
    culturalConnections:
      'Kamalapura outlived the empire as a working town, and its museum keeps the great model of the Hampi valley that inspired this game.',
    chronicle:
      'After the defeat at Talikota on 23 January 1565 the court fled south with its treasure, first to Penukonda and in later years to Chandragiri. Two years on, the Venetian Cesare Federici found houses still standing here, but empty. The road is real; this gatehouse is our own, modelled on the gates that survive.',
  },
};

/** Looked up by model id, which may be anything in the city. */
export let WONDERS: Record<string, WonderInfo> = EN;
onLang((kn) => { WONDERS = kn ? overlay(EN, kn.WONDERS) : EN; });
