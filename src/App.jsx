import { Routes, Route, Navigate } from "react-router";
import CharacterList from "./pages/CharacterList";
import CharacterDetails from "./pages/CharacterDetails";

function App() {
  return (
    <Routes>
      <Route path="/" element={<CharacterList />} />
      <Route path="/character/:id" element={<CharacterDetails />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;
