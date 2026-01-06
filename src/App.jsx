import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import MenuSection from "./components/MenuSection";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-black text-white overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <MenuSection />
      <Footer />
    </div>
  );
}

export default App;
