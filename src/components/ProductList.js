import React, { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";

const ProductList = () => {

  const [products, setProducts] = useState([]);

  useEffect(() => {
    API.get("/products")
      .then(res => setProducts(res.data))
      .catch(err => console.log(err));
  }, []);

  return (
    <div>
      <h2>Products</h2>

      {products.map(product => (
        <div key={product._id}>
          <h3>{product.name}</h3>
          <p>Price: {product.price}</p>

          <Link to={`/product/${product._id}`}>
            View Details
          </Link>
        </div>
      ))}
    </div>
  );
};

export default ProductList;