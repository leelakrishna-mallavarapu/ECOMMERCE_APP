import React from "react";
import banner from "../assets/banner.gif";
import "./Hero.css";

function Hero() {
  return (
    <section className="hero">
      <div className="hero-text">
        <h1>Big Summer Sale</h1>

        <p>
          Up to 50% OFF on Electronics, Fashion,
          Shoes and Accessories.
        </p>

        <button>Shop Now</button>
      </div>

      <img src={banner} alt="Banner" />
    </section>
  );
}

export default Hero;