import { Link } from "react-router-dom";
import { courses } from "../data/courses";
import useLocalStorage from "../hooks/useLocalStorage";
import Ring from "../components/Ring";
import StreakCalendar from "../components/StreakCalendar";

export default function Progress() {
  const [p] = useLocalStorage("ll-progress", {});
  const done = p.done || {};
  const pos = p.pos || {};

  const pct = c => c.lessons.filter(l => done[l.id]).length / c.lessons.length;
  const started = c => c.lessons.some(l => done[l.id] || pos[l.id]);
  const active = courses.filter(started);
  const cont = active.filter(c => pct(c) < 1);

  return (
    <main>
      <h1>My progress</h1>

      <h2>Continue learning</h2>
      {cont.length === 0 ? (
        <p className="card">Nothing in progress. <Link to="/">Browse courses</Link></p>
      ) : (
        <div className="grid">
          {cont.map(c => (
            <div className="card between" key={c.id}>
              <div>
                <b>{c.title}</b><br />
                <Link to={`/learn/${c.id}`}>Continue →</Link>
              </div>
              <Ring value={pct(c)} size={52} />
            </div>
          ))}
        </div>
      )}

      <h2>Completion</h2>
      {active.length === 0 ? (
        <p className="card">No progress yet.</p>
      ) : (
        <div className="row">
          {active.map(c => (
            <div className="card center" key={c.id}>
              <Ring value={pct(c)} />
              <div>{c.title}</div>
            </div>
          ))}
        </div>
      )}

      <StreakCalendar days={p.days} />
    </main>
  );
}