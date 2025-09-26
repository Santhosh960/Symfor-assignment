export default function Hero() {
  return (
    <section className="relative bg-gray-100">
      <div className="h-[70vh] bg-gradient-to-r from-primary/20 to-secondary/20">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')" }}
        ></div>
        <div className="absolute inset-0 bg-black/40"></div>
        
        <div className="relative container mx-auto px-4 h-full flex items-center">
          <div className="max-w-2xl text-white">
            <h1 className="text-4xl md:text-6xl font-bold mb-4">Spicy Delicious Chicken Wings</h1>
            <p className="text-xl mb-8">the finest flavors from around the world in our curated menu</p>
            <button className="bg-primary hover:bg-primary/90 text-white font-bold py-3 px-8 rounded-full transition transform hover:scale-105">
              Explore Menu
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}