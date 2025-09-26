export default function Footer() {
  const menuItems = [
    {name: "Burger", price:"$5", category:"Snacks"},
    { name: "Truffle Pasta", price: "$18", category: "Main Course" },
    { name: "Avocado Toast", price: "$12", category: "Breakfast" },
    { name: "Chocolate Lava Cake", price: "$10", category: "Dessert" }
  ];

  return (
    <section id="menu" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-black mb-12">Checkout @Foodieland on Instagram</h2>
            <p className="text-black text-center" >Lorem. ipsum dolor sit amet, consectetuipisicing elit,<br/> sed do eiusmod tempor incididunt ut labore et dolore magna aliqut ad minim </p>
            
      </div>
      <button className="btn-primary font-bold  text-black">Visit Our Instagram</button>
   
       </section>
  );
}