

export default function Menu() {
  const menuItems = [
    {name: "Burger", price:"$5", category:"Snacks"},
    { name: "Truffle Pasta", price: "$18", category: "Main Course" },
    { name: "Avocado Toast", price: "$12", category: "Breakfast" },
    { name: "Chocolate Lava Cake", price: "$10", category: "Dessert" }
  ];

  return (
    <section id="menu" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-black mb-12">Simple and Tasty Recipes</h2>
        <div className="max-w-4xl mx-auto space-y-6">
          {menuItems.map((item, i) => (
            <div key={i} className="flex flex-col md:flex-row justify-between items-start md:items-center p-6 bg-white rounded-xl shadow-sm">
              <div>
                <h3 className="text-xl text-orange-500 font-bold">{item.name}</h3>
                <p className="text-gray-600">{item.category}</p>
              </div>
              <span className="text-primary text-black font-bold text-lg mt-2 md:mt-0">{item.price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}