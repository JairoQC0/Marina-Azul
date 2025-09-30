import { MapPin, Phone, Mail } from "lucide-react";

const ContactSection = () => {
  return (
    <section
      id="contact"
      className="py-20 bg-gradient-to-r from-[#2F3E55] to-[#3D4A82] text-white"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-6">Contáctanos</h2>
            <p className="text-xl mb-8 text-blue-100">
              Estamos aquí para ayudarte a planear tu escapada perfecta.
              Escríbenos para reservas, solicitudes especiales o cualquier duda.
            </p>

            <div className="space-y-4">
              <div className="flex items-center">
                <MapPin size={24} className="mr-4 text-blue-200" />
                <span>123 Ocean Drive, Paradise Bay, PB 12345</span>
              </div>
              <div className="flex items-center">
                <Phone size={24} className="mr-4 text-blue-200" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center">
                <Mail size={24} className="mr-4 text-blue-200" />
                <span>reservas@marinaazul.com</span>
              </div>
            </div>
          </div>

          <div className="bg-white/10 backdrop-blur-sm p-8 rounded-xl">
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2">
                  Nombre Completo
                </label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                  placeholder="Escribe tu nombre"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Correo Electrónico
                </label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                  placeholder="Escribe tu correo"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">
                  Mensaje
                </label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-white/20 border border-white/30 text-white placeholder-white/70 focus:outline-none focus:ring-2 focus:ring-white/50"
                  placeholder="¿Cómo podemos ayudarte?"
                ></textarea>
              </div>
              <button
                type="submit"
                className="w-full bg-[#F7F2E5] text-[#2F3E55] px-6 py-3 rounded-lg font-semibold hover:bg-[#B0B9E6] transition-colors"
              >
                Enviar Mensaje
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
