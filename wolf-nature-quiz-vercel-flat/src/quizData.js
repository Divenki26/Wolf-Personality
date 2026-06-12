export const ARCHETYPE_ORDER = [
  "scout",
  "tracker",
  "striker",
  "trailmaker",
  "sentinel",
  "packweaver",
  "ridgewalker",
  "fang",
]

export const ANSWER_LETTERS = ["A", "B", "C", "D", "E", "F", "G", "H"]

export const ARCHETYPES = {
  scout: {
    name: "Scout",
    code: "SC",
    description:
      "You sense shifts early and notice what may be emerging before others do.",
    strengths: "Alert, curious, future-sensing.",
    weaknesses: "Can become scattered or under-grounded.",
    thrivesIn: "Exploratory, changing, early-stage environments.",
    image: "/archetypes/scout.png",
  },
  tracker: {
    name: "Tracker",
    code: "TR",
    description:
      "You want to understand what is really happening beneath the surface.",
    strengths: "Depth, diagnosis, synthesis.",
    weaknesses: "Can over-analyze or delay movement.",
    thrivesIn: "Complex, layered, research-rich environments.",
    image: "/archetypes/tracker.png",
  },
  striker: {
    name: "Striker",
    code: "ST",
    description:
      "You convert uncertainty into movement and help things progress.",
    strengths: "Momentum, decisiveness, action.",
    weaknesses: "Can rush or narrow too early.",
    thrivesIn: "Fast-moving, execution-heavy environments.",
    image: "/archetypes/striker.png",
  },
  trailmaker: {
    name: "Trailmaker",
    code: "TM",
    description: "You create paths where no obvious path exists.",
    strengths: "Invention, reframing, adaptability.",
    weaknesses: "Can reinvent too often.",
    thrivesIn: "Zero-to-one, undefined, changing environments.",
    image: "/archetypes/trailmaker.png",
  },
  sentinel: {
    name: "Sentinel",
    code: "SE",
    description:
      "You protect integrity, trust, and what must not be weakened.",
    strengths: "Care, steadiness, quality protection.",
    weaknesses: "Can resist change.",
    thrivesIn: "Trust-based and quality-focused environments.",
    image: "/archetypes/sentinel.png",
  },
  packweaver: {
    name: "Packweaver",
    code: "PW",
    description: "You help people align, connect, and move together.",
    strengths: "Alignment, collaboration, connection.",
    weaknesses: "Can prioritize harmony over clarity.",
    thrivesIn: "Team-oriented environments.",
    image: "/archetypes/packweaver.png",
  },
  ridgewalker: {
    name: "Ridgewalker",
    code: "RW",
    description:
      "You zoom out, see the wider system, and think in longer arcs.",
    strengths: "Perspective, resilience, long-range thinking.",
    weaknesses: "Can become detached.",
    thrivesIn: "Strategic and ambiguous environments.",
    image: "/archetypes/ridgewalker.png",
  },
  fang: {
    name: "Fang",
    code: "FG",
    description:
      "You sharpen the work by challenging weak logic and soft assumptions.",
    strengths: "Precision, critique, truth-testing.",
    weaknesses: "Can become overly critical.",
    thrivesIn: "High-standards and decision-making environments.",
    image: "/archetypes/fang.png",
  },
}

