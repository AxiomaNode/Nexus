import { useState } from "react";
import { useAuthStore } from "../store/authStore";
import { useTrackerStore } from "../store/trackerStore";
import Rating from "../components/Rating";
import SegmentedControl from "../components/SegmentedControl";
import TodoList from "../components/TodoList";
import { honestyOptions, moodOptions } from "../data/rules";
import { getDayFeedback } from "../data/feedback";

export default function Evening() {
  const [saved, setSaved] = useState(false);
  const user = useAuthStore((state) => state.user);
  const day = useTrackerStore((state) => state.currentDay);
  const updateEvening = useTrackerStore((state) => state.updateEvening);
  const saveDay = useTrackerStore((state) => state.saveDay);

  const handleSave = async () => {
    await saveDay(user.uid);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1600);
  };

  return (
    <div className="page narrow">
      <header className="page-head">
        <div>
          <p className="eyebrow">End of day</p>
          <h1>Evening review</h1>
        </div>
        <div className="date-pill">{day.date}</div>
      </header>

      <section className="card stack">
        <div className="section-head">
          <div>
            <p className="eyebrow">Feedback</p>
            <h2>Today readout</h2>
          </div>
        </div>
        <p className="large-text">{getDayFeedback(day)}</p>
      </section>

      <section className="card stack">
        <div className="section-head">
          <div>
            <p className="eyebrow">Ratings</p>
            <h2>Judge what happened</h2>
          </div>
        </div>

        <Rating
          label="Energy"
          help="How functional he was through school, home, and training if there was training."
          value={day.evening.energy}
          onChange={(value) => updateEvening({ energy: value })}
        />
        <SegmentedControl
          label="Energy leak"
          value={day.evening.energyIssue}
          options={honestyOptions}
          onChange={(value) => updateEvening({ energyIssue: value })}
        />

        <Rating
          label="Focus"
          help="Did he do the real planned work, especially the Axioma priority?"
          value={day.evening.focus}
          onChange={(value) => updateEvening({ focus: value })}
        />
        <SegmentedControl
          label="Avoidance or task switching"
          value={day.evening.focusIssue}
          options={honestyOptions}
          onChange={(value) => updateEvening({ focusIssue: value })}
        />

        <Rating
          label="Discipline"
          help="Did he do required things even when he did not feel like doing them?"
          value={day.evening.discipline}
          onChange={(value) => updateEvening({ discipline: value })}
        />
        <SegmentedControl
          label="Rule broken"
          value={day.evening.disciplineIssue}
          options={honestyOptions}
          onChange={(value) => updateEvening({ disciplineIssue: value })}
        />

        <Rating
          label="Food quality"
          help="Body improvement and training fuel. Soda/junk should pull this down."
          value={day.evening.foodQuality}
          onChange={(value) => updateEvening({ foodQuality: value })}
        />
        <SegmentedControl
          label="Soda or junk food"
          value={day.evening.sodaJunk}
          options={honestyOptions}
          onChange={(value) => updateEvening({ sodaJunk: value })}
        />

        <label className="field">
          <span className="field-label">Water glasses</span>
          <span className="field-help">Simple count. It is not perfect science, it is awareness.</span>
          <input
            type="number"
            min="0"
            max="20"
            value={day.evening.waterGlasses}
            onChange={(event) =>
              updateEvening({ waterGlasses: Number(event.target.value) })
            }
          />
        </label>

        <SegmentedControl
          label="Evening mood"
          help="Mood stays descriptive. Do not punish it like a score."
          value={day.evening.eveningMood}
          options={moodOptions}
          onChange={(value) => updateEvening({ eveningMood: value })}
        />

        <label className="field">
          <span className="field-label">Daily notes</span>
          <span className="field-help">Write the reason behind the numbers. Short is fine.</span>
          <textarea
            value={day.evening.notes}
            onChange={(event) => updateEvening({ notes: event.target.value })}
            placeholder="What caused the score? What should change tomorrow?"
          />
        </label>

        <button type="button" onClick={handleSave}>
          {saved ? "Saved" : "Save evening"}
        </button>
      </section>

      <TodoList title="Evening todo review" />
    </div>
  );
}
