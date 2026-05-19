import { useMemo, useState } from "react";
import { useAuthStore } from "../store/authStore";
import { todayKey, useTrackerStore } from "../store/trackerStore";
import Rating from "../components/Rating";
import { schedule } from "../data/schedule";

const createLogDraft = () => ({
  date: todayKey(),
  effort: 7,
  technique: 6,
  conditioning: 6,
  recovery: 6,
  notes: "",
});

export default function MuayThai() {
  const user = useAuthStore((state) => state.user);
  const logs = useTrackerStore((state) => state.muayThaiLogs);
  const addMuayThaiLog = useTrackerStore((state) => state.addMuayThaiLog);
  const [draft, setDraft] = useState(createLogDraft);
  const [saved, setSaved] = useState(false);

  const recentLogs = useMemo(() => [...logs].slice(-8).reverse(), [logs]);
  const visibleLogs = recentLogs.length ? recentLogs : [draft];

  const saveLog = async () => {
    await addMuayThaiLog(user.uid, draft);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1600);
  };

  return (
    <div className="page narrow">
      <header className="page-head">
        <div>
          <p className="eyebrow">Training</p>
          <h1>Muay Thai log</h1>
        </div>
      </header>

      <section className="card stack">
        <div className="section-head">
          <div>
            <p className="eyebrow">Schedule</p>
            <h2>Fixed sessions</h2>
          </div>
        </div>
        <div className="commitment-list">
          <div className="mini-row">
            <span>{schedule.muayThai.days.join(", ")}</span>
            <strong>{schedule.muayThai.time}</strong>
          </div>
        </div>
      </section>

      <section className="card stack">
        <div className="section-head">
          <div>
            <p className="eyebrow">Session review</p>
            <h2>Log the work</h2>
          </div>
        </div>

        <label className="field">
          <span className="field-label">Date</span>
          <input
            type="date"
            value={draft.date}
            onChange={(event) => setDraft({ ...draft, date: event.target.value })}
          />
        </label>

        <Rating
          label="Effort"
          help="Did he train with honest intensity?"
          value={draft.effort}
          onChange={(value) => setDraft({ ...draft, effort: value })}
        />

        <Rating
          label="Technique"
          help="Did he pay attention to clean movement, not just surviving?"
          value={draft.technique}
          onChange={(value) => setDraft({ ...draft, technique: value })}
        />

        <Rating
          label="Conditioning"
          help="Breathing, stamina, and ability to keep working."
          value={draft.conditioning}
          onChange={(value) => setDraft({ ...draft, conditioning: value })}
        />

        <Rating
          label="Recovery"
          help="How ready the body felt after sleep, food, and water."
          value={draft.recovery}
          onChange={(value) => setDraft({ ...draft, recovery: value })}
        />

        <label className="field">
          <span className="field-label">Training notes</span>
          <textarea
            value={draft.notes}
            onChange={(event) => setDraft({ ...draft, notes: event.target.value })}
            placeholder="What improved? What hurt performance?"
          />
        </label>

        <button type="button" onClick={saveLog}>
          {saved ? "Saved" : "Save session"}
        </button>
      </section>

      <section className="card stack">
        <div className="section-head">
          <div>
            <p className="eyebrow">Recent</p>
            <h2>Training history</h2>
          </div>
        </div>
        <div className="table-list">
          {visibleLogs.map((log) => (
            <div key={log.date} className="table-row">
              <strong>{log.date}</strong>
              <span>Effort {log.effort}</span>
              <span>Technique {log.technique}</span>
              <span>Conditioning {log.conditioning}</span>
              <span>Recovery {log.recovery}</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
