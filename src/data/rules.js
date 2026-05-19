export const honestyOptions = [
  {
    value: "no",
    label: "No",
    rule: "The issue basically did not happen. Small normal imperfections are fine, but there was no meaningful damage to the category.",
    scoreEffect: "No automatic penalty.",
  },
  {
    value: "little",
    label: "A little",
    rule: "It happened, but stayed limited. It should be visible in the score, but it did not control the whole day.",
    scoreEffect: "Usually minus 1 point. A score above 8 needs a clear reason.",
  },
  {
    value: "yes",
    label: "Yes",
    rule: "It clearly happened and affected the day. Do not hide it behind a nice score.",
    scoreEffect: "Usually minus 2 or 3 points. Most categories should be capped at 6.",
  },
];

export const moodOptions = [
  { value: "good", label: "Good" },
  { value: "steady", label: "Steady" },
  { value: "tired", label: "Tired" },
  { value: "stressed", label: "Stressed" },
  { value: "angry", label: "Angry" },
];

export const ratingRules = [
  {
    id: "sleep",
    name: "Sleep quality",
    when: "Morning",
    field: "sleepQuality",
    issueField: "sleepIssue",
    issueLabel: "Bad bedtime or sleep damage",
    why: "Sleep is rated in the morning because it describes last night, not the whole day.",
    scale: [
      "1-2: Very bad sleep. Too short, broken, or woke up destroyed.",
      "3-4: Poor. Functioning, but clearly tired.",
      "5-6: Acceptable. Not good, not terrible.",
      "7-8: Good. Enough sleep and decent recovery.",
      "9-10: Excellent. Woke up rested and ready without needing rescue.",
    ],
    penalties: [
      "-2 if phone, gaming, or scrolling ruined bedtime.",
      "-2 if soda or caffeine late at night clearly damaged sleep.",
      "-1 if bedtime was late without a serious reason.",
      "-1 if he woke up tired even after enough hours.",
    ],
    issueExamples: {
      no: "Went to bed reasonably, no obvious self-sabotage.",
      little: "Slept a bit late or had a short distraction, but recovered.",
      yes: "Stayed up scrolling, gaming, drinking soda, or ignored bedtime badly.",
    },
  },
  {
    id: "energy",
    name: "Energy",
    when: "Evening",
    field: "energy",
    issueField: "energyIssue",
    issueLabel: "Energy leak",
    why: "Energy is rated in the evening because the useful question is how functional he was across the day.",
    scale: [
      "1-2: Could barely function.",
      "3-4: Low energy most of the day.",
      "5-6: Normal usable energy.",
      "7-8: Strong, steady energy.",
      "9-10: Very high energy without being chaotic.",
    ],
    penalties: [
      "-2 if soda or junk caused a crash.",
      "-1 if water was clearly too low.",
      "-1 if sleep was bad and he did nothing to protect energy.",
      "-1 if useless scrolling drained the day.",
    ],
    issueExamples: {
      no: "Energy was not damaged by obvious bad choices.",
      little: "Had one dip, small dehydration, or some screen drain.",
      yes: "Clear crash, tired all day, or bad fuel made training/work worse.",
    },
  },
  {
    id: "focus",
    name: "Focus",
    when: "Evening",
    field: "focus",
    issueField: "focusIssue",
    issueLabel: "Avoidance or task switching",
    why: "Focus replaces vague procrastination. It asks whether the real planned work actually happened.",
    scale: [
      "1-2: Avoided the real work.",
      "3-4: Did tiny pieces but mostly drifted.",
      "5-6: Some useful work, some waste.",
      "7-8: Main priorities were handled.",
      "9-10: Deep work with almost no avoidance.",
    ],
    penalties: [
      "-2 if the morning plan was ignored.",
      "-2 if Axioma priority was skipped without a real reason.",
      "-1 if he started late for no real reason.",
      "-1 if he kept switching tasks to feel busy.",
    ],
    issueExamples: {
      no: "The main plan was handled or honestly adjusted.",
      little: "Some delay or switching, but the important work still moved.",
      yes: "Avoided the real task, hid in easier tasks, or ignored the plan.",
    },
  },
  {
    id: "discipline",
    name: "Discipline",
    when: "Evening",
    field: "discipline",
    issueField: "disciplineIssue",
    issueLabel: "Rule broken",
    why: "Discipline is not motivation. It is whether he did required things even when they were not fun.",
    scale: [
      "1-2: Knew what to do and still avoided it.",
      "3-4: Needed too much pushing.",
      "5-6: Did some obligations, skipped some.",
      "7-8: Did what was required.",
      "9-10: Did hard things without drama.",
    ],
    penalties: [
      "-2 if he broke a clear rule he agreed to.",
      "-2 if school, Axioma, or training responsibility was ignored.",
      "-1 if he made excuses instead of adjusting.",
      "-1 if he waited for someone else to rescue the day.",
    ],
    issueExamples: {
      no: "Did required things without needing a fight.",
      little: "Needed reminders or slipped once, then corrected.",
      yes: "Broke a clear rule, skipped responsibility, or made excuses.",
    },
  },
  {
    id: "food",
    name: "Food quality",
    when: "Evening",
    field: "foodQuality",
    issueField: "sodaJunk",
    issueLabel: "Soda or junk food",
    why: "This is about body improvement and training fuel, not pretending to be a nutrition app.",
    scale: [
      "1-2: Mostly junk or soda. Bad fuel.",
      "3-4: Bad overall, maybe one decent meal.",
      "5-6: Mixed day.",
      "7-8: Mostly real food, enough water, no major stupid choice.",
      "9-10: Clean day, good fuel, no soda/junk problem.",
    ],
    penalties: [
      "-3 if soda was heavy.",
      "-2 if junk replaced real food.",
      "-1 if he trained after eating badly.",
      "-1 if water was clearly too low.",
    ],
    issueExamples: {
      no: "No meaningful soda/junk problem. Real food carried the day.",
      little: "One small soda, one snack, or a limited slip that did not replace real food.",
      yes: "Soda/junk was obvious, repeated, or replaced proper food.",
    },
  },
];

export const timingRules = [
  {
    time: "Morning",
    categories: ["Sleep quality", "Morning mood", "Plan", "Axioma priority", "Daily todos"],
    reason: "These define the day before school, training, and pressure start making decisions harder.",
  },
  {
    time: "Evening",
    categories: [
      "Energy",
      "Focus",
      "Discipline",
      "Food quality",
      "Soda/junk",
      "Evening mood",
      "Daily notes",
      "Todo review",
    ],
    reason: "These judge what actually happened. Do not rate them in advance.",
  },
];

export const generalScoringRules = [
  "Rate evidence, not intention. A good plan that was ignored does not earn a high score.",
  "A score of 8 or higher needs proof: the main work was done and the issue marker is usually No.",
  "A Yes issue normally caps the category at 6, unless the note explains a rare exception.",
  "A little issue normally removes 1 point and should not be used to hide a real problem.",
  "External problems can lower energy or sleep without lowering discipline. Explain that in notes.",
  "Do not punish mood. Mood is recorded as a state, then compared from morning to evening.",
];

export const moodRules = [
  "Mood is not rated 1-10 because mood is not fully under direct control.",
  "Morning mood records how he woke up.",
  "Evening mood records where the day ended.",
  "The useful signal is change: bad morning to steady evening is a win; good morning to angry evening means something went wrong.",
];
