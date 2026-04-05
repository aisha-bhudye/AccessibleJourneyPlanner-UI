
import { AllStops } from "./pages/AllStops";
import { Summary } from "./pages/Summary";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AllStops />} />
        <Route path="/summary" element={<Summary />} />    
        <Route path="/allStops" element={<AllStops />} />   
      </Routes>
    </BrowserRouter>
  );
}

export default App;
