import React, { useState } from "react";
import { Link } from "react-router-dom";
import { menuItems } from "./MenuData";

const Menu = () => {
  // Sample Menu Data
  
  const [activeCategory, setActiveCategory] = useState("All");

  // Get unique categories dynamically
  const categories = [
    "All",
    ...new Set(menuItems.map((item) => item.category)),
  ];

  // Filter items based on the selected category
  const filteredItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <div className="max-w-6xl mx-auto p-6 font-sans">
      <h1 className="text-4xl font-bold text-center mb-8">Our Menu</h1>

      {/* Category Buttons */}
      <div className="flex justify-center gap-4 mb-10">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-6 py-2 rounded-full font-semibold transition-colors duration-300 ${
              activeCategory === category
                ? "bg-rose-600 text-white shadow-lg"
                : "bg-gray-100 text-gray-700 hover:bg-gray-200"
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Menu Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-shadow duration-300"
          >
            <img
              src={item.image}
              alt={item.name}
              className="w-full h-56 object-cover"
            />
            <div className="p-5">
              <div className="flex justify-between items-center mb-2">
                <h3 className="text-xl font-bold">{item.name}</h3>
                <span className="text-xl font-semibold text-rose-600">
                  {item.price}
                </span>
              </div>
              <p className="text-gray-600 text-sm mb-4">{item.desc}</p>
              <Link to={`/menu/${item.slug}`}> 
                <button className="w-full bg-rose-600 text-white py-2 rounded-lg font-semibold hover:bg-rose-700 transition-colors duration-300 cursor-pointer">
                Add to Order
              </button>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;