export const QUESTIONS = [
  {
    question: "When a project becomes messy, what do you do first?",
    answers: [
      "Notice what may be changing beneath the surface",
      "Look for the deeper pattern causing the mess",
      "Push the group toward a decision",
      "Suggest a different path entirely",
      "Identify what must not be compromised",
      "Reconnect the people drifting apart",
      "Zoom out and examine the wider system",
      "Challenge the assumptions everyone is using",
    ],
  },
  {
    question: "What frustrates you fastest?",
    answers: [
      "Important shifts are happening and nobody notices",
      "People solve symptoms instead of the real issue",
      "Too much discussion and not enough movement",
      "Old structures are forced onto a new problem",
      "Something important is being compromised too casually",
      "People are talking past each other",
      "Decisions are being made too narrowly",
      "Weak logic is being accepted too easily",
    ],
  },
  {
    question: "What do people most often rely on you for?",
    answers: [
      "Spotting what others have not yet seen",
      "Understanding what is really going on",
      "Creating momentum",
      "Finding a way through when none is obvious",
      "Protecting what should not be weakened",
      "Helping people move together",
      "Seeing the broader terrain",
      "Calling out weak reasoning",
    ],
  },
  {
    question: "A solution is already proposed. Your first instinct is to:",
    answers: [
      "Check whether something more important may be emerging around it",
      "Understand the root issue before judging it",
      "See whether the team can move rather than reopen everything",
      "Ask whether the whole framing needs to change",
      "Check what trust or quality risks it introduces",
      "Check whether people are actually aligned on the problem",
      "See how it fits into the wider system",
      "Test whether the reasoning behind it really holds",
    ],
  },
  {
    question: "Which compromise is hardest for you to tolerate?",
    answers: [
      "Closing too early and losing possibility",
      "Acting without enough understanding",
      "Reflection with no movement",
      "Staying loyal to a structure that no longer fits",
      "Sacrificing integrity for convenience",
      "Letting misalignment grow",
      "Ignoring long-term consequences",
      "Letting soft claims go unchallenged",
    ],
  },
  {
    question: "In group work, what role do you keep becoming?",
    answers: [
      "The one sensing shifts early",
      "The one tracing the real pattern",
      "The one making things move",
      "The one creating a fresh route",
      "The one holding the line on what matters",
      "The one reconnecting the room",
      "The one widening the frame",
      "The one sharpening the thinking",
    ],
  },
  {
    question:
      "If you were absent from a project, what would most likely be missing?",
    answers: [
      "Early sensing",
      "Depth of understanding",
      "Momentum",
      "Inventive route-making",
      "Integrity and continuity",
      "Connection across people",
      "Systems perspective",
      "Rigor in thought",
    ],
  },
  {
    question: "What kind of risk worries you most?",
    answers: [
      "Missing what is emerging until too late",
      "Building on shallow understanding",
      "Losing momentum and stalling",
      "Getting trapped in an outdated frame",
      "Eroding trust or coherence",
      "Breakdown between key people",
      "Damaging the larger system while solving the local problem",
      "Moving ahead on untested reasoning",
    ],
  },
  {
    question: "When entering very new territory, what feels most natural?",
    answers: [
      "Sensing where things may be heading",
      "Studying it until the underlying pattern becomes clearer",
      "Moving with a workable direction early",
      "Creating a path from scratch",
      "Defining the principles that cannot be broken",
      "Building shared understanding first",
      "Mapping the larger forces and implications",
      "Stress-testing assumptions before commitment",
    ],
  },
  {
    question: "Under pressure, what are you most likely to overdo?",
    answers: [
      "Chase too many possible signals",
      "Keep digging when movement is needed",
      "Rush the group forward",
      "Reinvent when refinement was enough",
      "Hold too tightly to what should be protected",
      "Try too hard to keep everyone together",
      "Stay too abstract or high-level",
      "Become too sharp in critique",
    ],
  },
  {
    question: "When a team gets stuck, what do you most naturally bring?",
    answers: [
      "A sense of possibility",
      "A clearer understanding of the real issue",
      "Forward motion",
      "A new route",
      "Protection against harmful compromise",
      "Better alignment",
      "A wider framing of the terrain",
      "Sharper critique",
    ],
  },
  {
    question: "Which statement feels most true of you?",
    answers: [
      "I often sense change early",
      "I need to understand what lies underneath",
      "I want things to move",
      "I create paths when none exist",
      "I protect what matters from erosion",
      "I help people come together around the work",
      "I see the larger system and longer arc",
      "I sharpen things by challenging them",
    ],
  },
]

export function calculateResult(answers) {
  const scores = Object.fromEntries(
    ARCHETYPE_ORDER.map((archetype) => [archetype, 0]),
  )

  answers.forEach((answer) => {
    if (answer && scores[answer] !== undefined) {
      scores[answer] += 1
    }
  })

  const highestScore = Math.max(...Object.values(scores))
  const tiedArchetypes = ARCHETYPE_ORDER.filter(
    (archetype) => scores[archetype] === highestScore,
  )

  // The final occurrence is when an archetype reaches its final tied score.
  const winner = tiedArchetypes.reduce((earliest, archetype) =>
    answers.lastIndexOf(archetype) < answers.lastIndexOf(earliest)
      ? archetype
      : earliest,
  )

  return { winner, scores }
}
