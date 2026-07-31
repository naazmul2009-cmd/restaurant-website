function Features() {
  return (
    <section className="px-8 py-20 grid md:grid-cols-3 gap-8">

      <div className="bg-white/10 p-8 rounded-3xl">
        <h2 className="text-2xl font-bold">Fresh Food</h2>
        <p className="text-gray-400 mt-3">
          Quality ingredients everyday.
        </p>
      </div>

      <div className="bg-white/10 p-8 rounded-3xl">
        <h2 className="text-2xl font-bold">Fast Service</h2>
        <p className="text-gray-400 mt-3">
          Quick and professional service.
        </p>
      </div>

      <div className="bg-white/10 p-8 rounded-3xl">
        <h2 className="text-2xl font-bold">Premium Taste</h2>
        <p className="text-gray-400 mt-3">
          Unforgettable experience.
        </p>
      </div>

    </section>
  );
}

export default Features;