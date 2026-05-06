import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import Accueil from "./pages/Accueil";
import Header from "./components/Header";
import Canvas from "./components/PowderSim/Canvas";
import "./css/styles.css"
import ParticleSim from "./components/ParticleSim/ParticleSim";
import ParticleSimPage from "./components/ParticleSim/PatricleSimPage";
import Parcours from "./pages/Parcours";
import CV from "./pages/CV";
import APropos from "./pages/APropos";
import DeveloppementWeb from "./pages/DeveloppementWeb";
import UnrealEngine from "./pages/UnrealEngine";
import GestionDeProjets from "./pages/GestionDeProjets";
import Android from "./pages/Android";
import MeteorsMap from "./pages/MeteorsMap";

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
  <Header />
    <Routes>
      <Route path="/" element={<Accueil />} />
      <Route path="/powdersim" element={<Canvas />} />
      <Route path="/particlesim" element={<ParticleSimPage />} />
      <Route path="/cv" element={<CV />} />
      <Route path="/parcours" element={<Parcours />} />
      <Route path="/about" element={<APropos />} />
      <Route path="/developpementweb" element={<DeveloppementWeb />} />
      <Route path="/unrealengine" element={<UnrealEngine />} />
      <Route path="/android" element={<Android />} />
      <Route path="/meteorsmap" element={<MeteorsMap />} />
    </Routes>
  </BrowserRouter>,
);