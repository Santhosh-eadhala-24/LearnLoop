import { Routes, Route, Link } from "react-router-dom";
import Catalog from "./pages/Catalog";
import Course from "./pages/Course";
import Learn from "./pages/Learn";
import Quiz from "./pages/Quiz";
import Progress from "./pages/Progress";
import Certificate from "./pages/Certificate";

export default function App() {
  return (
    <>
      <nav>
        <b>LearnLoop</b>
        <Link to="/">Catalog</Link>
        <Link to="/progress">My progress</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Catalog />} />
        <Route path="/course/:id" element={<Course />} />
        <Route path="/learn/:id" element={<Learn />} />
        <Route path="/quiz/:id" element={<Quiz />} />
        <Route path="/progress" element={<Progress />} />
        <Route path="/certificate/:id" element={<Certificate />} />
      </Routes>
    </>
  );
}