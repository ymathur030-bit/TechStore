

import { Link } from "react-router-dom";

function About() {
  return (
    <div className="container py-5">

      {/* Hero Section */}
      <div className="text-center mb-5">
        <h1 className="fw-bold">About TechStore</h1>
        <p className="text-muted mt-3 mx-auto" style={{ maxWidth: "650px" }}>
          Your trusted destination for quality electronics.
          We make shopping for the latest technology simple,
          convenient, and affordable.
        </p>
      </div>

      {/* About Content */}
      <div className="row align-items-center g-4 mb-5">

        <div className="col-md-6">
          <img
            src="https://images.unsplash.com/photo-1498049794561-7780e7231661"
            alt="Electronic products"
            className="img-fluid rounded-4"
          />
        </div>

        <div className="col-md-6">
          <h2 className="fw-bold mb-3">Who We Are</h2>
          <p className="text-muted">
            TechStore is an online electronics store where
            you can explore smartphones, laptops, tablets,
            and other useful gadgets in one place.
          </p>
          <p className="text-muted">
            Our goal is to provide a smooth shopping
            experience with quality products and
            customer-focused service.
          </p>
        </div>

      </div>

      {/* Why Choose Us */}
      <div className="text-center mb-4">
        <h2 className="fw-bold">Why Choose TechStore?</h2>
        <p className="text-muted">
          We focus on making your shopping experience better.
        </p>
      </div>

      <div className="row g-4 mb-5">

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100 text-center p-4">
            <h5 className="fw-bold">Quality Products</h5>
            <p className="text-muted mb-0">
              Explore a collection of electronics
              for your everyday needs.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100 text-center p-4">
            <h5 className="fw-bold">Easy Shopping</h5>
            <p className="text-muted mb-0">
              Find your favourite products with
              simple browsing and navigation.
            </p>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100 text-center p-4">
            <h5 className="fw-bold">Customer First</h5>
            <p className="text-muted mb-0">
              We aim to make every shopping
              experience smooth and convenient.
            </p>
          </div>
        </div>

      </div>

      {/* Call to Action */}
      <div className="text-center bg-light rounded-4 p-5">
        <h3 className="fw-bold">Explore Our Collection</h3>
        <p className="text-muted">
          Find the right technology for your everyday life.
        </p>
        <Link to="/products" className="btn btn-primary px-4">
          Shop Now
        </Link>
      </div>

    </div>
  );
}

export default About;
