import React from "react";
import { Link, useParams } from "react-router-dom";
import "./ProductDetails.css";

const products = [
  {
    id: 1,
    name: "Comfortable Sofa",
    category: "Furniture",
    price: 800,
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600",
    description: "Comfortable and stylish sofa suitable for your living room."
  },
  {
    id: 2,
    name: "Queen Size Bed",
    category: "Furniture",
    price: 1000,
    image: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600",
    description: "Spacious and comfortable queen size bed for your bedroom."
  },
  {
    id: 3,
    name: "Smart LED TV",
    category: "Appliances",
    price: 700,
    image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?w=600",
    description: "Enjoy entertainment with this smart LED television."
  },
  {
    id: 4,
    name: "Refrigerator",
    category: "Appliances",
    price: 900,
    image: "https://images.unsplash.com/photo-1571175443880-49e1d25b2bc5?w=600",
    description: "Store your food fresh with this spacious refrigerator."
  },
  {
    id: 5,
    name: "Study Table",
    category: "Furniture",
    price: 400,
    image: "https://images.unsplash.com/photo-1499933374294-4584851497cc?w=600",
    description: "A practical study table for your home or workspace."
  },
  {
    id: 6,
    name: "Washing Machine",
    category: "Appliances",
    price: 600,
    image: "https://images.unsplash.com/photo-1626806787461-102c1bfaaea1?w=600",
    description: "Make your laundry easy with this washing machine."
  }
];

function ProductDetails() {
  const { id } = useParams();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <h2>Product not found!</h2>;
  }

  return (
    <div className="details-page">

      <nav className="details-navbar">
        <h2>RentEase</h2>
        <Link to="/products">Back to Products</Link>
      </nav>

      <div className="details-container">

        <img src={product.image} alt={product.name} />

        <div className="details-info">
          <span>{product.category}</span>

          <h1>{product.name}</h1>

          <p>{product.description}</p>

          <h2>₹{product.price} / month</h2>

          <Link
            to={`/booking/${product.id}`}
            className="rent-btn"
          >
            Rent Now
          </Link>
        </div>

      </div>
    </div>
  );
}

export default ProductDetails;