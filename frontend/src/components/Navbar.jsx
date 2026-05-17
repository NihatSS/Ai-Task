import { NavLink } from "react-router-dom";
import { BrainCircuit } from "lucide-react";

const navLinkClass = ({ isActive }) =>
  `rounded-md px-3 py-2 text-sm font-medium transition ${
    isActive ? "bg-teal-400/15 text-teal-200" : "text-slate-300 hover:bg-white/5 hover:text-white"
  }`;

const Navbar = () => {
  return (
    <header className="border-b border-white/10 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <NavLink to="/" className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-teal-400 text-slate-950 shadow-glow">
            <BrainCircuit size={22} />
          </span>
          <div>
            <p className="text-base font-semibold leading-tight">AI Exam Cheating Detector</p>
            <p className="text-xs text-slate-400">Writing authenticity analysis</p>
          </div>
        </NavLink>
        <nav className="flex items-center gap-2">
          <NavLink to="/" className={navLinkClass}>
            Analyze
          </NavLink>
          <NavLink to="/history" className={navLinkClass}>
            History
          </NavLink>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
