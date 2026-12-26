
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductDetails() {

  const { id } = useParams();
  const { handleAddtoCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [quantity, setQuantity] = useState(1);

  const navigate = useNavigate();

  useEffect(() => {

    const fetchProduct = async () => {

      try {
        const response = await fetch(
          `https://dummyjson.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();

        const allowedCategories = [
          "smartphones",
          "laptops",
          "tablets",
          "mobile-accessories"
        ];

        if (!allowedCategories.includes(data.category)) {
          throw new Error("Product not available");
        }

        setProduct(data);

      } catch (error) {
        setError(error.message);

      } finally {
        setLoading(false);
      }

    };

    fetchProduct();

  }, [id]);

  if (loading) {
    return (
      <div className="container py-5 text-center">
        <div className="spinner-border text-primary"></div>
        <p className="mt-3">Loading product details...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container py-5 text-center">
        <h4 className="text-danger">{error}</h4>
      </div>
    );
  }

  return (
    <div className="container  pt-5 pb-0">
      <div className="row g-5">

        {/* Product Image */}
        <div className="col-md-6">
          <img
            src={product.thumbnail}
            alt={product.title}
            className="img-fluid rounded-4 w-100"
            style={{ maxHeight: "450px", objectFit: "contain" }}
          />
        </div>

        {/* Product Information */}
        <div className="col-md-6">

          <h2 className="fw-bold">{product.title}</h2>

          <p className="text-muted">
            {product.description}
          </p>

          <p className="text-warning">
            ⭐ {product.rating} / 5
          </p>

          <h3 className="text-primary fw-bold">
            ₹{product.price.toLocaleString("en-IN")}
          </h3>

          <p>
            <strong>Brand:</strong> {product.brand}
          </p>

          <p>
            <strong>Category:</strong> {product.category}
          </p>

          <p>
            <strong>Availability:</strong>{" "}
            {product.availabilityStatus}
          </p>

          {/* Quantity and Add to Cart */}
          <div className="mt-4">

            <div className="d-flex flex-wrap align-items-center gap-2">

              <button
                className="btn btn-outline-secondary"
                onClick={() => setQuantity(quantity - 1)}
                disabled={quantity === 1}
              >
                −
              </button>

              <span className="fw-bold">{quantity}</span>

              <button
                className="btn btn-outline-secondary"
                onClick={() => setQuantity(quantity + 1)}
              >
                +
              </button>

              <button
                className="btn btn-primary btn-lg py-1"
                style={{ minWidth: "140px" }}
                onClick={() =>
                  handleAddtoCart({
                    ...product,
                    name: product.title,
                    image: product.thumbnail,
                    quantity: quantity
                  })
                }
              >
                Add to Cart
              </button>

            </div>

            {/* Back to Products */}
            <button
              className="btn btn-outline-secondary mt-3"
              onClick={() => navigate("/products")}
            >
              Back to Products
            </button>

          </div>

        </div>

      </div>
    </div>
  );

}

export default ProductDetails;
