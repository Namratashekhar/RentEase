import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home-page">

      <nav className="home-navbar">
        <h2>RentEase</h2>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/login">Login</Link>
          <Link to="/register" className="nav-btn">
            Register
          </Link>
        </div>
      </nav>

      <section className="hero-section">
        <div>
          <h1>Rent What You Need, Live Better!</h1>

          <p>
            Furniture and appliances on rent.
            Affordable, convenient and hassle-free.
          </p>

          <Link to="/products" className="explore-btn">
            Explore Products
          </Link>
        </div>
      </section>

      <section className="category-section">
        <h2>Explore Categories</h2>

        <div className="category-cards">
          <div className="category-card">
            <h3>Furniture</h3>
            <p>Beds, Sofas, Tables and more.</p>
          </div>

          <div className="category-card">
            <h3>Appliances</h3>
            <p>TV, Refrigerator, Washing Machine and more.</p>
          </div>
        </div>
      </section>

      <footer>
        <p>© 2027 RentEase. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Home;