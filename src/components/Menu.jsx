function Menu() {

  const foods = [
    {
      name: "Italian Pizza",
      price: "$12",
      img: "https://images.unsplash.com/photo-1513104890138-7c749659a591"
    },
    {
      name: "Premium Burger",
      price: "$10",
      img: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd"
    },
    {
      name: "Fresh Pasta",
      price: "$14",
      img: "https://images.unsplash.com/photo-1473093295043-cdd812d0e601"
    }
  ];


  return (
    <section className="px-8 py-20">

      <h2 className="text-4xl font-bold">
        Our Menu
      </h2>


      <div className="grid md:grid-cols-3 gap-8 mt-10">

        {foods.map((food) => (

          <div className="bg-gray-900 rounded-3xl overflow-hidden">

            <img
              src={food.img}
              className="h-56 w-full object-cover"
            />

            <div className="p-6">

              <h3 className="text-2xl font-bold">
                {food.name}
              </h3>

              <p className="text-gray-400 mt-3">
                Premium quality food
              </p>

              <p className="mt-4 text-xl">
                {food.price}
              </p>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}

export default Menu;