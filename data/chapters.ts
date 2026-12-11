// content.json lists the 7 chapter names only. The explorer needs a little more,
// so this file adds invented demo detail keyed by those names. Society counts sum
// to the 42 affiliated associations in content.json.
export type ChapterDetail = {
  hubs: string[];
  societies: number;
  highlight: string;
  context: string;
  pin: { x: number; y: number };
};

export const chapterDetails: Record<string, ChapterDetail> = {
  "London & South East": {
    hubs: ["London", "Brighton", "Southampton", "Reading"],
    societies: 12,
    highlight: "Home of Festival Rantau and the network's first kitchen-table meeting in Bloomsbury.",
    context: "Campus societies across the capital plus family associations in Kent and Surrey.",
    pin: { x: 166, y: 246 },
  },
  Midlands: {
    hubs: ["Birmingham", "Nottingham", "Leicester", "Coventry"],
    societies: 7,
    highlight: "Runs the Midlands family programme: weekend kuih classes and Bahasa storytime.",
    context: "One of the first chapters to join in 2006, alongside Manchester and Glasgow.",
    pin: { x: 128, y: 212 },
  },
  "North West": {
    hubs: ["Manchester", "Liverpool", "Lancaster"],
    societies: 6,
    highlight: "The network secretariat sits here, keeping 42 associations in one group chat.",
    context: "Big student population and a long-running Malaysian parents' circle.",
    pin: { x: 108, y: 176 },
  },
  "Yorkshire & North East": {
    hubs: ["Leeds", "Sheffield", "York", "Newcastle"],
    societies: 5,
    highlight: "Arrival Buddy hub: new students are met at Leeds station every September.",
    context: "Student-led societies with a strong mamak-night tradition.",
    pin: { x: 136, y: 160 },
  },
  Scotland: {
    hubs: ["Glasgow", "Edinburgh", "Aberdeen", "Dundee"],
    societies: 5,
    highlight: "Hosts Scotland's community iftars every Ramadan, open to everyone.",
    context: "Stretches from Glasgow to Aberdeen, the network's northernmost point.",
    pin: { x: 100, y: 96 },
  },
  Wales: {
    hubs: ["Cardiff", "Swansea", "Bangor"],
    societies: 3,
    highlight: "Coordinates the volunteer welfare helpline rota from Cardiff.",
    context: "A small, close chapter with many NHS and university staff.",
    pin: { x: 86, y: 230 },
  },
  "South West": {
    hubs: ["Bristol", "Bath", "Exeter", "Plymouth"],
    societies: 4,
    highlight: "Makes sure East Malaysia is on stage: Sarawak and Sabah culture nights.",
    context: "Reaches down to Plymouth, the network's southernmost point.",
    pin: { x: 96, y: 270 },
  },
};
