import { useParams, Link } from "react-router-dom";
import { courses } from "../data/courses";
import useLocalStorage from "../hooks/useLocalStorage";

export default function Certificate() {
  const { id } = useParams();
  const course = courses.find(c => c.id === Number(id));
  const [p, setP] = useLocalStorage("ll-progress", {});
  const [name, setName] = useLocalStorage("ll-name", "");

  if (!course) return <main><p>Course not found.</p></main>;
  const complete = course.lessons.every(l => (p.done || {})[l.id]);

  if (!complete)
    return (
      <main>
        <p className="card">Finish all lessons to unlock your certificate.</p>
        <Link to={`/learn/${course.id}`}>Go to lessons</Link>
      </main>
    );

  return (
    <main>
      <div className="noprint row">
        <input placeholder="Your name" value={name} onChange={e => setName(e.target.value)} />
        <button onClick={() => window.print()}>Print / Save as PDF</button>
      </div>
      <div className="cert">
        <p>Certificate of completion</p>
        <h1>{name || "Your name"}</h1>
        <p>has completed</p>
        <h2>{course.title}</h2>
        <p>{new Date().toLocaleDateString()} · Instructor {course.instructor.name}</p>
      </div>
    </main>
  );
}
