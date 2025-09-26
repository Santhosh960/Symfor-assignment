
export default function Features() {
  const features = [
    { title: "Farm Fresh", desc: "Locally sourced organic ingredients" },
    { title: "Chef Specials", desc: "Daily creations by award-winning chefs" },
    { title: "Eco Friendly", desc: "Sustainable packaging and practices" }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-shadow-black mb-12">Deliciousness to our inbox</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <div key={i} className="text-center p-6 border rounded-xl hover:shadow-lg transition">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}