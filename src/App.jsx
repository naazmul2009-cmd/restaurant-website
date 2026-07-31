import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import Menu from "./components/Menu";
import Gallery from "./components/Gallery";
import About from "./components/About";
import Booking from "./components/Booking";
import Reviews from "./components/Reviews";
import Order from "./components/Order";
import Newsletter from "./components/Newsletter";
import Contact from "./components/Contact";
import Footer from "./components/Footer";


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

      <Footer />

    </div>
  );
}

export default App;