
import DropDownListBox from "./components/DropDownListBox";
import ExampleAPIOutcome from "./components/ExampleAPIOutcome";
import ShortestPath from "./components/ShortestPath";
import Counter from "./components/Counter";


function App() {
  return (   
    <>
      <div className="relative font-inter antialiased">
          <main className="relative min-h-screen flex flex-col justify-center bg-slate-50 overflow-hidden">
              <div className="w-full max-w-6xl mx-auto px-4 md:px-6 py-24">
                  <div className="flex flex-col justify-center divide-y divide-slate-200 [&>*]:py-16">
                      <div className="w-full max-w-3xl mx-auto">   
                        <DropDownListBox />
                        <ShortestPath />
                      </div>
                  </div>
              </div>
          </main>
      </div>   
    </>
  );
}

export default App;
