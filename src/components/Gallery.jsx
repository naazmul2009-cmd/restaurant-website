function Gallery() {

  const images = [
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836",
    "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f",
    "https://images.unsplash.com/photo-1547592180-85f173990554"
  ];

  return (
    <section className="px-8 py-20">

      <h2 className="text-5xl font-bold text-center mb-12">
        Gallery
      </h2>


      <div className="grid md:grid-cols-3 gap-8">

        {images.map((img)=>(
          <img
            key={img}
            src={img}
            className="rounded-3xl h-80 w-full object-cover"
          />
        ))}

      </div>

    </section>
  );
}

export default Gallery;