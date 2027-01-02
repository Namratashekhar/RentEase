import React from "react";
import { Link } from "react-router-dom";
import "./Products.css";

const products = [
  {
    id: 1,
    name: "Comfortable Sofa",
    category: "Furniture",
    price: "₹800",
    duration: "month",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=500"
  },
  {
    id: 2,
    name: "Queen Size Bed",
    category: "Furniture",
    price: "₹1000",
    duration: "month",
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=500"
  },
  {
    id: 3,
    name: "Smart LED TV",
    category: "Appliances",
    price: "₹700",
    duration: "month",
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=500"
  },
  {
    id: 4,
    name: "Refrigerator",
    category: "Appliances",
    price: "₹900",
    duration: "month",
    image: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=500"
  },
  {
    id: 5,
    name: "Study Table",
    category: "Furniture",
    price: "₹400",
    duration: "month",
    image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=500"
  },
  {
    id: 6,
    name: "Washing Machine",
    category: "Appliances",
    price: "₹600",
    duration: "month",
    image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=500"
  }
];

function Products() {
  return (
    <div className="products-page">

      <nav className="products-navbar">
        <h2>RentEase</h2>
        <div>
          <Link to="/">Home</Link>
          <Link to="/login">Login</Link>
        </div>
      </nav>

      <section className="products-heading">
        <h1>Explore Our Products</h1>
        <p>Find the perfect furniture and appliances for your needs.</p>
      </section>

      <div className="products-grid">
        {products.map((product) => (
          <div className="product-card" key={product.id}>
            <img src={product.image} alt={product.name} />

            <div className="product-info">
              <span>{product.category}</span>
              <h3>{product.name}</h3>

              <h4>
                {product.price} / {product.duration}
              </h4>

              <Link to={`/products/${product.id}`}>
                View Details
              </Link>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Products;