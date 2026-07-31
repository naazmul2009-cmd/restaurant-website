function Hero() {
  return (
    <section className="pt-32 px-8 min-h-screen grid md:grid-cols-2 gap-10 items-center">

      <div>
        <h1 className="text-6xl font-bold">
          Taste The Best
          <span className="text-orange-500"> Food</span>
        </h1>

        <p className="mt-6 text-gray-400 text-xl">
          Experience premium dishes with modern restaurant vibes.
        </p>

        <button className="mt-8 bg-orange-500 text-black px-10 py-4 rounded-full font-bold">
          Order Now
        </button>
      </div>


      <img
        src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4"
        className="rounded-3xl"
      />

    </section>
  );
}

export default Hero;