import { useState } from "react";
import { useAuthStore } from "../store/authStore";
import { useTrackerStore } from "../store/trackerStore";
import Rating from "../components/Rating";
import SegmentedControl from "../components/SegmentedControl";
import TodoList from "../components/TodoList";
import { honestyOptions, moodOptions } from "../data/rules";
import { getTodayCommitments } from "../data/schedule";

export default function Morning() {
  const [saved, setSaved] = useState(false);
  const user = useAuthStore((state) => state.user);
  const day = useTrackerStore((state) => state.currentDay);
  const updateMorning = useTrackerStore((state) => state.updateMorning);
  const saveDay = useTrackerStore((state) => state.saveDay);
  const commitments = getTodayCommitments();

  const handleSave = async () => {
    await saveDay(user.uid);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1600);
  };

  return (
    <div className="page narrow">
      <header className="page-head">
        <div>
          <p className="eyebrow">Start of day</p>
          <h1>Morning setup</h1>
        </div>
        <div className="date-pill">{day.date}</div>
      </header>

      <section className="card stack">
        <div className="section-head">
          <div>
            <p className="eyebrow">Fixed schedule</p>
            <h2>Today commitments</h2>
          </div>
        </div>
        <div className="commitment-list">
          {commitments.map((item) => (
            <div key={item.label} className="mini-row">
              <span>{item.label}</span>
              <strong>{item.time}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="card stack">
        <div className="section-head">
          <div>
            <p className="eyebrow">Recovery</p>
            <h2>Sleep and mood</h2>
          </div>
        </div>

        <label className="field">
          <span className="field-label">Sleep hours</span>
          <span className="field-help">Use decimals when needed, like 7.5.</span>
          <input
            type="number"
            min="0"
            max="14"
            step="0.25"
            value={day.morning.sleepHours}
            onChange={(event) => updateMorning({ sleepHours: event.target.value })}
            placeholder="7.5"
          />
        </label>

        <Rating
          label="Sleep quality"
          help="Rate how recovered he actually woke up, then apply the penalty marker."
          value={day.morning.sleepQuality}
          onChange={(value) => updateMorning({ sleepQuality: value })}
        />

        <SegmentedControl
          label="Bad bedtime or sleep damage"
          help="Yes/no/a little is used to keep ratings honest."
          value={day.morning.sleepIssue}
          options={honestyOptions}
          onChange={(value) => updateMorning({ sleepIssue: value })}
        />

        <SegmentedControl
          label="Morning mood"
          help="Mood is recorded, not scored."
          value={day.morning.morningMood}
          options={moodOptions}
          onChange={(value) => updateMorning({ morningMood: value })}
        />
      </section>

      <section className="card stack">
        <div className="section-head">
          <div>
            <p className="eyebrow">Plan</p>
            <h2>Set the day before it starts</h2>
          </div>
        </div>

        <label className="field">
          <span className="field-label">Today plan</span>
          <span className="field-help">One realistic plan that can be judged tonight.</span>
          <textarea
            value={day.morning.plan}
            onChange={(event) => updateMorning({ plan: event.target.value })}
            placeholder="What must be protected today?"
          />
        </label>

        <label className="field">
          <span className="field-label">Axioma priority</span>
          <span className="field-help">One content, translation, QA, or demo task. Not a vague wish.</span>
          <textarea
            value={day.morning.axiomaPriority}
            onChange={(event) => updateMorning({ axiomaPriority: event.target.value })}
            placeholder="The one Axioma task that matters most today"
          />
        </label>

        <button type="button" onClick={handleSave}>
          {saved ? "Saved" : "Save morning"}
        </button>
      </section>

      <TodoList title="Morning todo list" />
    </div>
  );
}
