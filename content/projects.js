/**
 * Every project on the site, in the order the carousel shows them.
 *
 *   name     what the carousel and list show (keep it short)
 *   title    the longer title on the project page, if different
 *   medium   the label on the right of the carousel
 *   facts    small lines beside the text
 *   text     one entry per paragraph
 *   links    optional [{ label, href }]
 *   rows     the media, top to bottom. Items in one row sit side by side.
 *            image:   { src, w, h, alt }
 *            video:   { video, w, h, alt, sound }   sound: true adds a sound button
 *            youtube: { youtube: "video id", alt }
 *
 * The carousel picture for each project is public/cards/<slug>.webp (3:2).
 * Media lives in public/work/<slug>/.
 */
export const PROJECTS = [
  {
    slug: "hoem",
    name: "HOEM",
    title: "A Visual History of Electronic Music",
    medium: "Interactive Web",
    facts: ["HTML, CSS, JavaScript", "p5.js"],
    text: [
      "What does sound look like?",
      "This project explores the evolution of electronic music, from early tape experiments and musique concrète to Acid House and beyond.",
      "Each era is transformed into a series of real-time interactive visualizers. Sound becomes motion through frequency, rhythm, and amplitude, creating visuals that range from geometric forms to immersive environments.",
      "Built entirely on the web using HTML, CSS, JavaScript, and p5.js, the project uses real-time audio analysis to turn electronic music into a visual experience.",
    ],
    links: [
      {
        label: "View full project",
        href: "https://sabwayyna.github.io/A-Visual-History-of-Electronic-Music/index.html",
      },
    ],
    rows: [
      [{ video: "main", w: 2318, h: 1440, sound: true, alt: "Tall white bars rising and falling with the music on black" }],
      [
        { video: "homepage", w: 1138, h: 684, alt: "Homepage list of artists and tracks by year" },
        { video: "index", w: 1196, h: 748, alt: "Homepage list with a shape forming behind it" },
      ],
      [{ src: "opn.webp", w: 2000, h: 1278, alt: "Dense vertical white lines forming an arch" }],
      [
        { video: "eye", w: 1196, h: 748, alt: "Particles orbiting a dark circle like an iris" },
        { video: "squares", w: 1148, h: 718, alt: "White squares scattering across black" },
      ],
      [
        { src: "shapes.webp", w: 2000, h: 1299, alt: "Fine lines, circles and triangles layered in white on black" },
        { video: "phone", w: 796, h: 1112, alt: "A visualizer running on a phone" },
      ],
    ],
  },
  {
    slug: "silent-vigil",
    name: "Silent Vigil",
    title: "The Silent Vigil",
    medium: "Motion Poster",
    facts: ["After Effects", "Responsive web", "HTML, CSS, JavaScript"],
    text: [
      "This motion graphic poster captures the relentless pursuit of immortality through a single, turning Chinese character: 永 (forever). In its continuous motion, the character embodies Emperor Qin’s vision—an army of terracotta warriors standing in eternal vigilance, bound to him beyond death. The stark transformation of the glyph reflects the weight of permanence, ambition, and the unyielding desire to transcend time.",
    ],
    rows: [
      [{ video: "book", w: 960, h: 688, alt: "The Silent Vigil book, its pages turning on a black table" }],
      [
        { video: "poster-1", w: 1080, h: 1666, alt: "The Silent Vigil poster built from a field of small dots" },
        { video: "poster-2", w: 720, h: 1112, alt: "The Silent Vigil poster with a turning white character" },
        { video: "poster-3", w: 720, h: 1112, alt: "The Silent Vigil poster with rippling vertical white lines" },
      ],
      [{ video: "title", w: 1160, h: 720, alt: "Title sequence with terracotta warriors inside the letters" }],
      [{ video: "website", w: 1322, h: 720, alt: "The exhibition website on a laptop" }],
    ],
  },
  {
    slug: "nexus-showcase",
    name: "Nexus Showcase",
    title: "S.O.B.’s NEXUS Artist Visuals",
    medium: "Stage Visuals",
    facts: ["S.O.B.’s, New York City", "Five 5-second visuals"],
    text: [
      "Five graphics created for Nexus at S.O.B.’s NYC. Each piece is a 5-second visual designed to reflect the unique aesthetic and sound of the featured artists.",
      "Huge thanks to @liqiiwong for curating the showcase, and congratulations to all the performers.",
    ],
    rows: [
      [{ video: "kin-pakso", w: 1920, h: 1080, alt: "KIN PAKSO in glitching white type on the club’s screens" }],
      [
        { src: "crowd.webp", w: 2000, h: 1433, alt: "The crowd in blue light facing the stage" },
        { src: "red.webp", w: 1351, h: 1986, alt: "The crowd in red light" },
      ],
      [{ src: "stage-1.webp", w: 2000, h: 1500, alt: "ERIKA PRIHADI on two screens above the stage" }],
      [{ video: "screens", w: 1920, h: 1080, alt: "Abstract grey visuals across two screens" }],
      [{ src: "stage-2.webp", w: 2000, h: 1500, alt: "Angular white lettering glowing on the club’s screens" }],
    ],
  },
  {
    slug: "fever-in-the-hills",
    name: "Fever in the Hills",
    medium: "Book Design",
    facts: ["Book design", "34 pages"],
    text: [
      "34 page book documenting the 1894 Hong Kong plague.",
      "The deadly disease devastated Hong Kong society for three decades, from 1894 to 1923, infecting 21,867 people and killing 20,489, with a mortality rate of 93.7% (Choa, 1993: 129).",
    ],
    rows: [[{ video: "main", w: 960, h: 720, alt: "Pages of the book turning on a dark table" }]],
  },
  {
    slug: "celestial-currents",
    name: "Celestial Currents",
    medium: "Simulation",
    facts: ["Image to particles simulation", "TouchDesigner", "After Effects"],
    text: [
      "This animation reimagines my grandfather’s painting as a living, shifting world. By deconstructing its textures, I transform brushstrokes into motion, blurring the line between memory and exploration.",
      "Exhibited at The New School, it turns a single canvas into an evolving, immersive experience.",
    ],
    links: [
      { label: "Watch the full animation", href: "https://youtu.be/l8iFv6XYPjg" },
      { label: "See the exhibition", href: "https://youtu.be/04wWqq7vH8Q" },
    ],
    rows: [
      [{ video: "sim-3", w: 1936, h: 1080, alt: "Coloured particles drifting like a nebula" }],
      [
        { video: "sim-1", w: 1936, h: 1080, alt: "White threads of particles on black" },
        { video: "sim-2", w: 1936, h: 1080, alt: "Blue particle strokes gathering and thinning" },
      ],
      [{ video: "poster", w: 1080, h: 1920, alt: "Animated poster for Li Xuan, Celestial Currents, an immersive experience" }],
    ],
  },
  {
    slug: "fossil",
    name: "Fossil",
    medium: "Illustration",
    facts: ["Graphite", "Digital coloring", "2021", "40” × 51”"],
    text: [
      "A surreal depiction of humanity’s fractured existence in the Anthropocene, this piece blends graphite and digital manipulation to illustrate the collision of organic decay and technological intervention. A skeletal torso looms over a fractured landscape, its form dissected by beams of energy, symbols of industrial progress, environmental destruction, and the irreversible mark of human influence. The ghostly hand reaching into the void reflects a species grasping for control in a world it has reshaped, yet cannot fully command.",
    ],
    rows: [[{ src: "fossil.webp", w: 2000, h: 2463, alt: "A skeletal torso crossed by blue beams, with a pale hand reaching below" }]],
  },
  {
    slug: "pointcloud-mediapipe",
    name: "Pointcloud Mediapipe",
    medium: "Installation",
    facts: ["Hand tracking installation", "TouchDesigner", "MediaPipe"],
    text: [
      "PLY point cloud scans + MediaPipe tracking in TouchDesigner.",
      "Thank you Professor Crystal Jowperson for all her support!",
    ],
    rows: [[{ video: "main", w: 1920, h: 1080, sound: true, alt: "A projected figure made of points, moving with a hand in front of it" }]],
  },
  {
    slug: "flesh-fear-fascination",
    name: "Flesh, Fear, Fascination",
    title: "Flesh, Fear, and Fascination",
    medium: "Book Design",
    facts: ["8.27” × 11.69”", "March 2024"],
    text: [
      "My fascination with human history and anthropology draws me to the often-overlooked, taboo aspects of society. Cannibalism, steeped in mystery and horror, reveals the extremes of human survival and cultural practice. Through this work, I explore the historical and ritualistic contexts that have shaped these practices, uncovering the deeper complexities of human behavior across time and place.",
    ],
    rows: [[{ video: "main", w: 1440, h: 1080, alt: "Spreads of the book, one after another" }]],
  },
  {
    slug: "motley-crew",
    name: "Motley Crew",
    title: "Motley Crew Lyrical Video",
    medium: "Lyric Video",
    facts: ["After Effects", "Photoshop", "Hand-drawn for texture"],
    text: [
      "I crafted a lyrical video for “Motley Crew” by Post Malone, blending intense textures, glitches, and distortion. The text flows with raw, untamed energy, reflecting the bold and unpredictable spirit of the track.",
    ],
    rows: [[{ youtube: "MKwv_NlvOkE", alt: "Motley Crew lyric video" }]],
  },
  {
    slug: "minerale",
    name: "Minérale",
    title: "Design Experimentation with Minérale Typeface",
    medium: "Typography",
    facts: ["Digital", "2023"],
    text: [
      "A study in typographic exploration using Minérale, a typeface by Thomas Huot-Marchand. This project experiments with the structural nuances and visual rhythm of the typeface.",
    ],
    rows: [
      [{ src: "0.webp", w: 2000, h: 1125, alt: "MINÉRALE in white on deep blue" }],
      [
        { src: "1.webp", w: 2000, h: 1125, alt: "Designed by Thomas Huot-Marchand, beside a seated man reading" },
        { src: "4.webp", w: 2000, h: 1125, alt: "Overlapping letter Gs in blue, orange and yellow" },
      ],
      [{ src: "2.webp", w: 2000, h: 1125, alt: "The names of the typeface’s weights set in white on blue" }],
      [
        { src: "3.webp", w: 2000, h: 1125, alt: "The anatomy of Minérale, with letters measured and labelled" },
        { src: "5.webp", w: 2000, h: 1125, alt: "Blue and white triangles cut from the letterforms" },
      ],
    ],
  },
  {
    slug: "multiverse",
    name: "Multiverse",
    title: "Multiverse (Grain Exploration)",
    medium: "Animation",
    facts: ["All graphics made in After Effects", "October 2024"],
    text: [
      "In this animation, I build a universe of shifting shapes, heavy grain, and stark contrast. The motion, rough and stop-motion-like, gives a tactile, almost decaying feel. It’s less about place and more about sensation—drifting through a cosmos both vast and strangely intimate, like a flickering dream.",
    ],
    rows: [
      [{ youtube: "JgMD9j2IobA", alt: "Multiverse animation" }],
      [{ src: "1.webp", w: 2000, h: 1112, alt: "A glowing doorway inside rippling lines" }],
      [
        { src: "2.webp", w: 2000, h: 1112, alt: "A small figure floating over a dark curved horizon" },
        { src: "3.webp", w: 2000, h: 1112, alt: "A grainy planet with rings, seen close" },
      ],
    ],
  },
  {
    slug: "pigeon",
    name: "Pigeon",
    title: "Experimental Collection",
    medium: "Web Design",
    facts: ["HTML, CSS, JavaScript", "2024"],
    text: [
      "This experimental web project documents fleeting moments of city life through my video collection. Using CSS, HTML, and JavaScript, the site curates and presents short clips captured across New York, exploring patterns, movement, and interactions within the urban landscape.",
    ],
    rows: [[{ video: "main", w: 1322, h: 720, alt: "The website on a laptop: a list of dated clips, then one playing" }]],
  },
  {
    slug: "experimental",
    name: "Experimental",
    title: "Experimental Film and Audio",
    medium: "Film and Audio",
    facts: ["After Effects", "2025"],
    text: [
      "My first experience creating audio and sound effects, and experimenting with abstract animation synchronized to music.",
    ],
    rows: [[{ youtube: "KyL292OhRT4", alt: "Experimental film" }]],
  },
];
