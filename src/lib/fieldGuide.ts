export type GuideCategory = "station" | "vehicle" | "geology" | "organism";

export interface FieldGuideEntry {
  id: string;
  name: string;
  category: GuideCategory;
  depth: string;
  habitat: string;
  description: string;
  fact: string;
  fictional?: boolean;
}

export const FIELD_GUIDE: FieldGuideEntry[] = [
  {
    id: "station",
    name: "Aegis Research Station",
    category: "station",
    depth: "3,760 m",
    habitat: "Basalt shelf above the rift floor",
    description: "A modular deep-sea outpost that anchors the expedition. Its pressure-rated modules support mapping, sampling and long-duration observation of the trench ecosystem.",
    fact: "The station's amber exterior lamps are tuned to preserve contrast in sediment-heavy water while reducing glare on viewport glass.",
  },
  {
    id: "submersible",
    name: "Pelagic-7 Submersible",
    category: "vehicle",
    depth: "3,600 - 4,200 m",
    habitat: "Piloted transit corridor",
    description: "A crewed research submersible built for close inspection of vent fields and biological communities. It carries manipulator arms, forward lights and a resilient pressure hull.",
    fact: "Its thruster layout allows slow, stable hovering so researchers can observe fragile organisms without disturbing them.",
  },
  {
    id: "drone",
    name: "Kelpfin Scout Drone",
    category: "vehicle",
    depth: "3,780 m",
    habitat: "Station perimeter and vent approach",
    description: "A compact remotely operated drone used for reconnaissance and scale reference around the station and vent plumes.",
    fact: "The drone's twin beams can sweep narrow crevices that the main submersible cannot safely enter.",
  },
  {
    id: "vent",
    name: "Cinder Spire Vent",
    category: "geology",
    depth: "3,820 m",
    habitat: "Active hydrothermal rift",
    description: "A volcanic chimney venting superheated, mineral-rich fluid into near-freezing seawater. The rapid cooling forms dark plume particles and chimney deposits.",
    fact: "Hydrothermal vents can support dense ecosystems powered by chemosynthesis rather than sunlight.",
  },
  {
    id: "trench-wall",
    name: "Hadral Fracture Wall",
    category: "geology",
    depth: "3,500 - 4,100 m",
    habitat: "Trench margin",
    description: "A fractured basalt wall carved by tectonic stress and sediment flows. Its shelves and crevices provide shelter for slow-growing deep-sea life.",
    fact: "Layered rock faces in trenches can preserve a visible record of volcanic and tectonic activity over long timescales.",
  },
  {
    id: "jellyfish",
    name: "Halo Comb Jelly",
    category: "organism",
    depth: "3,650 - 3,900 m",
    habitat: "Midwater above vent field",
    description: "A translucent drifting jelly with a pulsing cyan bell and trailing filaments. Its glow shifts gently as it moves with the current.",
    fact: "Many deep-sea jellies produce bioluminescence for defense, communication or confusion of predators.",
  },
  {
    id: "siphonophore",
    name: "Aurora Siphonophore",
    category: "organism",
    depth: "3,700 - 4,000 m",
    habitat: "Open water column",
    description: "A long, colonial organism composed of many specialized units. Its violet-tinted lights ripple along its body as it drifts.",
    fact: "Siphonophores are colonies where individual zooids perform different roles like swimming, feeding or reproduction.",
    fictional: true,
  },
  {
    id: "tube-worms",
    name: "Vent Tube Worm Cluster",
    category: "organism",
    depth: "3,810 - 3,830 m",
    habitat: "Hydrothermal vent margins",
    description: "Dense clusters of tube worms anchored near the vent, feeding through symbiotic bacteria that process chemicals from the plume.",
    fact: "Giant tube worms near real hydrothermal vents can survive without sunlight by relying on chemosynthetic bacteria.",
  },
  {
    id: "shrimp",
    name: "Ventglass Shrimp",
    category: "organism",
    depth: "3,780 - 3,840 m",
    habitat: "Vent plume margins",
    description: "Small translucent shrimp that gather near mineral-rich plume boundaries, feeding on microbial films and suspended particles.",
    fact: "Some real vent shrimp species host bacteria on specialized organs and can sense faint thermal gradients near vents.",
  },
  {
    id: "coral-garden",
    name: "Abyssal Coral and Sponges",
    category: "organism",
    depth: "3,700 - 3,950 m",
    habitat: "Rock shelves and sediment ridges",
    description: "Slow-growing coral branches and sponge mounds anchored to exposed rock. Their shapes create shelter for smaller drifting life.",
    fact: "Deep-sea corals can live for centuries, building habitat structure in places where sunlight never reaches.",
  },
  {
    id: "leviathan",
    name: "Pelagic Leviathan",
    category: "organism",
    depth: "4,000+ m (distant silhouette)",
    habitat: "Far trench basin",
    description: "A monumental, slow-moving deep-sea creature glimpsed only as a distant silhouette. Its presence suggests the trench supports life far larger than the station can survey up close.",
    fact: "This is a speculative species created for the expedition narrative and is not a documented real-world discovery.",
    fictional: true,
  },
];

export const GUIDE_BY_ID = Object.fromEntries(FIELD_GUIDE.map((e) => [e.id, e])) as Record<string, FieldGuideEntry>;
