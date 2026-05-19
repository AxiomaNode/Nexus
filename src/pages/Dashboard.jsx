import { Link } from "react-router-dom";
import { useTrackerStore } from "../store/trackerStore";
import Graphs from "../components/Graphs";
import {
  getAxiomaFeedback,
  getDayFeedback,
  getDayScore,
  getStreak,
  getWeeklyFeedback,
} from "../data/feedback";
import { getTodayCommitments } from "../data/schedule";

export default function Dashboard() {
  const days = useTrackerStore((state) => state.days);
  const day = useTrackerStore((state) => state.currentDay);
  const axiomaTasks = useTrackerStore((state) => state.axiomaTasks);
  const muayThaiLogs = useTrackerStore((state) => state.muayThaiLogs);

  const openMust = axiomaTasks.filter(
    (task) => task.lane === "must" && task.status !== "done"
  );
  const finishedTodos = day.todos.filter((todo) => todo.done).length;
  const commitments = getTodayCommitments();

  return (
    <div className="page">
      <header className="page-head">
        <div>
          <p className="eyebrow">Today</p>
          <h1>Brother Hub</h1>
        </div>
        <div className="date-pill">{day.date}</div>
      </header>

      <section className="action-strip">
        <Link to="/morning" className="action-link">
          Set morning plan
        </Link>
        <Link to="/evening" className="action-link">
          Review evening
        </Link>
        <Link to="/axioma" className="action-link">
          Move Axioma
        </Link>
      </section>

      <div className="stat-grid">
        <section className="stat-card">
          <span>Day score</span>
          <strong>{getDayScore(day)}/10</strong>
          <p>{getDayFeedback(day)}</p>
        </section>

        <section className="stat-card">
          <span>Streak</span>
          <strong>{getStreak(days, day)} day(s)</strong>
          <p>Consecutive days with a saved tracker entry.</p>
        </section>

        <section className="stat-card">
          <span>Todo review</span>
          <strong>
            {finishedTodos}/{day.todos.length}
          </strong>
          <p>Plans count only when they survive the evening review.</p>
        </section>

        <section className="stat-card">
          <span>Axioma must-fix</span>
          <strong>{openMust.length}</strong>
          <p>{getAxiomaFeedback(axiomaTasks)}</p>
        </section>
      </div>

      <div className="grid two">
        <section className="card stack">
          <div className="section-head">
            <div>
              <p className="eyebrow">Plan</p>
              <h2>Today target</h2>
            </div>
          </div>
          <p className="large-text">{day.morning.plan}</p>
          <div className="divider" />
          <p className="eyebrow">Axioma priority</p>
          <p>{day.morning.axiomaPriority}</p>
        </section>

        <section className="card stack">
          <div className="section-head">
            <div>
              <p className="eyebrow">Week</p>
              <h2>Honest summary</h2>
            </div>
          </div>
          <p>{getWeeklyFeedback(days, day)}</p>
          <div className="commitment-list">
            {commitments.map((item) => (
              <div key={item.label} className="mini-row">
                <span>{item.label}</span>
                <strong>{item.time}</strong>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Graphs days={days} currentDay={day} muayThaiLogs={muayThaiLogs} />
    </div>
  );
}
