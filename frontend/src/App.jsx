import { BrowserRouter, Routes, Route } from "react-router-dom";

const Home = () => (
  <div style={{color:"#00ff88",background:"#0a0a0a",height:"100vh",display:"flex",alignItems:"center",justifyContent:"center",fontFamily:"Inter,sans-serif",fontSize:"2rem"}}>
    TRANSPARENCIA BR - BASE PRONTA
  </div>
);
const Ranking = () => null;
const Dossie  = () => null;

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/"             element={<Home />} />
        <Route path="/ranking"      element={<Ranking />} />
        <Route path="/deputado/:id" element={<Dossie />} />
      </Routes>
    </BrowserRouter>
  );
}
