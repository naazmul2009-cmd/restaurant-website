function Booking() {
  return (
    <section className="px-8 py-20">

      <h2 className="text-4xl font-bold text-center">
        Book Your Table
      </h2>

      <div className="max-w-xl mx-auto mt-10 space-y-4">

        <input
          className="w-full bg-gray-900 p-4 rounded-xl"
          placeholder="Your Name"
        />

        <input
          className="w-full bg-gray-900 p-4 rounded-xl"
          placeholder="Phone Number"
        />

        <input
          className="w-full bg-gray-900 p-4 rounded-xl"
          placeholder="Date"
        />

        <button className="bg-white text-black px-8 py-3 rounded-full">
          Reserve Now
        </button>

      </div>

    </section>
  );
}

export default Booking;