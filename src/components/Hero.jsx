import { Star } from "lucide-react";

const Hero = () => {
  return (
    <section
      id="home"
      className="pt-16 bg-gradient-to-r from-[#2F3E55] to-[#3D4A82] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-bold mb-6">
              Bienvenido a <span className="felixi">Marina Azul</span>
            </h1>
            <p className="text-xl mb-8 text-blue-100">
              Vive lujo y tranquilidad en nuestro paraíso frente al mar. Donde
              cada momento se convierte en un recuerdo inolvidable.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-white text-[#2F3E55] px-8 py-3 rounded-lg font-semibold hover:bg-[#B0B9E6] transition-colors">
                Reserva tu Estancia
              </button>
              <button className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-[#2F3E55] transition-colors">
                Ver Galería
              </button>
            </div>
          </div>
          <div className="relative">
            <img
              src="/img/portada.jpg"
              alt="Resort Marina Azul"
              className="rounded-lg shadow-2xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-[#CFBA9E] text-[#2F3E55] px-6 py-3 rounded-lg shadow-lg">
              <div className="flex items-center">
                <Star className="text-yellow-600 fill-current" size={20} />
                <span className="ml-2 font-bold">4.9/5</span>
              </div>
              <p className="text-sm">Reseñas Excepcionales</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
