// import React from 'react'
// import ReactDOM from 'react-dom'
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
// import Accueil from './pages/Accueil'



// function MainRouter(){
//   return (
//         <Routes>
//             <Route path="*" element={<Error />} />
//             <Route path="/" element={<Accueil />} />
//             {/* <Route path="/logement/:id/" element={<React.Suspense fallback={<div>Loading...</div>}><Logement /></React.Suspense>} /> */}
//         </Routes>
// )
// }
// export default MainRouter

import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router";
import Accueil from "./pages/Accueil";
import ParticleSim from "./components/ParticleSim/ParticleSim";

const root = document.getElementById("root");

ReactDOM.createRoot(root).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Accueil />} />
      <Route path="/canvas" element={<Canvas />} />
      <Route path="/particlesim" element={<ParticleSim />} />
    </Routes>
  </BrowserRouter>,
);