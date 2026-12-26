
import { useCart } from "../context/CartContext";
import { useState, useEffect } from "react";

function FeatureProducts() {

  const { handleAddtoCart } = useCart();

 const [products, setProducts] = useState([])
 const [error, setError] = useState("");
 const [loading, setLoading] = useState(true);

useEffect(() => {

  const fetchProducts = async () => {

    try {

      const response = await fetch(
        "https://dummyjson.com/products?limit=0"
      );

      if (!response.ok) {
        throw new Error("Failed to fetch products");
      }

      const data = await response.json();

      const electronics = data.products.filter((product) =>
        ["smartphones", "laptops", "tablets", "mobile-accessories"]
          .includes(product.category)
      );

      const formattedProducts = electronics.map((product) => ({
        id: product.id,
        name: product.title,
        price: product.price,
        image: product.thumbnail,
        rating: product.rating
      }));

      setProducts(formattedProducts.slice(0, 4));

    } catch (error) {

      setError(error.message);

    } finally {

      setLoading(false);

    }

  };

  fetchProducts();

}, []);
 

  return (
    <div className="container mt-4 text-center">

      <h5 className="bg-info-subtle rounded-2 p-2 d-inline-block">
        Featured Products
      </h5>

      <h2>Our Featured Products</h2>

      <p className="mt-3">
        Top picks for you Quality, style and Performance
      </p>

      {/* Featured Products */}
{loading && <p>Loading products...</p>}

      {error && (
  <p className="text-danger">{error}</p>
)}

{!loading && !error &&( <div className="row g-3 g-md-4">

        {products.map((product) => (

          <div
            className="col-6 col-md-6 col-lg-3"
            key={product.id}
          >

            <div className="card h-100 bg-light border shadow-sm rounded-4 p-2 p-md-3">

              <img
                src={product.image}
                alt={product.name}
                className="card-img-top img-fluid object-fit-contain"
                style={{ height: "200px" }}
              />

              <div className="card-body text-center">

                <h5 className="card-title product-title  ">
                  {product.name}
                </h5>

                <p className="text-warning mb-2">
                  {product.rating}
                </p>

                <h5 className="text-primary">
                  ₹{product.price.toLocaleString("en-IN")}
                </h5>

                <button
                  className="btn btn-primary w-100"
                  onClick={() => handleAddtoCart(product)}
                >
                  Add to Cart
                </button>

              </div>

            </div>

          </div>
        ))}

      </div>)}
     

    </div>
  );
}

export default FeatureProducts;
