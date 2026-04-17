import { Link } from "react-router";
import CompareForm from "../components/CompareForm";
import CompareShortestPaths from "../components/CompareShortestPaths";

const Column = ({ columnId, label }) => (
  <div className="flex flex-col w-full">
    <h2 className="text-base font-semibold text-slate-500 uppercase tracking-widest mb-6">
      {label}
    </h2>
    <CompareForm columnId={columnId} />
    <CompareShortestPaths columnId={columnId} />
  </div>
);

export const CompareJourneys = () => (
  <div className="relative font-lato antialiased">
    <main className="relative min-h-screen flex flex-col justify-center bg-slate-50 overflow-hidden">
      <div className="w-full max-w-6xl mx-auto px-4 md:px-6 py-24">

        {/* Header */}
        <div className="flex flex-col items-center mb-12">
          <h1 className="text-3xl font-bold text-slate-900 mb-4 text-center">
            Flexible Journey Planner
          </h1>
          <nav className="flex gap-6 text-sm font-medium">
            <Link to="/single" className="text-slate-500 hover:text-indigo-600 transition-colors">
              Single Journey
            </Link>
            <Link to="/compare" className="text-indigo-600 border-b-2 border-indigo-600 pb-0.5">
              Compare Journeys
            </Link>
          </nav>
        </div>

        <div className="flex flex-col md:flex-row gap-y-16">
          {/* Left column */}
          <div className="flex-1 md:pr-12">
            <Column columnId="A" label="Option A" />
          </div>

          {/* Vertical divider — only visible on md+ */}
          <div className="hidden md:block w-px bg-slate-200 self-stretch mx-auto" />

          {/* Right column */}
          <div className="flex-1 md:pl-12">
            <Column columnId="B" label="Option B" />
          </div>
        </div>
      </div>
    </main>
  </div>
);