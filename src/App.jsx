import DropDownListBox from "./components/DropDownListBox";
import ShortestPath from "./components/ShortestPath";

const Column = ({ columnId, label }) => (
  <div className="flex flex-col w-full">
    <h2 className="text-base font-semibold text-slate-500 uppercase tracking-widest mb-6">
      {label}
    </h2>
    <DropDownListBox columnId={columnId} />
    <ShortestPath columnId={columnId} />
  </div>
);

function App() {
  return (
    <div className="relative font-lato antialiased">
      <main className="relative min-h-screen flex flex-col justify-center bg-slate-50 overflow-hidden">
        <div className="w-full max-w-6xl mx-auto px-4 md:px-6 py-24">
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
}

export default App;