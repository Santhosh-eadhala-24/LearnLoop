import { useState, useEffect, useMemo } from "react";
import { Link } from "react-router-dom";
import { courses } from "../data/courses";

const PER_PAGE = 6;
const cats = ["All", ...new Set(courses.map(c => c.category))];

export default function Catalog() {
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("");
  const [level, setLevel] = useState("");
  const [sort, setSort] = useState("rating");
  const [page, setPage] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 250);
    return () => clearTimeout(t);
  }, []);

  const list = useMemo(() => {
    const f = courses.filter(c =>
      c.title.toLowerCase().includes(q.toLowerCase()) &&
      (!cat || c.category === cat) &&
      (!level || c.level === level));
    return f.sort((a, b) => sort === "rating" ? b.rating - a.rating : a.title.localeCompare(b.title));
  }, [q, cat, level, sort]);

  const pages = Math.max(1, Math.ceil(list.length / PER_PAGE));
  const shown = list.slice(page * PER_PAGE, (page + 1) * PER_PAGE);

  return (
    <main>
      <h1>Courses</h1>

      <div className="topics">
        <span className="topics-label">TOPICS</span>
        {cats.map(c => (
          <button key={c}
            className={"pill" + ((cat || "All") === c ? " active" : "")}
            onClick={() => { setCat(c === "All" ? "" : c); setPage(0); }}>
            {c.toUpperCase()}
          </button>
        ))}
      </div>

      <div className="filters">
        <input placeholder="Search courses" value={q}
          onChange={e => { setQ(e.target.value); setPage(0); }} />
        <select value={level} onChange={e => { setLevel(e.target.value); setPage(0); }}>
          <option value="">All levels</option>
          <option>Beginner</option><option>Intermediate</option><option>Advanced</option>
        </select>
        <select value={sort} onChange={e => setSort(e.target.value)}>
          <option value="rating">Top rated</option><option value="title">A to Z</option>
        </select>
      </div>

      {loading ? (
        <div className="grid">
          {[1, 2, 3, 4, 5, 6].map(i => <div key={i} className="skel" />)}
        </div>
      ) : (
        <>
          {shown.length === 0 && <p className="card">No courses match your filters.</p>}
          <div className="grid">
            {shown.map(c => (
              <Link key={c.id} to={`/course/${c.id}`} className="card">
                <div className="row">
                  <span className="tag">{c.category}</span>
                  <span className="tag">{c.level}</span>
                </div>
                <h3>{c.title}</h3>
                <p className="mut">{c.instructor.name} · ★ {c.rating}</p>
              </Link>
            ))}
          </div>
        </>
      )}

      <div className="row" style={{ justifyContent: "center" }}>
        <button disabled={page === 0} onClick={() => setPage(page - 1)}>Prev</button>
        <span className="mut">Page {page + 1} of {pages}</span>
        <button disabled={page >= pages - 1} onClick={() => setPage(page + 1)}>Next</button>
      </div>
    </main>
  );
}