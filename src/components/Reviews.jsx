function Reviews() {

  const reviews = [
    "Amazing food and service!",
    "Best restaurant experience.",
    "Loved the taste!"
  ];


  return (
    <section className="px-8 py-20">

      <h2 className="text-4xl font-bold">
        Customer Reviews
      </h2>


      <div className="grid md:grid-cols-3 gap-6 mt-10">

        {reviews.map((review) => (

          <div className="bg-gray-900 p-6 rounded-2xl">

            <p>
              ⭐⭐⭐⭐⭐
            </p>

            <p className="mt-4 text-gray-300">
              {review}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Reviews;