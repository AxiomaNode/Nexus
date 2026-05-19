import { format } from "date-fns";

const numberOrZero = (value) => {
  const number = Number(value);
  return Number.isFinite(number) ? number : 0;
};

const latestSeven = (days) =>
  [...days].sort((a, b) => a.date.localeCompare(b.date)).slice(-7);

export function getTrackedDays(days, currentDay) {
  const byDate = new Map();

  [...days, currentDay].filter(Boolean).forEach((day) => {
    byDate.set(day.date, day);
  });

  return [...byDate.values()].sort((a, b) => a.date.localeCompare(b.date));
}

export function getDayScore(day) {
  if (!day) return 0;

  const values = [
    day.morning?.sleepQuality,
    day.evening?.energy,
    day.evening?.focus,
    day.evening?.discipline,
    day.evening?.foodQuality,
  ].map(numberOrZero);

  const usable = values.filter((value) => value > 0);
  if (!usable.length) return 0;

  return Math.round(usable.reduce((sum, value) => sum + value, 0) / usable.length);
}

export function getStreak(days, currentDay) {
  const tracked = getTrackedDays(days, currentDay).filter((day) => day.date);
  if (!tracked.length) return 0;

  let streak = 0;
  const seen = new Set(tracked.map((day) => day.date));
  const cursor = new Date();

  while (seen.has(format(cursor, "yyyy-MM-dd"))) {
    streak += 1;
    cursor.setDate(cursor.getDate() - 1);
  }

  return streak;
}

export function getDayFeedback(day) {
  if (!day) return "Start with the morning plan. The day needs a target before it can be judged.";

  const { morning, evening } = day;
  const problems = [];
  const wins = [];

  if (!morning?.plan?.trim()) problems.push("the morning plan is missing");
  if (!morning?.axiomaPriority?.trim()) problems.push("Axioma has no clear priority");

  if (numberOrZero(morning?.sleepQuality) <= 4) problems.push("sleep was weak");
  if (numberOrZero(morning?.sleepQuality) >= 8) wins.push("sleep supported the day");

  if (numberOrZero(evening?.focus) <= 4) problems.push("focus broke down");
  if (numberOrZero(evening?.focus) >= 8) wins.push("focus was strong");

  if (numberOrZero(evening?.discipline) <= 4) problems.push("discipline was poor");
  if (numberOrZero(evening?.discipline) >= 8) wins.push("discipline held");

  if (evening?.sodaJunk === "yes") problems.push("soda/junk was a real issue");
  if (numberOrZero(evening?.foodQuality) <= 4) problems.push("food quality damaged the day");

  if (problems.length === 0 && wins.length > 0) {
    return `Good day. Main win: ${wins[0]}. Keep tomorrow simple and repeatable.`;
  }

  if (problems.length === 0) {
    return "Stable day. No dramatic failure, but average is not the same as progress.";
  }

  return `Main issue: ${problems[0]}. Fix that before adding a new goal.`;
}

export function getWeeklyFeedback(days, currentDay) {
  const recent = latestSeven(getTrackedDays(days, currentDay));

  if (!recent.length) {
    return "This week starts with today. Fill the morning plan first.";
  }

  const avg = (path) => {
    const values = recent.map(path).map(numberOrZero).filter((value) => value > 0);
    if (!values.length) return 0;
    return values.reduce((sum, value) => sum + value, 0) / values.length;
  };

  const sleep = avg((day) => day.morning?.sleepQuality);
  const focus = avg((day) => day.evening?.focus);
  const food = avg((day) => day.evening?.foodQuality);
  const discipline = avg((day) => day.evening?.discipline);
  const sodaDays = recent.filter((day) => day.evening?.sodaJunk === "yes").length;

  if (sleep > 0 && sleep < 5) return "This week is sleep-first. Nothing works on bad recovery.";
  if (sodaDays >= 2) return "Soda/junk is becoming a pattern, not a small detail.";
  if (food > 0 && food < 5) return "Food is dragging the week down. Training needs better fuel.";
  if (focus > 0 && focus < 5) {
    return "The week has an avoidance problem. Plans need to become smaller and harder to dodge.";
  }
  if (discipline > 0 && discipline < 5) {
    return "Discipline is the bottleneck. Fewer promises, stricter follow-through.";
  }
  if (sleep >= 7 && focus >= 7 && discipline >= 7) {
    return "Strong week. Keep the rhythm and avoid adding fake complexity.";
  }

  return "Mixed week. The data is useful. Pick one category to protect tomorrow.";
}

export function getAxiomaFeedback(tasks) {
  const openMust = tasks.filter((task) => task.lane === "must" && task.status !== "done");
  const inProgress = tasks.filter((task) => task.status === "in-progress");

  if (openMust.length >= 4) {
    return "MVP risk is execution quality. Finish must-fix QA before touching features.";
  }

  if (inProgress.length > 2) {
    return "Too much is in progress. Close one task before opening another.";
  }

  if (openMust.length > 0) {
    return `${openMust.length} must-fix task(s) remain. The next action should be content or translation QA.`;
  }

  return "Must-fix lane is clear. Do one full student-flow run before calling it launch-ready.";
}

export function getWeeklyAverages(days, currentDay) {
  const recent = latestSeven(getTrackedDays(days, currentDay));
  const avg = (path) => {
    const values = recent.map(path).map(numberOrZero).filter((value) => value > 0);
    if (!values.length) return 0;
    return Number((values.reduce((sum, value) => sum + value, 0) / values.length).toFixed(1));
  };

  return [
    { category: "Sleep", value: avg((day) => day.morning?.sleepQuality) },
    { category: "Energy", value: avg((day) => day.evening?.energy) },
    { category: "Focus", value: avg((day) => day.evening?.focus) },
    { category: "Discipline", value: avg((day) => day.evening?.discipline) },
    { category: "Food", value: avg((day) => day.evening?.foodQuality) },
  ];
}
