import React from "react";
import { Link } from "react-router-dom";

function ProductList() {
  const products = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Mobile" },
    { id: 3, name: "Headphones" },
  ];

  return (
    <div className="card">
      <h2>Available Products</h2>
      {products.map((product) => (
        <p key={product.id}>
          <Link to={`/products/${product.id}`} className="product-link">
            {product.name}
          </Link>
        </p>
      ))}

      <Link to="/checkout" className="checkout-btn">
        Go to Checkout
      </Link>
    </div>
  );
}

export default ProductList;