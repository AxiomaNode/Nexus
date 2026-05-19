import { useMemo, useState } from "react";
import { useAuthStore } from "../store/authStore";
import { useTrackerStore } from "../store/trackerStore";
import {
  axiomaDoctrine,
  axiomaLaunchGroups,
} from "../data/axioma";
import { getAxiomaFeedback } from "../data/feedback";

const laneLabels = {
  must: "Must fix",
  quick: "Quick fix",
  later: "After MVP",
};

const statusLabels = {
  todo: "Todo",
  "in-progress": "In progress",
  done: "Done",
};

const emptyTask = {
  title: "",
  lane: "must",
  type: "Content QA",
  priority: "high",
  status: "todo",
  deadline: "",
  notes: "",
};

export default function Axioma() {
  const user = useAuthStore((state) => state.user);
  const day = useTrackerStore((state) => state.currentDay);
  const tasks = useTrackerStore((state) => state.axiomaTasks);
  const addAxiomaTask = useTrackerStore((state) => state.addAxiomaTask);
  const updateAxiomaTask = useTrackerStore((state) => state.updateAxiomaTask);
  const deleteAxiomaTask = useTrackerStore((state) => state.deleteAxiomaTask);
  const [draft, setDraft] = useState(emptyTask);

  const groupedTasks = useMemo(
    () => ({
      must: tasks.filter((task) => task.lane === "must"),
      quick: tasks.filter((task) => task.lane === "quick"),
      later: tasks.filter((task) => task.lane === "later"),
    }),
    [tasks]
  );

  const handleSubmit = async (event) => {
    event.preventDefault();
    await addAxiomaTask(user.uid, draft);
    setDraft(emptyTask);
  };

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <p className="eyebrow">Project pressure</p>
          <h1>Axioma board</h1>
        </div>
        <div className="date-pill">{day.date}</div>
      </header>

      <div className="grid two">
        <section className="card stack">
          <div className="section-head">
            <div>
              <p className="eyebrow">Today priority</p>
              <h2>Morning commitment</h2>
            </div>
          </div>
          <p className="large-text">{day.morning.axiomaPriority}</p>
          <div className="divider" />
          <p>{getAxiomaFeedback(tasks)}</p>
        </section>

        <section className="card stack">
          <div className="section-head">
            <div>
              <p className="eyebrow">Product rule</p>
              <h2>MVP doctrine</h2>
            </div>
          </div>
          <ul className="clean-list">
            {axiomaDoctrine.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </section>
      </div>

      <section className="card stack">
        <div className="section-head">
          <div>
            <p className="eyebrow">Evaluation</p>
            <h2>Launch triage</h2>
          </div>
        </div>
        <div className="triage-grid">
          {axiomaLaunchGroups.map((group) => (
            <div key={group.id} className="triage-column">
              <h3>{group.title}</h3>
              <ul className="clean-list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="card stack">
        <div className="section-head">
          <div>
            <p className="eyebrow">New task</p>
            <h2>Add Axioma work</h2>
          </div>
        </div>
        <form className="task-form" onSubmit={handleSubmit}>
          <label className="field">
            <span className="field-label">Task title</span>
            <input
              value={draft.title}
              onChange={(event) => setDraft({ ...draft, title: event.target.value })}
              placeholder="Example: Quadratics mastery Uzbek QA"
            />
          </label>

          <label className="field">
            <span className="field-label">Lane</span>
            <select
              value={draft.lane}
              onChange={(event) => setDraft({ ...draft, lane: event.target.value })}
            >
              <option value="must">Must fix before launch</option>
              <option value="quick">Should fix if quick</option>
              <option value="later">Can wait after MVP</option>
            </select>
          </label>

          <label className="field">
            <span className="field-label">Type</span>
            <input
              value={draft.type}
              onChange={(event) => setDraft({ ...draft, type: event.target.value })}
              placeholder="Content QA"
            />
          </label>

          <label className="field">
            <span className="field-label">Priority</span>
            <select
              value={draft.priority}
              onChange={(event) =>
                setDraft({ ...draft, priority: event.target.value })
              }
            >
              <option value="high">High</option>
              <option value="medium">Medium</option>
              <option value="low">Low</option>
            </select>
          </label>

          <label className="field wide-field">
            <span className="field-label">Notes</span>
            <textarea
              value={draft.notes}
              onChange={(event) => setDraft({ ...draft, notes: event.target.value })}
              placeholder="What exactly needs checking or fixing?"
            />
          </label>

          <button type="submit">Add task</button>
        </form>
      </section>

      <section className="board">
        {Object.entries(groupedTasks).map(([lane, laneTasks]) => (
          <div key={lane} className="board-column">
            <div className="board-head">
              <h2>{laneLabels[lane]}</h2>
              <span>{laneTasks.length}</span>
            </div>

            {laneTasks.map((task) => (
              <article key={task.id} className={`task-card ${task.status}`}>
                <div className="task-top">
                  <span>{task.type}</span>
                  <strong>{task.priority}</strong>
                </div>
                <h3>{task.title}</h3>
                <p>{task.notes}</p>
                <div className="task-actions">
                  <select
                    value={task.status}
                    onChange={(event) =>
                      updateAxiomaTask(user.uid, task.id, {
                        status: event.target.value,
                      })
                    }
                    aria-label={`Status for ${task.title}`}
                  >
                    {Object.entries(statusLabels).map(([value, label]) => (
                      <option key={value} value={value}>
                        {label}
                      </option>
                    ))}
                  </select>
                  <button
                    type="button"
                    className="ghost"
                    onClick={() => deleteAxiomaTask(user.uid, task.id)}
                  >
                    Delete
                  </button>
                </div>
              </article>
            ))}
          </div>
        ))}
      </section>
    </div>
  );
}
