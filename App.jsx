import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Navbar from "./components/Navabar";
import Footer from "./components/Footer";
import decore from "./assets/decore.png";

const App = () => {
  return (
    <>
      <div className="relative overflow-hidden">

        {/* BACKGROUND SHAPE */}
        <img
          src={decore}
          alt="background-shape"
          className="absolute -top-24 -right-40 w-[750px] -z-10"
        />

        {/* NAVBAR */}
        <div className="relative z-20">
          <Navbar />
        </div>

        {/* ROUTES */}
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>

        {/* FOOTER */}
        <Footer />

      </div>
    </>
  );
};

export default App;
