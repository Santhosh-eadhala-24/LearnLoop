import { useRef, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { courses } from "../data/courses";
import useLocalStorage from "../hooks/useLocalStorage";
import VideoPlayer from "../components/VideoPlayer";

const fmt = t => `${Math.floor(t / 60)}:${String(Math.floor(t % 60)).padStart(2, "0")}`;

export default function Learn() {
  const { id } = useParams();
  const course = courses.find(c => c.id === Number(id));
  const [li, setLi] = useState(0);
  const [p, setP] = useLocalStorage("ll-progress", { pos: {}, done: {}, notes: {}, days: {} });
  const [text, setText] = useState("");
  const [now, setNow] = useState(0);
  const videoRef = useRef(null);
  const lastSave = useRef(0);

  if (!course) return <main><p>Course not found.</p></main>;

  const lesson = course.lessons[li];
  const k = lesson.id;
  const notes = p.notes[k] || [];
  const day = new Date().toISOString().slice(0, 10);
  const active = lesson.transcript.reduce((a, l, i) => (l.t <= now ? i : a), 0);

  const onTime = t => {
    setNow(t);
    if (Math.abs(t - lastSave.current) >= 2) {
      lastSave.current = t;
      setP(s => ({ ...s, pos: { ...s.pos, [k]: t }, days: { ...s.days, [day]: 1 } }));
    }
  };
  const onEnded = () =>
    setP(s => ({ ...s, done: { ...s.done, [k]: 1 }, pos: { ...s.pos, [k]: 0 } }));

  const seek = t => {
    videoRef.current.currentTime = t;
    videoRef.current.play();
  };
  const addNote = () => {
    if (!text.trim()) return;
    setP(s => ({ ...s, notes: { ...s.notes, [k]: [...notes, { t: Math.floor(now), text }] } }));
    setText("");
  };

  return (
    <main>
      <Link to={`/course/${course.id}`}>← {course.title}</Link>
      <div className="row">
        {course.lessons.map((l, i) => (
          <button key={l.id} onClick={() => setLi(i)} className={i === li ? "on" : ""}>
            {p.done[l.id] ? "✓ " : ""}{i + 1}. {l.title}
          </button>
        ))}
      </div>

      <div className="two">
        <div>
          <VideoPlayer
            key={k}
            videoRef={videoRef}
            src={lesson.video}
            captions={lesson.captions}
            startAt={p.pos[k] || 0}
            onTime={onTime}
            onEnded={onEnded}
          />
          <div className="card">
            <h3>Notes</h3>
            <input value={text} placeholder={`Note at ${fmt(now)}`}
              onChange={e => setText(e.target.value)}
              onKeyDown={e => e.key === "Enter" && addNote()} />
            <button onClick={addNote}>Add</button>
            {notes.length === 0 && <p>No notes yet.</p>}
            {notes.map((n, i) => (
              <div key={i} className="line" onClick={() => seek(n.t)}>
                <b>{fmt(n.t)}</b> {n.text}
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3>Transcript</h3>
          {lesson.transcript.map((l, i) => (
            <div key={i} className={"line" + (i === active ? " active" : "")} onClick={() => seek(l.t)}>
              {fmt(l.t)} {l.text}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}