
import right from "../assets/right.jpg"
import { useNavigate } from "react-router-dom";

function OfferBanner() {
  const navigate = useNavigate();
  return (
    <div className="container mt-4 mb-4">

      <div className="row bg-info-subtle rounded-4 overflow-hidden align-items-center">

        {/* Left Content */}
        <div className="col-12 col-md-6 p-4 p-lg-5">

          <span className="tom rounded-2 px-3 py-2">
            Special Offer
          </span>

          <h3 className="mt-4 fw-bold">
            Upgrade Your Tech Today!
          </h3>

          <p className="mt-3">
            Discover amazing deals on the latest gadgets
            and electronics.
          </p>

          <button className="btn btn-primary mt-2" onClick={()=> navigate("/products")}>
            Shop Now
          </button>

        </div>

        {/* Right Image */}
        <div className="col-12 col-md-6 p-3 text-center">

          <img
            src={right}
            className="img-fluid w-100 rounded-4 object-fit-contain"
            style={{ height: "300px" }}
            alt="Latest electronics collection"
          />

        </div>

      </div>

    </div>
  )
}

export default OfferBanner
