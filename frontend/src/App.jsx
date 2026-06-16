import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Registration from "./pages/Registration";
import SignOn from "./pages/Sign-On";
import Welcome from "./pages/Welcome";

function App() {
  return (
    <BrowserRouter> 
    <Navbar />

    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/Registration" element={<Registration />} />
      <Route path="/Sign-On" element={<SignOn />} />
      <Route path="/Welcome" element={<Welcome />} />
    </Routes>
    </BrowserRouter> 
  );
} 

export default App;