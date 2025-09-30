import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import RoomsSection from "./components/RoomsSection";
import AmenitiesSection from "./components/AmenitiesSection";
import GallerySection from "./components/GallerySection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

const App = () => {
  return (
    <div className="min-h-screen bg-[#F7F2E5]">
      <Navbar />
      <Hero />
      <RoomsSection />
      <AmenitiesSection />
      <GallerySection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default App;
