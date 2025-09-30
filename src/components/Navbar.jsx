import { useState } from "react";
import { Menu, X } from "lucide-react";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: "Inicio", href: "#home" },
    { name: "Habitaciones", href: "#rooms" },
    { name: "Servicios", href: "#amenities" },
    { name: "Galería", href: "#gallery" },
    { name: "Contacto", href: "#contact" },
  ];

  return (
    <nav className="bg-[#F7F2E5] shadow-lg fixed w-full z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <a href="#" className="flex-shrink-0">
              <img src="/logo.png" alt="logo" className="w-40 h-auto" />
            </a>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-gray-900 hover:text-[#3D4A82] px-3 py-2 text-sm font-medium transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <button className="bg-[#3D4A82] text-white px-4 py-2 rounded-lg hover:bg-[#2F3E55] transition-colors">
                Reservar Ahora
              </button>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-900 hover:text-[#3D4A82] focus:outline-none"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden bg-[#F7F2E5] border-t">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-gray-900 hover:text-[#3D4A82] block px-3 py-2 text-base font-medium"
              >
                {link.name}
              </a>
            ))}
            <button className="w-full bg-[#3D4A82] text-white px-4 py-2 rounded-lg hover:bg-[#2F3E55] transition-colors mt-2">
              Reservar Ahora
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
