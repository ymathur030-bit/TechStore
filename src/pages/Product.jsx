import { useState,useEffect } from "react";
import { useCart } from "../context/CartContext";
import { useSearchParams } from "react-router-dom";
import { Link } from "react-router-dom";

function Products() {

  const {handleAddtoCart}= useCart();

  const [searchParams] = useSearchParams();
  const searchTerm = searchParams.get("search") || ""
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCategory, setSelectedCategory] = useState('all')
const [sortOrder, setSortOrder] = useState("default");



  useEffect(()=>{

    const fetchProducts = async()=>{

      try {

        const response = await fetch( "https://dummyjson.com/products?limit=0")

        if (!response.ok) {
          throw new Error("Failed to fetch");
        }

        const data = await response.json();

        const electronics = data.products.filter((product)=>[
           "smartphones",
          "laptops",
          "tablets",
          "mobile-accessories"
        ].includes(product.category))

        const formattedProducts = electronics.map((product)=>({
          id: product.id,
           name: product.title,
        price: product.price,
        image: product.thumbnail,
        rating: product.rating,
        category: product.category
        }))

        setProducts(formattedProducts)
        
      } catch (error) {
        setError(error.message)
        
      }finally{
        setLoading(false)
      }


    }

    fetchProducts();

  },[])


  const filteredProducts = products.filter((product) =>{
 
    const matchesSearch = product.name
    .toLowerCase()
    .includes(searchTerm.toLowerCase());

    const matchesCategory = 
    selectedCategory === "all"||
    product.category === selectedCategory;

    return matchesSearch  && matchesCategory

  });

const sortedProducts = [...filteredProducts].sort((a,b)=> {
  if (sortOrder === "low-high") {
    return a.price - b.price
    
  }
  if (sortOrder === "high-low") {
    return b.price - a.price
    
  }

  return 0;
})


  return (
   <div className="container py-5">

    {/* Page Heading */}
    <div className="mb-4">
      <h2 className="fw-bold">All Products</h2>
      <p className="text-muted">
        Explore our latest electronics and accessories.
      </p>
    </div>

<div className="d-flex justify-content-end mb-4">
  <select
    className="form-select w-auto mb-2"
    value={sortOrder}
    onChange={(e) => setSortOrder(e.target.value)}
  >
    <option value="default">Default Sorting</option>
    <option value="low-high">Price: Low to High</option>
    <option value="high-low">Price: High to Low</option>
  </select>
</div>



 
{/* Category Filter */}
<div className="d-flex flex-wrap gap-2 mb-4">

  <button
    className={`btn ${selectedCategory === "all" ? "btn-primary" : "btn-outline-primary"} rounded-pill`}
    onClick={() => setSelectedCategory("all")}
  >
    All Products
  </button>

  <button
    className={`btn ${selectedCategory === "smartphones" ? "btn-primary" : "btn-outline-primary"} rounded-pill`}
    onClick={() => setSelectedCategory("smartphones")}
  >
    Smartphones
  </button>

  <button
    className={`btn ${selectedCategory === "laptops" ? "btn-primary" : "btn-outline-primary"} rounded-pill`}
    onClick={() => setSelectedCategory("laptops")}
  >
    Laptops
  </button>

  <button
    className={`btn ${selectedCategory === "tablets" ? "btn-primary" : "btn-outline-primary"} rounded-pill`}
    onClick={() => setSelectedCategory("tablets")}
  >
    Tablets
  </button>

  <button
    className={`btn ${selectedCategory === "mobile-accessories" ? "btn-primary" : "btn-outline-primary"} rounded-pill`}
    onClick={() => setSelectedCategory("mobile-accessories")}
  >
    Accessories
  </button>

</div>




    {/* Product Grid */}
{loading && <p>Loading products...</p>}

{error && <p className="text-danger">{error}</p>}

{!loading && !error && (
  <div className="row g-4">
    {sortedProducts.map((product) => (
      <div className="col-6 col-md-4 col-lg-3" key={product.id}>
        <div className="card h-100 shadow-sm rounded-4 p-2">

          <img
            src={product.image}
            alt={product.name}
            className="card-img-top img-fluid object-fit-contain"
            style={{ height: "200px" }}
          />

          <div className="card-body text-center">
            <h6 className="card-title product-title">{product.name}</h6>

            <Link
  to={`/products/${product.id}`}
  className="btn btn-outline-primary btn-sm w-100 mb-2"
>
  View Details
</Link>

            <p className="text-warning">⭐ {product.rating} / 5</p>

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

       {filteredProducts.length === 0 && (
      <p className="text-center text-muted">
        No products found for "{searchTerm}".
      </p>
    )}
  </div>
)}

  </div>
  );
}

export default Products;