import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Menu from "./components/Menu";
import Gallery from "./components/Gallery";
import About from "./components/About";
import Booking from "./components/Booking";
import Reviews from "./components/Reviews";
import Order from "./components/Order";
import Features from "./components/Features";
import Newsletter from "./components/Newsletter";
import Contact from "./components/Contact";


function App() {
  return (
    <div className="min-h-screen bg-black text-white">

      <Navbar />

      <Hero />

      <Features />

      <Menu />

      <Gallery />

      <About />

      <Booking />

      <Reviews />

      <Order />

      <Newsletter />

      <Contact />


      <footer className="border-t border-gray-800 py-10 text-center">

        <h3 className="text-3xl font-bold">
          TasteHub
        </h3>

        <p className="text-gray-400 mt-3">
          Premium Restaurant Experience
        </p>

        <p className="text-gray-500 mt-2">
          © 2026 TasteHub. All Rights Reserved.
        </p>

      </footer>

    </div>
  );
}

export default App;