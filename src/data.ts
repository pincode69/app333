import { Guide, GuideInfo } from "./types";

export const guidesImages: Record<string, any> = {
    "1": require('@assets/images/guides/1.png'),
    "2": require('@assets/images/guides/2.png'),
    "3": require('@assets/images/guides/3.png'),
    "4": require('@assets/images/guides/4.png'),
    "5": require('@assets/images/guides/5.png'),
    "6": require('@assets/images/guides/6.png'),
    "7": require('@assets/images/guides/7.png'),
    "8": require('@assets/images/guides/8.png'),
}

export const guidesList: Guide[] = [
  {
    id: 1,
    title: "Ice Fishing Techniques",
    desc: "Master the essential techniques for winter ice fishing including jigging, deadsticking, and tip-up fishing methods.",
    tags: ["techniques", "jigging", "fishing", "winter"],
    img: "1",
  },
  {
    id: 2,
    title: "Essential Ice Fishing Gear",
    desc: "Learn about the right rods, reels, lines, and tackle for different ice fishing conditions and target species.",
    tags: ["gear", "equipment", "tackle", "rods"],
    img: "2",
  },
  {
    id: 3,
    title: "Perch Fishing Tactics",
    desc: "Discover proven strategies for catching perch through the ice, including location selection and bait presentation.",
    tags: ["perch", "tactics", "species", "fishing"],
    img: "3",
  },
  {
    id: 4,
    title: "Pike & Walleye Strategies",
    desc: "Advanced techniques for targeting larger predators like pike and walleye during winter months.",
    tags: ["pike", "walleye", "predators", "techniques"],
    img: "4",
  },
  {
    id: 5,
    title: "Ice Safety & Thickness",
    desc: "Critical information on how to assess ice safety, measure thickness, and recognize dangerous conditions.",
    tags: ["safety", "ice", "thickness", "danger"],
    img: "5",
  },
  {
    id: 6,
    title: "Bait Selection & Presentation",
    desc: "Choose the right baits and lures for winter conditions and learn proper presentation techniques.",
    tags: ["bait", "lures", "presentation", "winter"],
    img: "6",
  },
  {
    id: 7,
    title: "Reading Fish Behavior in Winter",
    desc: "Understand how fish behave under ice, their feeding patterns, and how to adapt your approach accordingly.",
    tags: ["behavior", "fish", "winter", "patterns"],
    img: "7",
  },
  {
    id: 8,
    title: "Ice Auger & Hole Drilling",
    desc: "Master the art of drilling holes efficiently and safely, including auger selection and maintenance tips.",
    tags: ["auger", "drilling", "holes", "equipment"],
    img: "8",
  },
];

export const guideInfo: GuideInfo[] = [
  {
    guideID: 1,
    text: [
      "Ice fishing requires specific techniques adapted to cold water conditions. Jigging is the most popular method, involving rhythmic up-and-down movements of your lure to attract fish. Start with small, subtle movements and gradually increase intensity if fish aren't responding.",
      "Deadsticking involves leaving your rod stationary with live bait, perfect for less active fish. Tip-ups allow you to fish multiple holes simultaneously, using flags to signal when a fish takes the bait. Experiment with different techniques based on fish activity levels and weather conditions.",
    ],
  },
  {
    guideID: 2,
    text: [
      "Your ice fishing rod should be shorter (24-36 inches) and more sensitive than open-water rods. Ultralight to medium-light power works best for most species. Pair with a small spinning reel with smooth drag.",
      "Use monofilament or fluorocarbon line rated for cold temperatures. Line diameter matters more than strength in clear water. For lures, carry a variety of jigs, spoons, and small crankbaits. Don't forget an ice auger, sled for transport, and a portable shelter for extended sessions.",
    ],
  },
  {
    guideID: 3,
    text: [
      "Perch are schooling fish, so finding one usually means finding many. Look for them in 10-30 feet of water near drop-offs, weed edges, or structure. They prefer smaller baits like wax worms, minnows, or small jigs.",
      "Perch are most active during early morning and late afternoon. Use light tackle and subtle jigging motions. If you catch one, stay in that area and work the hole thoroughly. Perch often suspend at specific depths, so adjust your presentation until you find the right level.",
    ],
  },
  {
    guideID: 4,
    text: [
      "Pike and walleye require larger baits and more aggressive presentations. Use tip-ups with large minnows for pike, or jig with larger spoons and jigs. These predators often patrol weed edges and drop-offs.",
      "Walleye are most active during low-light periods (dawn, dusk, and night). Use glow-in-the-dark lures and fish near bottom structure. Pike prefer larger baits and can be caught throughout the day. Always use a wire leader when targeting pike to prevent bite-offs.",
    ],
  },
  {
    guideID: 5,
    text: [
      "Ice thickness is critical for safety. Minimum safe thickness is 4 inches for walking, 5-7 inches for snowmobiles, and 8-12 inches for small vehicles. Always check ice thickness regularly as you move across the lake.",
      "Clear, hard ice is strongest. White or cloudy ice contains air bubbles and is weaker. Avoid areas with cracks, flowing water, or pressure ridges. Test ice with an auger every few steps in unfamiliar areas. Never fish alone, and always inform someone of your location and expected return time.",
    ],
  },
  {
    guideID: 6,
    text: [
      "Live bait is highly effective in winter. Minnows, wax worms, and maggots are top choices. Keep minnows alive in an aerated bucket. For artificial lures, small jigs (1/16 to 1/8 oz) in bright colors work well in stained water, while natural colors excel in clear water.",
      "Presentation is key. Fish are less active in cold water, so slower, more deliberate movements often work better. Let your bait sit motionless for extended periods, then give it subtle twitches. Match your bait size to the fish you're targeting - smaller baits for panfish, larger for predators.",
    ],
  },
  {
    guideID: 7,
    text: [
      "Fish metabolism slows significantly in cold water, making them less active and requiring less food. They conserve energy by moving less and feeding less frequently. This means you need to be more patient and present your bait where fish are likely to be.",
      "Fish often school tightly in winter, so finding the right location is crucial. They prefer areas with structure, current, or oxygen-rich water. Fish may suspend at specific depths rather than hugging the bottom. Use a fish finder or depth sounder to locate schools, then adjust your presentation to their depth.",
    ],
  },
  {
    guideID: 8,
    text: [
      "Hand augers are lightweight and quiet but require more effort. Power augers are faster but heavier and noisier. Choose based on ice thickness and your physical ability. For ice up to 12 inches, a hand auger works well.",
      "Drill holes at a slight angle to prevent water from freezing them shut. Space holes 5-10 feet apart when searching for fish. Clear slush from holes immediately after drilling. Keep your auger blades sharp - dull blades make drilling difficult and dangerous. Always carry a backup method for hole drilling in case of equipment failure.",
    ],
  },
];
