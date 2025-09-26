export default function Category(){
    const dishes=[
        {ImageUrl: "",title:"BreakFast"},
        {ImageUrl: "",title:"Lunch"},
        {ImageUrl: "",title:"Snacks"},
        {ImageUrl: "",title:"Vegan"},
        {ImageUrl: "",title:"Desert"},
        {ImageUrl: "",title:"Chocolates"},
    ]

    return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-black text-center mb-12">Categories</h2>
        <div className="grid md:grid-cols-6 gap-8">
          {dishes.map((dish, i) => (
            <div key={i} className="text-center p-6 border rounded-xl hover:shadow-lg transition">
              <h3 className="text-xl font-bold text-black mb-2">{dish.title}</h3>
            </div>
          ))}
        </div>
      </div>
    </section>
  );

}