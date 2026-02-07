import { Routes, Route, Link } from "react-router-dom";
import TodoList from "./pages/TodoList";
import TodoDetail from "./pages/TodoDetail";
import "./App.css";

function App() {
  return (
    <div className="app-shell min-h-screen text-slate-100">
      <header className="sticky top-0 z-20 border-b border-slate-800/70 bg-slate-900/60 backdrop-blur">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-3 text-base sm:text-lg font-semibold tracking-tight"
          >
            <span className="leading-tight">Home</span>
          </Link>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="panel p-4 sm:p-6 space-y-4">
          <Routes>
            <Route path="/" element={<TodoList />} />
            <Route path="/todos/:id" element={<TodoDetail />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}

export default App;
