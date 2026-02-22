import { BrowserRouter, Routes, Route } from "react-router-dom";
import CreatorPortfolio from "./pages/CreatorPortfolio";

// Configuration du routing principal
function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* Route dynamique pour chaque créateur */}
        <Route path="/creators/:creatorId" element={<CreatorPortfolio />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;