import "./App.css";
import Navbar from "./Project/Components/Navbar";
import "./Project/Css/Main.scss";
import "./Project/Css/Style.css";
import { Routes, Route } from "react-router-dom";
import Home from "./Project/Pages/Home";
import About from "./Project/Pages/About";
import Footer from "./Project/Components/Footer";
import Login from "./Project/Pages/Login";

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;
