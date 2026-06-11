// src/ItemDetail.js
import React from "react";
import { useParams, Link } from "react-router-dom";
import { menuItems } from "./MenuData";

const ItemDetail = () => {
  const { slug } = useParams();
  
  // Find item matching the URL route parameter ID
  const item = menuItems.find((p) => p.slug === slug);

  if (!item) {
    return (
      <div className="text-center p-10">
        <h2 className="text-2xl font-bold mb-4">Item Not Found</h2>
        <Link to="/menu" className="text-rose-600 underline">Back to Menu</Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-6 font-sans">
      <Link to="/menu" className="inline-block text-rose-600 font-semibold mb-6 hover:underline">
        ← Back to Menu
      </Link>
      <div className="flex flex-col md:flex-row gap-8 bg-white rounded-3xl shadow-xl overflow-hidden p-6">
        <img src={item.image} alt={item.name} className="w-full md:w-1/2 h-80 object-cover rounded-2xl" />
        <div className="flex flex-col justify-between py-2">
          <div>
            <span className="bg-rose-100 text-rose-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
              {item.category}
            </span>
            <h1 className="text-3xl font-bold mt-3 mb-2">{item.name}</h1>
            <p className="text-2xl font-bold text-rose-600 mb-4">{item.price}</p>
            <p className="text-gray-600 leading-relaxed mb-6">{item.desc}</p>
          </div>
          <button className="w-full bg-rose-600 text-white py-3 rounded-xl font-semibold hover:bg-rose-700 transition-colors duration-300 cursor-pointer">
            Add to Order
          </button>
        </div>
      </div>
    </div>
  );
};

export default ItemDetail;
