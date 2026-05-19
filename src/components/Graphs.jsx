import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";
import { getTrackedDays, getWeeklyAverages } from "../data/feedback";

const issueValue = (value) => {
  if (value === "yes") return 2;
  if (value === "little") return 1;
  return 0;
};

const toChartDate = (date) => date?.slice(5) || "";

export default function Graphs({ days, currentDay, muayThaiLogs }) {
  const trackedDays = getTrackedDays(days, currentDay);

  const dayData = trackedDays.map((day) => ({
    date: toChartDate(day.date),
    sleep: Number(day.morning?.sleepQuality || 0),
    energy: Number(day.evening?.energy || 0),
    focus: Number(day.evening?.focus || 0),
    discipline: Number(day.evening?.discipline || 0),
    food: Number(day.evening?.foodQuality || 0),
    soda: issueValue(day.evening?.sodaJunk),
  }));

  const weeklyShape = getWeeklyAverages(days, currentDay);
  const trainingData = muayThaiLogs.length
    ? muayThaiLogs
    : [
        {
          date: currentDay.date,
          effort: 0,
          technique: 0,
          conditioning: 0,
          recovery: 0,
        },
      ];

  return (
    <div className="graph-grid">
      <section className="card graph-card">
        <div className="section-head">
          <div>
            <p className="eyebrow">Trend</p>
            <h2>Daily ratings</h2>
          </div>
        </div>
        <div className="chart">
          <ResponsiveContainer>
            <LineChart data={dayData}>
              <XAxis dataKey="date" tickLine={false} axisLine={false} />
              <YAxis domain={[0, 10]} tickLine={false} axisLine={false} width={28} />
              <Tooltip />
              <Line type="monotone" dataKey="sleep" stroke="#111111" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="energy" stroke="#6a6a6a" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="focus" stroke="#2f6f55" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="discipline" stroke="#8a5f2d" strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="food" stroke="#a13d3d" strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="card graph-card">
        <div className="section-head">
          <div>
            <p className="eyebrow">Pattern</p>
            <h2>Soda / junk</h2>
          </div>
        </div>
        <div className="chart">
          <ResponsiveContainer>
            <BarChart data={dayData}>
              <XAxis dataKey="date" tickLine={false} axisLine={false} />
              <YAxis domain={[0, 2]} ticks={[0, 1, 2]} tickLine={false} axisLine={false} width={28} />
              <Tooltip />
              <Bar dataKey="soda" fill="#111111" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
        <p className="chart-note">0 = no, 1 = a little, 2 = yes.</p>
      </section>

      <section className="card graph-card">
        <div className="section-head">
          <div>
            <p className="eyebrow">Week</p>
            <h2>Honest shape</h2>
          </div>
        </div>
        <div className="chart">
          <ResponsiveContainer>
            <RadarChart data={weeklyShape}>
              <PolarGrid />
              <PolarAngleAxis dataKey="category" />
              <PolarRadiusAxis domain={[0, 10]} tickCount={6} />
              <Radar dataKey="value" stroke="#111111" fill="#111111" fillOpacity={0.18} />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </section>

      <section className="card graph-card">
        <div className="section-head">
          <div>
            <p className="eyebrow">Training</p>
            <h2>Muay Thai effort</h2>
          </div>
        </div>
        <div className="chart">
          <ResponsiveContainer>
            <LineChart data={trainingData}>
              <XAxis dataKey="date" tickLine={false} axisLine={false} />
              <YAxis domain={[0, 10]} tickLine={false} axisLine={false} width={28} />
              <Tooltip />
              <Line type="monotone" dataKey="effort" stroke="#111111" strokeWidth={2} />
              <Line type="monotone" dataKey="technique" stroke="#2f6f55" strokeWidth={2} />
              <Line type="monotone" dataKey="conditioning" stroke="#8a5f2d" strokeWidth={2} />
              <Line type="monotone" dataKey="recovery" stroke="#a13d3d" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
}
