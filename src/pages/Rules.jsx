import {
  generalScoringRules,
  honestyOptions,
  moodRules,
  ratingRules,
  timingRules,
} from "../data/rules";

export default function Rules() {
  return (
    <div className="page">
      <header className="page-head">
        <div>
          <p className="eyebrow">Evaluation rules</p>
          <h1>How to rate honestly</h1>
        </div>
      </header>

      <section className="card stack">
        <div className="section-head">
          <div>
            <p className="eyebrow">Core rule</p>
            <h2>Numbers need evidence</h2>
          </div>
        </div>
        <ul className="clean-list">
          {generalScoringRules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </section>

      <div className="grid two">
        {timingRules.map((group) => (
          <section key={group.time} className="card stack">
            <div className="section-head">
              <div>
                <p className="eyebrow">{group.time}</p>
                <h2>{group.time === "Morning" ? "Set the day" : "Judge the day"}</h2>
              </div>
            </div>
            <p>{group.reason}</p>
            <div className="tag-row">
              {group.categories.map((category) => (
                <span key={category} className="tag">
                  {category}
                </span>
              ))}
            </div>
          </section>
        ))}
      </div>

      <section className="card stack">
        <div className="section-head">
          <div>
            <p className="eyebrow">Penalty marker</p>
            <h2>What Yes, No, and A little mean</h2>
          </div>
        </div>
        <div className="rule-grid">
          {honestyOptions.map((option) => (
            <article key={option.value} className="rule-box">
              <h3>{option.label}</h3>
              <p>{option.rule}</p>
              <strong>{option.scoreEffect}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="rules-list">
        {ratingRules.map((rule) => (
          <article key={rule.id} className="card stack">
            <div className="section-head">
              <div>
                <p className="eyebrow">{rule.when}</p>
                <h2>{rule.name}</h2>
              </div>
            </div>
            <p>{rule.why}</p>

            <div className="rule-section">
              <h3>Scale</h3>
              <ul className="clean-list">
                {rule.scale.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="rule-section">
              <h3>Penalties</h3>
              <ul className="clean-list">
                {rule.penalties.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>

            <div className="rule-section">
              <h3>{rule.issueLabel}</h3>
              <div className="rule-grid">
                {Object.entries(rule.issueExamples).map(([key, value]) => (
                  <div key={key} className="rule-box compact">
                    <strong>{key === "little" ? "A little" : key}</strong>
                    <p>{value}</p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>

      <section className="card stack">
        <div className="section-head">
          <div>
            <p className="eyebrow">Mood exception</p>
            <h2>Mood is not scored</h2>
          </div>
        </div>
        <ul className="clean-list">
          {moodRules.map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
