const Footer = () => {
  return (
    <footer className="bg-[#2F3E55] text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <a href="#" className="flex-shrink-0">
              <img src="./img/footer.png" alt="logo" className="w-40 h-auto" />
            </a>
            <p className="text-gray-400">
              Resort de lujo frente al mar que ofrece experiencias inolvidables
              y hospitalidad de clase mundial.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2 text-gray-400">
              <li>
                <a
                  href="#home"
                  className="hover:text-[#B0B9E6] transition-colors"
                >
                  Inicio
                </a>
              </li>
              <li>
                <a
                  href="#rooms"
                  className="hover:text-[#B0B9E6] transition-colors"
                >
                  Habitaciones
                </a>
              </li>
              <li>
                <a
                  href="#amenities"
                  className="hover:text-[#B0B9E6] transition-colors"
                >
                  Servicios
                </a>
              </li>
              <li>
                <a
                  href="#gallery"
                  className="hover:text-[#B0B9E6] transition-colors"
                >
                  Galería
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Servicios</h4>
            <ul className="space-y-2 text-gray-400">
              <li>Servicio a la Habitación</li>
              <li>Conserjería</li>
              <li>Spa & Bienestar</li>
              <li>Planificación de Eventos</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-4">Síguenos</h4>
            <div className="flex space-x-4">
              <div className="w-10 h-10 bg-[#3D4A82] rounded-full flex items-center justify-center hover:bg-[#2F3E55] transition-colors cursor-pointer">
                <span className="font-bold">f</span>
              </div>
              <div className="w-10 h-10 bg-[#B0B9E6] rounded-full flex items-center justify-center hover:bg-[#3D4A82] transition-colors cursor-pointer">
                <span className="font-bold">t</span>
              </div>
              <div className="w-10 h-10 bg-[#CFBA9E] rounded-full flex items-center justify-center hover:bg-[#B0B9E6] transition-colors cursor-pointer">
                <span className="font-bold">i</span>
              </div>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Marina Azul. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
