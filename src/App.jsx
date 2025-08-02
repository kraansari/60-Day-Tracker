import { Link, Routes, Route } from "react-router-dom";
import Lifestyle from "./pages/Lifestyle.jsx";
import Exercise from "./pages/Exercise.jsx";
import Diet from "./pages/Diet.jsx";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <nav className="sticky top-0 z-10 bg-white border-b">
        <div className="max-w-4xl mx-auto px-4 py-3 flex gap-6 font-semibold">
          <Link to="/" className="hover:text-blue-600">Lifestyle</Link>
          <Link to="/exercise" className="hover:text-blue-600">Exercise</Link>
          <Link to="/diet" className="hover:text-blue-600">Diet</Link>
        </div>
      </nav>
      <main className="max-w-4xl mx-auto px-4 py-6">
        <Routes>
          <Route path="/" element={<Lifestyle />} />
          <Route path="/exercise" element={<Exercise />} />
          <Route path="/diet" element={<Diet />} />
        </Routes>
      </main>
    </div>
  );
}
