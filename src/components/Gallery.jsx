function Gallery() {

  const images = [
    "https://images.unsplash.com/photo-1547592180-85f173990554",
    "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f",
    "https://images.unsplash.com/photo-1552566626-52f8b828add9",
  ];


  return (

    <section className="px-8 py-20">

      <h2 className="text-4xl font-bold">
        Food Gallery
      </h2>


      <div className="grid md:grid-cols-3 gap-8 mt-10">

        {images.map((image) => (

          <img
            src={image}
            className="rounded-3xl h-64 w-full object-cover hover:scale-105 transition"
          />

        ))}

      </div>

    </section>

  );
}

export default Gallery;