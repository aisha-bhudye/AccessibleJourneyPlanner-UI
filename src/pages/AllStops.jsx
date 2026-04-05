import AllStopsForm from "../components/AllStopsForm";
import AllStopsShortestPath from "../components/AllStopsShortestPath";

export const AllStops = () => (
  <div className="relative font-lato antialiased">
    <main className="relative min-h-screen flex flex-col justify-center bg-slate-50 overflow-hidden">
      <div className="w-full max-w-6xl mx-auto px-4 md:px-6 py-24">
        <div className="flex flex-col justify-center divide-y divide-slate-200 [&>*]:py-16">
          <div className="w-full max-w-3xl mx-auto">
            <AllStopsForm />
            <AllStopsShortestPath />
          </div>
        </div>
      </div>
    </main>
  </div>
);
