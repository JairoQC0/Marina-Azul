export default function Header() {
  return (
    <header className="bg-spaceCadet text-oldLace shadow-md">
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <h1 className="text-2xl font-bold tracking-wide">Marina Azul</h1>
        <nav className="space-x-6">
          <a href="#" className="hover:text-periwinkle">
            Inicio
          </a>
          <a href="#" className="hover:text-khaki">
            Servicios
          </a>
          <a href="#" className="hover:text-marianBlue">
            Contacto
          </a>
        </nav>
      </div>
    </header>
  );
}
