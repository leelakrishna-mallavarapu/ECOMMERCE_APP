import React from "react";
import ProductCard from "../components/ProductCard";

import product1 from "../assets/product1.jpg";
import product2 from "../assets/product2.jpg";
import product3 from "../assets/product3.jpg";
import product4 from "../assets/product4.jpg";

function Products() {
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
      name: "Smart Watch",
      price: 79,
      image: product4,
    },
  ];

  const addToCart = (product) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    alert(product.name + " added to cart");
  };

  return (
  <div className="products">
    <h1>Our Products</h1>

    <div className="product-container">
      {products.map((item) => (
        <ProductCard
          key={item.id}
          product={item}
          addToCart={addToCart}
        />
      ))}
    </div>
  </div>
);
}
export default Products;