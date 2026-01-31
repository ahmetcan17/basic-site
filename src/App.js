import { useEffect } from "react";
import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import LoveLetter from "./pages/LoveLetter";
import Portfolio from "./pages/Portfolio";

function App() {
  return (
    <div className="App font-sans">
      <BrowserRouter>
        <Routes>
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/" element={<LoveLetter />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
