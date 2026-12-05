import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { courses } from "../data/courses";
import useLocalStorage from "../hooks/useLocalStorage";

const TIME = 90;
const fmt = t => `${Math.floor(t / 60)}:${String(t % 60).padStart(2, "0")}`;
const shuffle = n => {
  const a = [...Array(n).keys()];
  do { a.sort(() => Math.random() - 0.5); } while (a.every((v, i) => v === i) && n > 1);
  return a;
};
const initAnswers = quiz => quiz.map(q => (q.type === "order" ? shuffle(q.options.length) : []));
const isOk = (q, a) =>
  q.type === "order"
    ? a.every((v, i) => v === i)
    : [...a].sort().join() === [...q.answer].sort().join();
const show = (q, a) => (a.length ? a.map(i => q.options[i]).join(q.type === "order" ? " → " : ", ") : "No answer");

export default function Quiz() {
  const { id } = useParams();
  const course = courses.find(c => c.id === Number(id));
  const [, setP] = useLocalStorage("ll-progress", {});
  const [qi, setQi] = useState(0);
  const [ans, setAns] = useState(() => (course ? initAnswers(course.quiz) : []));
  const [checked, setChecked] = useState(false);
  const [left, setLeft] = useState(TIME);
  const [fin, setFin] = useState(false);
  const [tries, setTries] = useState(1);
  const drag = useRef(null);

  const finish = () => {
    if (fin) return;
    setFin(true);
    const score = course.quiz.filter((q, i) => isOk(q, ans[i])).length;
    setP(s => {
      const old = (s.quiz || {})[course.id] || { best: 0, tries: 0 };
      const day = new Date().toISOString().slice(0, 10);
      return {
        ...s,
        quiz: { ...(s.quiz || {}), [course.id]: { best: Math.max(old.best, score), tries: old.tries + 1 } },
        days: { ...(s.days || {}), [day]: 1 },
      };
    });
  };

  useEffect(() => {
    if (fin) return;
    const t = setInterval(() => setLeft(x => x - 1), 1000);
    return () => clearInterval(t);
  }, [fin]);
  useEffect(() => { if (left <= 0) finish(); }, [left]);

  if (!course) return <main><p>Course not found.</p></main>;
  const quiz = course.quiz;

  const retake = () => {
    setQi(0); setAns(initAnswers(quiz)); setChecked(false);
    setLeft(TIME); setFin(false); setTries(t => t + 1);
  };

  if (fin) {
    const score = quiz.filter((q, i) => isOk(q, ans[i])).length;
    return (
      <main>
        <h1>Score: {score} / {quiz.length}</h1>
        <p>Attempt {tries}</p>
        {quiz.map((q, i) => {
          const good = isOk(q, ans[i]);
          return (
            <div className="card" key={i}>
              <b className={good ? "good" : "bad"}>{good ? "Correct" : "Incorrect"}</b> {q.q}
              {!good && (
                <p>
                  Your answer: {show(q, ans[i])}<br />
                  Correct: {q.type === "order" ? q.options.join(" → ") : show(q, q.answer)}
                </p>
              )}
            </div>
          );
        })}
        <button onClick={retake}>Retake</button>{" "}
        <Link to={`/course/${course.id}`}>Back to course</Link>
      </main>
    );
  }

  const q = quiz[qi];
  const cur = ans[qi];
  const set = v => setAns(a => a.map((x, i) => (i === qi ? v : x)));
  const sel = i => cur.includes(i);
  const pick = i => {
    if (checked) return;
    if (q.type === "single") set([i]);
    else set(sel(i) ? cur.filter(x => x !== i) : [...cur, i]);
  };
  const move = (from, to) => {
    if (checked || to < 0 || to >= cur.length) return;
    const n = [...cur];
    n.splice(to, 0, n.splice(from, 1)[0]);
    set(n);
  };

  return (
    <main>
      <div className="between">
        <span>Question {qi + 1} of {quiz.length}</span>
        <b className={left < 15 ? "bad" : ""}>⏱ {fmt(Math.max(left, 0))}</b>
      </div>
      <h2>{q.q}</h2>
      {q.type === "multi" && <p>Select all that apply</p>}
      {q.type === "order" && <p>Drag items or use the arrows</p>}

      {q.type !== "order" &&
        q.options.map((o, i) => {
          const right = q.answer.includes(i);
          const cls = checked ? (right ? "ok" : sel(i) ? "no" : "") : sel(i) ? "sel" : "";
          return <button key={i} className={`opt ${cls}`} onClick={() => pick(i)}>{o}</button>;
        })}

      {q.type === "order" &&
        cur.map((oi, pos) => (
          <div key={oi} className="row" draggable={!checked}
            onDragStart={() => (drag.current = pos)}
            onDragOver={e => e.preventDefault()}
            onDrop={() => move(drag.current, pos)}>
            <span className={`opt grab ${checked ? (oi === pos ? "ok" : "no") : ""}`}>≡ {q.options[oi]}</span>
            <button disabled={checked} onClick={() => move(pos, pos - 1)}>↑</button>
            <button disabled={checked} onClick={() => move(pos, pos + 1)}>↓</button>
          </div>
        ))}

      {checked && <p><b className={isOk(q, cur) ? "good" : "bad"}>{isOk(q, cur) ? "Correct!" : "Not quite."}</b></p>}

      {!checked ? (
        <button className="primary" disabled={q.type !== "order" && !cur.length} onClick={() => setChecked(true)}>Check</button>
      ) : qi < quiz.length - 1 ? (
        <button className="primary" onClick={() => { setQi(qi + 1); setChecked(false); }}>Next</button>
      ) : (
        <button className="primary" onClick={finish}>Finish</button>
      )}
    </main>
  );
}