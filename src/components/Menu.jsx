function Menu() {
  const foods = [
    "Burger",
    "Pizza",
    "Pasta",
    "Steak"
  ];

  return (
    <section className="px-8 py-20">

      <h2 className="text-5xl font-bold text-center mb-12">
        Our Menu
      </h2>

      <div className="grid md:grid-cols-4 gap-8">

        {foods.map((food) => (
          <div
            key={food}
            className="bg-white/10 rounded-3xl p-8 text-center hover:scale-105 transition"
          >
            <h3 className="text-2xl font-bold">
              {food}
            </h3>

            <p className="text-gray-400 mt-3">
              Delicious premium {food}
            </p>

            <button className="mt-5 bg-orange-500 text-black px-5 py-2 rounded-full">
              Order
            </button>

          </div>
        ))}

      </div>

    </section>
  );
}

export default Menu;