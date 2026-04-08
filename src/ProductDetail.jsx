import React from "react";
import { useParams } from "react-router-dom";

function ProductDetail() {
  const { id } = useParams();

  return (
    <div className="card">
      <h2>Product Detail Page</h2>
      <p>Viewing Product ID: {id}</p>
    </div>
  );
}

export default ProductDetail;