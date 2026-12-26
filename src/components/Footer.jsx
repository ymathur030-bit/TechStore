
import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-dark text-white mt-0 pt-5 pb-3">
      <div className="container">

        <div className="row g-4">

          <div className="col-md-4">
            <h3 className="fw-bold">TechStore</h3>
            <p className="text-white-50">
              Your one-stop destination for the latest
              gadgets and electronics.
            </p>
          </div>

          <div className="col-md-2">
            <h5>Quick Links</h5>
            <ul className="list-unstyled">
              <li><Link to="/" className="text-white-50 text-decoration-none">Home</Link></li>
              <li><Link to="/products" className="text-white-50 text-decoration-none">Products</Link></li>
              <li><Link to="/about" className="text-white-50 text-decoration-none">About</Link></li>
              <li><Link to="/contact" className="text-white-50 text-decoration-none">Contact</Link></li>
            </ul>
          </div>

          <div className="col-md-3">
            <h5>Customer Service</h5>
            <p className="text-white-50 mb-2">FAQs</p>
            <p className="text-white-50 mb-2">Shipping Information</p>
            <p className="text-white-50 mb-2">Return Policy</p>
          </div>

          <div className="col-md-3">
            <h5>Contact Us</h5>
            <p className="text-white-50 mb-2">support@techstore.com</p>
            <p className="text-white-50 mb-2">India</p>
          </div>

        </div>

        <hr className="border-secondary mt-4" />

        <p className="text-center text-white-50 mb-0">
          © 2026 TechStore. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
}

export default Footer;
