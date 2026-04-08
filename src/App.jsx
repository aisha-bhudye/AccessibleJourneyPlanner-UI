
import { SingleJourney } from "./pages/SingleJourney";
import { CompareJourneys } from "./pages/CompareJourneys";
import { BrowserRouter, Routes, Route, Navigate } from "react-router";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<SingleJourney />} />
        <Route path="/compare" element={<CompareJourneys />} />    
        <Route path="/single" element={<SingleJourney />} />   
      </Routes>
    </BrowserRouter>
  );
}

export default App;
