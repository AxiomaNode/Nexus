import { useEffect, useState } from "react";
import { useAuthStore } from "../store/authStore";
import { useTrackerStore } from "../store/trackerStore";
import { schedule } from "../data/schedule";

export default function Profile() {
  const user = useAuthStore((state) => state.user);
  const profile = useTrackerStore((state) => state.profile);
  const updateProfile = useTrackerStore((state) => state.updateProfile);
  const [draft, setDraft] = useState(profile);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    setDraft(profile);
  }, [profile]);

  const save = async () => {
    await updateProfile(user.uid, draft);
    setSaved(true);
    window.setTimeout(() => setSaved(false), 1600);
  };

  return (
    <div className="page narrow">
      <header className="page-head">
        <div>
          <p className="eyebrow">Identity</p>
          <h1>Profile</h1>
        </div>
      </header>

      <section className="card stack">
        <div className="section-head">
          <div>
            <p className="eyebrow">Account</p>
            <h2>Signed in</h2>
          </div>
        </div>
        <div className="profile-line">
          <div className="avatar">{(draft.displayName || "B").slice(0, 1)}</div>
          <div>
            <strong>{user.displayName || user.email}</strong>
            <p>{user.email}</p>
          </div>
        </div>
      </section>

      <section className="card stack">
        <div className="section-head">
          <div>
            <p className="eyebrow">Basics</p>
            <h2>Keep it useful</h2>
          </div>
        </div>

        <label className="field">
          <span className="field-label">Display name</span>
          <input
            value={draft.displayName}
            onChange={(event) =>
              setDraft({ ...draft, displayName: event.target.value })
            }
          />
        </label>

        <label className="field">
          <span className="field-label">Main goal</span>
          <textarea
            value={draft.goal}
            onChange={(event) => setDraft({ ...draft, goal: event.target.value })}
          />
        </label>

        <button type="button" onClick={save}>
          {saved ? "Saved" : "Save profile"}
        </button>
      </section>

      <section className="card stack">
        <div className="section-head">
          <div>
            <p className="eyebrow">Fixed context</p>
            <h2>Schedule</h2>
          </div>
        </div>
        <div className="commitment-list">
          <div className="mini-row">
            <span>{schedule.school.label}</span>
            <strong>{schedule.school.time}</strong>
          </div>
          <div className="mini-row">
            <span>{schedule.muayThai.label}</span>
            <strong>
              {schedule.muayThai.days.join(", ")} {schedule.muayThai.time}
            </strong>
          </div>
        </div>
      </section>
    </div>
  );
}
