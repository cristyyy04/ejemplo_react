import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navbar } from "./components/Navbar";
import { Inicio } from "./views/Inicio";
import { Servicios } from "./views/Servicios";
import { Contacto } from "./views/Contacto";

import "./style.css";

export function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <Routes>
        <Route path="/" element={<Inicio />} />

        <Route
          path="/servicios"
          element={<Servicios />}
        />
        <Route
          path="/contacto"
          element={<Contacto />}
        />
      </Routes>

    </BrowserRouter>
  );
}

