
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Destinations from "./pages/Destinations";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Tours from "./pages/Tours";
import About from "./pages/About";
import Contact from "./pages/Contact";
import TourDetails from "./pages/TourDetails";


function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
       <Navbar />
        <div className="app-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/destinations" element={<Destinations />} />
            <Route path="tours" element={<Tours />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/tours/:id" element={<TourDetails />} />
          </Routes>
        </div>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;

