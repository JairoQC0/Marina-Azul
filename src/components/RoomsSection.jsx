import { Star } from "lucide-react";

const RoomsSection = () => {
  const rooms = [
    {
      id: 1,
      name: "Suite con Vista al Mar",
      price: 299,
      image: "/img/suite.jpg",
      features: ["Cama King", "Balcón Privado", "Vista al Mar", "Mini Bar"],
      rating: 4.9,
    },
    {
      id: 2,
      name: "Habitación Deluxe",
      price: 189,
      image: "/img/habitacion.jpg",
      features: ["Cama Queen", "Vista a la Ciudad", "Escritorio", "Cafetera"],
      rating: 4.7,
    },
    {
      id: 3,
      name: "Suite Familiar",
      price: 349,
      image: "/img/familiar.jpg",
      features: [
        "Dos Camas Queen",
        "Sala de Estar Separada",
        "Kitchenette",
        "Vista al Mar",
      ],
      rating: 4.8,
    },
  ];

  return (
    <section id="rooms" className="py-20 bg-[#F7F2E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#2F3E55] mb-4">
            Nuestras Habitaciones
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Descubre nuestras habitaciones diseñadas para combinar confort,
            estilo y vistas impresionantes al mar.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {rooms.map((room) => (
            <div
              key={room.id}
              className="bg-[#FFFFFF] rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow"
            >
              <img
                src={room.image}
                alt={room.name}
                className="w-full h-64 object-cover"
              />
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-[#2F3E55]">
                    {room.name}
                  </h3>
                  <div className="flex items-center bg-[#CFBA9E] text-[#2F3E55] px-2 py-1 rounded">
                    <Star className="fill-current text-yellow-400" size={16} />
                    <span className="ml-1 font-semibold">{room.rating}</span>
                  </div>
                </div>
                <p className="text-2xl font-bold text-[#3D4A82] mb-4">
                  ${room.price}
                  <span className="text-lg text-gray-600">/noche</span>
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {room.features.map((feature, index) => (
                    <span
                      key={index}
                      className="bg-[#E0DAD0] text-[#2F3E55] px-3 py-1 rounded-full text-sm"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                <button className="w-full bg-[#3D4A82] text-white py-3 rounded-lg hover:bg-[#2F3E55] transition-colors font-semibold">
                  Reservar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default RoomsSection;
