function Navbar() {
  return (
    <nav className="flex justify-between items-center px-8 py-6 sticky top-0 z-50 bg-black/80 backdrop-blur">

      <h1 className="text-3xl font-bold">
        TasteHub
      </h1>

      <div className="hidden md:flex gap-8 text-gray-300">

        <a href="#" className="hover:text-white">
          Home
        </a>

        <a href="#" className="hover:text-white">
          Menu
        </a>

        <a href="#" className="hover:text-white">
          Gallery
        </a>

        <a href="#" className="hover:text-white">
          Contact
        </a>

      </div>

    </nav>
  );
}

export default Navbar;