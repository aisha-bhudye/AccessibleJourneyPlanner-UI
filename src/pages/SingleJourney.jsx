import { Link } from "react-router";
import SimpleForm from "../components/SimpleForm";
import SimpleShortestPath from "../components/SimpleShortestPath";

export const SingleJourney = () => (
  <div className="relative font-lato antialiased">
    <main className="relative min-h-screen flex flex-col justify-center bg-slate-50 overflow-hidden">
      <div className="w-full max-w-6xl mx-auto px-4 md:px-6 py-24">
        <div className="flex flex-col justify-center divide-y divide-slate-200 [&>*]:py-16">
          <div className="w-full max-w-3xl mx-auto">

            {/* Header */}
            <div className="flex flex-col items-center mb-8">
              <h1 className="text-3xl font-bold text-slate-900 mb-4 text-center">
                Flexible Journey Planner
              </h1>
              <nav className="flex gap-6 text-sm font-medium">
                <Link to="/single" className="text-indigo-600 border-b-2 border-indigo-600 pb-0.5">
                  Single Journey
                </Link>
                <Link to="/compare" className="text-slate-500 hover:text-indigo-600 transition-colors">
                  Compare Journeys
                </Link>
              </nav>
            </div>

            <SimpleForm columnId="Single" />
            <SimpleShortestPath columnId="Single" />
          </div>
        </div>
      </div>
    </main>
  </div>
);