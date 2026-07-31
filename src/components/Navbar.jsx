function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-black/70 backdrop-blur border-b border-white/10">
      <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">

        <h1 className="text-3xl font-bold">
          Taste<span className="text-orange-500">Hub</span>
        </h1>

        <div className="hidden md:flex gap-8 text-gray-300">
          <a href="#">Home</a>
          <a href="#">Menu</a>
          <a href="#">Gallery</a>
          <a href="#">Contact</a>
        </div>

        <button className="bg-orange-500 text-black px-6 py-3 rounded-full font-bold">
          Book Table
        </button>

      </div>
    </nav>
  );
}

export default Navbar;