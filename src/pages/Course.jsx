import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { courses } from "../data/courses";

export default function Course() {
  const { id } = useParams();
  const course = courses.find(c => c.id === Number(id));
  const [open, setOpen] = useState(0);

  if (!course) return <main><p>Course not found.</p></main>;
  const { instructor } = course;

  return (
    <main>
      <Link to="/">← Catalog</Link>
      <h1>{course.title}</h1>
      <p>{course.category} · {course.level} · ★ {course.rating}</p>
      <Link className="btn" to={`/learn/${course.id}`}>Start learning</Link>
      <Link className="btn" to={`/quiz/${course.id}`}>Take quiz</Link>{" "}
      <Link className="btn" to={`/certificate/${course.id}`}>Certificate</Link>

      <div className="card">
        <h3>Instructor</h3>
        <b>{instructor.name}</b> · {instructor.role}
        <p>{instructor.bio}</p>
      </div>

      <h2>Syllabus</h2>
      {course.lessons.map((l, i) => (
        <div className="card" key={l.id}>
          <button className="plain" aria-expanded={open === i}
            onClick={() => setOpen(open === i ? -1 : i)}>
            {i + 1}. {l.title}
          </button>
          {open === i && <p>Covers {l.title.toLowerCase()}.</p>}
        </div>
      ))}
    </main>
  );
}