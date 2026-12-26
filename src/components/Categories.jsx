
import download from "../assets/download.jpg";
import Laptop from "../assets/laptop.jpg";
import head from "../assets/head.jpg";
import ears from "../assets/ears.jpg";
import { useNavigate } from "react-router-dom";

function Categories() {
  const navigate = useNavigate();
  return (
    <div className="container mt-4 text-center">

      {/* Section Heading */}

      <h5 className="bg-info-subtle rounded-pill p-2 d-inline-block mb-3">
        Shop by Categories
      </h5>

      <h2>Explore Our Categories</h2>

      <p>
        Find the best gadgets in your favorite category
      </p>


      {/* Category Cards */}

      <div className="row g-3 g-md-4">

        {/* Mobile */}
        <div className="col-6 col-md-6 col-lg-3">

          <div className="card h-100 border-0 rounded-4 bg-primary-subtle p-2 p-md-3">

            <img
              src={download}
              className="card-img-top img-fluid w-100 object-fit-contain"
              alt="Mobile phones"
              style={{ height: "200px" }}
            />

            <div className="card-body text-center">

              <h4 className="card-title">Mobiles</h4>

              <button className="btn btn-primary" onClick={() => navigate("/products?category=smartphones")} >
                Shop Now
              </button>

            </div>
          </div>

        </div>


        {/* Laptop */}
        <div className="col-6 col-md-6 col-lg-3">

          <div className="card h-100 border-0 rounded-4 bg-primary-subtle p-2 p-md-3">

            <img
              src={Laptop}
              className="card-img-top img-fluid w-100 object-fit-contain"
              alt="Laptop"
              style={{ height: "200px" }}
            />

            <div className="card-body text-center">

              <h4 className="card-title">Laptops</h4>

              <button className="btn btn-primary" onClick={() => navigate("/products?category=laptops")}>
                Shop Now
              </button>

            </div>
          </div>

        </div>


        {/* Headphones */}
        <div className="col-6 col-md-6 col-lg-3">

          <div className="card h-100 border-0 rounded-4 bg-primary-subtle p-2 p-md-3">

            <img
              src={head}
              className="card-img-top img-fluid w-100 object-fit-contain"
              alt="Headphones"
              style={{ height: "200px" }}
            />

            <div className="card-body text-center">

              <h4 className="card-title">Headphones</h4>

              <button className="btn btn-primary" onClick={() => navigate("/products?category=mobile-accessories")}>
                Shop Now
              </button>

            </div>
          </div>

        </div>


        {/* Accessories */}
        <div className="col-6 col-md-6 col-lg-3">

          <div className="card h-100 border-0 rounded-4 bg-primary-subtle p-2 p-md-3">

            <img
              src={ears}
              className="card-img-top img-fluid w-100 object-fit-contain"
              alt="Accessories"
              style={{ height: "200px" }}
            />

            <div className="card-body text-center">

              <h4 className="card-title">Accessories</h4>

              <button className="btn btn-primary" onClick={() => navigate("/products?category=mobile-accessories")}>
                Shop Now
              </button>

            </div>
          </div>

        </div>

      </div>

    </div>
  )
}

export default Categories;
