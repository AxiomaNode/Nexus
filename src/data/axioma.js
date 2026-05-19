export const axiomaDoctrine = [
  "Axioma is a diagnostic learning loop, not a quiz bank and not a generic AI wrapper.",
  "The next useful work is content and translation QA, not feature expansion.",
  "Every topic should diagnose reasoning gaps, teach the exact weakness, give targeted practice, verify mastery, and update progress.",
  "The research signal is promising but early. Do not overclaim effectiveness before real non-friend student testing.",
];

export const axiomaLaunchGroups = [
  {
    id: "must",
    title: "Must fix before launch",
    items: [
      "Finish bilingual cleanup for functions, quadratics, and systems templates.",
      "Run manual diagnostics, practice, and mastery flow for every MVP topic.",
      "Fix unnatural Uzbek wording, hint leaks, duplicate options, and arguable answers.",
      "Make onboarding and next best action clear enough for a weak student.",
      "Keep positioning honest: early pilot signal, not proof of outcomes.",
    ],
  },
  {
    id: "quick",
    title: "Should fix if quick",
    items: [
      "Improve first lesson feeling for quadratics.",
      "Add small visual/procedure clarity to theory sections where steps feel skipped.",
      "Polish progress map before/after wording.",
      "Improve reward moment when a gap closes.",
    ],
  },
  {
    id: "later",
    title: "Can wait after MVP",
    items: [
      "Teacher dashboard.",
      "Payments.",
      "Many new topics.",
      "Russian localization.",
      "Bigger AI tutor layer.",
    ],
  },
];

export const initialAxiomaTasks = [
  {
    id: "seed-functions-template-qa",
    title: "Functions and graphs: full template QA",
    lane: "must",
    type: "Content QA",
    priority: "high",
    status: "todo",
    deadline: "",
    notes:
      "Check English leaks in Uzbek mode, duplicate options, graph endpoint wording, hint leaks, and transfer fairness.",
  },
  {
    id: "seed-quadratics-first-lesson",
    title: "Quadratics: improve first lesson clarity",
    lane: "must",
    type: "Theory",
    priority: "high",
    status: "todo",
    deadline: "",
    notes:
      "Make the entry feel like grade 7-10 support: careful steps, not college theory.",
  },
  {
    id: "seed-systems-manual-run",
    title: "Systems: manual run through diagnostic/practice/mastery",
    lane: "must",
    type: "Manual QA",
    priority: "high",
    status: "todo",
    deadline: "",
    notes:
      "Act like a real student. Confirm exact weakness, theory recommendation, targeted practice, mastery, and profile update.",
  },
  {
    id: "seed-uzbek-naturalness",
    title: "Uzbek naturalness pass with student-level wording",
    lane: "must",
    type: "Translation",
    priority: "high",
    status: "todo",
    deadline: "",
    notes:
      "Avoid English-style phrases. Keep math terms accurate and understandable for normal students.",
  },
  {
    id: "seed-demo-positioning",
    title: "Demo positioning: honest research signal",
    lane: "quick",
    type: "Presentation",
    priority: "medium",
    status: "todo",
    deadline: "",
    notes:
      "Say pilot with around 50 eighth-grade students is an early signal, not proof.",
  },
  {
    id: "seed-no-feature-expansion",
    title: "Do not add new features before MVP cleanup",
    lane: "later",
    type: "Scope control",
    priority: "medium",
    status: "done",
    deadline: "",
    notes:
      "Features can wait. Student trust depends on content, translation, and loop reliability.",
  },
];
