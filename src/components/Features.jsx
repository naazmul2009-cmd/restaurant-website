function Features() {

  const items = [
    "Fresh Ingredients",
    "Fast Delivery",
    "Premium Quality"
  ];


  return (
    <section className="px-8 py-20">

      <div className="grid md:grid-cols-3 gap-6">

        {items.map((item)=>(
          <div className="bg-gray-900 p-8 rounded-3xl text-center">

            <h3 className="text-2xl font-bold">
              {item}
            </h3>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Features;