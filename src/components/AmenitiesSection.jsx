import { Waves, Sun, Utensils, Coffee, Wifi, Bath } from "lucide-react";

const AmenitiesSection = () => {
  const amenities = [
    {
      icon: Waves,
      name: "Acceso Privado a la Playa",
      description: "Acceso directo a playas de arena blanca",
    },
    {
      icon: Sun,
      name: "Piscina",
      description: "Piscina con vista al mar",
    },
    {
      icon: Utensils,
      name: "Restaurante Gourmet",
      description: "Mariscos frescos y cocina local",
    },
    {
      icon: Coffee,
      name: "Bar en la Playa",
      description: "Cócteles refrescantes y aperitivos",
    },
    {
      icon: Wifi,
      name: "WiFi Gratis",
      description: "Internet de alta velocidad en todo el hotel",
    },
    {
      icon: Bath,
      name: "Servicios de Spa",
      description: "Tratamientos relajantes y masajes",
    },
  ];

  return (
    <section id="amenities" className="py-20 bg-[#F7F2E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#2F3E55] mb-4">
            Servicios & Comodidades
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Todo lo que necesitas para una estadía perfecta, desde relajación
            hasta aventura.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {amenities.map((amenity, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow border border-[#E0DAD0]"
            >
              <div className="w-12 h-12 bg-[#B0B9E6] rounded-full flex items-center justify-center mb-4">
                <amenity.icon className="text-[#3D4A82]" size={24} />
              </div>
              <h3 className="text-xl font-bold text-[#2F3E55] mb-2">
                {amenity.name}
              </h3>
              <p className="text-gray-600">{amenity.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AmenitiesSection;
