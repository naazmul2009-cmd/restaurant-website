function Hero() {
  return (
    <section className="px-8 py-24 grid md:grid-cols-2 gap-12 items-center">

      <div>

        <h2 className="text-5xl md:text-7xl font-bold">
          Premium Food Experience
        </h2>


        <p className="mt-6 text-gray-400 text-xl">
          Delicious meals, modern design and unforgettable taste.
        </p>


        <button className="mt-8 bg-white text-black px-10 py-4 rounded-full hover:scale-105 transition">
          Order Now
        </button>

      </div>


      <img
        src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
        className="rounded-3xl shadow-2xl"
      />

    </section>
  );
}

export default Hero;