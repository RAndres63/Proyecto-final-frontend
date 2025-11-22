import { BrowserRouter, Routes, Route } from "react-router-dom";
import Juegos from "./pages/juegos";
import JuegoDetalle from "./pages/juegodetalle";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Juegos />} />
        <Route path="/juego/:id" element={<JuegoDetalle />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
