import { Routes, Route } from "react-router-dom";
import Home from "./Pages/Home";
import Testimonios from "./Pages/Testimonios";
import Mascotas from "./Pages/Mascotas";
import Contactos from "./Pages/Contactos";
import Navbar from "./Components/Navbar";
import Footer from "./Components/Footer";
import Productos from "./Pages/Productos";

function App() {
  return (
    <>
      <div className="App-body">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/mascotas" element={<Mascotas />} />
          <Route path="/testimonios" element={<Testimonios />} />
          <Route path="/contactos" element={<Contactos />} />
          <Route path="/productos" element={<Productos />} />
        </Routes>
        <Footer />
      </div>
    </>
  );
}

export default App;
