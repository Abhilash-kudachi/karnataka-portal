export default function Hero() {
  return (
    <section className="relative h-[70vh] flex items-center justify-center bg-yellow-600 overflow-hidden">
      <div className="absolute inset-0 bg-black/40 z-10" />
      <img 
        src="https://images.unsplash.com/photo-1631714712922-eaa39e4452fa?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8a2FybmF0YWthfGVufDB8fDB8fHww" 
        alt="Vidhana Soudha" 
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="relative z-20 text-center text-white px-4">
        <h1 className="text-5xl md:text-7xl font-bold mb-4">One State. Many Worlds.</h1>
        <p className="text-xl md:text-2xl max-w-2xl mx-auto">
          Explore the heritage of Hampi, the tech of Bengaluru, and the beauty of the Western Ghats.
        </p>
        <button className="mt-8 px-8 py-3 bg-yellow-500 hover:bg-yellow-400 text-black font-semibold rounded-lg transition">
          Explore Tourism
        </button>
      </div>
    </section>
  );
}