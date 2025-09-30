const GallerySection = () => {
  return (
    <section id="gallery" className="py-20 bg-[#F7F2E5]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-[#2F3E55] mb-4">Galería</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Explora la belleza de Marina Azul a través de nuestra galería de
            imágenes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <div
              key={item}
              className="aspect-square overflow-hidden rounded-lg border border-[#E0DAD0] hover:border-[#B0B9E6] transition-colors"
            >
              <img
                src={`/img/galeria-${item}.jpg`}
                alt={`Galería ${item}`}
                className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
                onError={(e) => {
                  e.target.src = `https://placehold.co/300x300/3D4A82/FFFFFF?text=Galeria+${item}`;
                }}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GallerySection;
