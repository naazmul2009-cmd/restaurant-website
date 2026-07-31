function Button({ text }) {
  return (
    <button className="bg-white text-black px-8 py-3 rounded-full hover:scale-105 transition">
      {text}
    </button>
  );
}

export default Button;