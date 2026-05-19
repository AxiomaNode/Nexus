const muayThaiDays = ["Tuesday", "Thursday", "Saturday"];

export const schedule = {
  school: {
    label: "School",
    time: "09:00-17:15",
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
  },
  muayThai: {
    label: "Muay Thai",
    time: "17:30-20:00",
    days: muayThaiDays,
  },
};

export function getWeekday(date = new Date()) {
  return new Intl.DateTimeFormat("en-US", { weekday: "long" }).format(date);
}

export function isMuayThaiDay(date = new Date()) {
  return muayThaiDays.includes(getWeekday(date));
}

export function getTodayCommitments(date = new Date()) {
  const weekday = getWeekday(date);
  const commitments = [];

  if (schedule.school.days.includes(weekday)) {
    commitments.push(schedule.school);
  }

  if (schedule.muayThai.days.includes(weekday)) {
    commitments.push(schedule.muayThai);
  }

  return commitments;
}
