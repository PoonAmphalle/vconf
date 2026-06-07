import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/temp";
import Registration from "./pages/Registration";

function App() {
  return (
    <BrowserRouter> 
    <Navbar />

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Registration" element={<Registration />} />
    </Routes>
    </BrowserRouter> 
  );
} 

export default App;