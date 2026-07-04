import React from "react";
import Hero from "../components/Hero";
import ProductCard from "../components/ProductCard";

import product1 from "../assets/product1.jpg";
import product2 from "../assets/product2.jpg";
import product3 from "../assets/product3.jpg";
import product4 from "../assets/product4.jpg";

function Home() {
  const products = [
    {
      id: 1,
      name: "Wireless Headphones",
      price: 59,
      image: product1,
    },
    {
      id: 2,
      name: "Gaming Laptop",
      price: 999,
      image: product2,
    },
    {
      id: 3,
      name: "Smart Watch",
      price: 149,
      image: product3,
    },
    {
      id: 4,
      name: "Running Shoes",
      price: 79,
      image: product4,
    },
  ];

  return (
    <>
      <Hero />

      <h2 style={{ textAlign: "center", marginTop: "30px" }}>
        Featured Products
      </h2>

      <div className="product-container">
        {products.map((item) => (
          <ProductCard key={item.id} product={item} />
        ))}
      </div>
    </>
  );
}

export default Home;