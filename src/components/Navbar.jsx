import { Link,useNavigate } from "react-router-dom"
import {useState} from "react";
import { useAuth } from "../context/AuthContext"

function Navbar() {

  const {loggedInUser, logout} = useAuth();

  const navigate = useNavigate();
  const [searchItem, setSearchItem] = useState("")

  const handleSearch=(e)=>{
    e.preventDefault();

    navigate(`/products?search=${encodeURIComponent(searchItem.trim())}`);
  }

  return (
    <>

      {/* Upper Navbar */}
      <nav className="bg-primary text-white py-2">

        <div className="container d-flex justify-content-between align-items-center">

          <small>
            Free Shipping on Orders Above ₹999
          </small>

<div className="d-none d-lg-flex align-items-center gap-3 small">
            <span>Help</span>
            <span>Track Order</span>
         {loggedInUser?(
          <>
          <span>Hi,{loggedInUser.name}</span>
          <button type="button" className="btn btn-link text-white text-decoration-none p-0" onClick={logout}>Logout</button>
          </>
         ):(
          <>
             <Link to="/login" className="text-white text-decoration-none">
      Login
    </Link>

    <Link to="/signup" className="text-white text-decoration-none">
      Register
    </Link>
          </>
         )}

          </div>

        </div>

      </nav>


      {/* Main Navbar */}
      <nav className="navbar navbar-expand-lg  bg-light py-3">

        <div className="container">

          {/* Logo */}
           <Link className="navbar-brand text-dark" to="/">
            TechStore
          </Link>

          {/* Mobile Toggle Button */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
            aria-controls="mainNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>


          {/* Navbar Content */}
          <div className="collapse navbar-collapse" id="mainNavbar">

            {/* Navigation Links */}
            <ul className="navbar-nav mx-auto gap-lg-3">

              <li className="nav-item">
                  <Link className="nav-link" to="/">
                  Home
                </Link>
              </li>

              <li className="nav-item">
              <Link className="nav-link" to="/products">
                  Products
                </Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/about">
                  About
                </Link>
              </li>

              <li className="nav-item">
                 <Link className="nav-link" to="/contact">
                  Contact
                </Link>
              </li>

{loggedInUser?(
    <li className="nav-item d-lg-none">
    <button
      type="button"
      className="nav-link border-0 bg-transparent"
      onClick={logout}
    >
      Logout
    </button>
  </li>
  
):(
  <>
   <li className="nav-item d-lg-none">
      <Link className="nav-link" to="/login">
        Login
      </Link>
    </li>

    <li className="nav-item d-lg-none">
      <Link className="nav-link" to="/signup">
        Register
      </Link>
    </li>
  </>
)}

            </ul>


            {/* Search */}
            <form className="d-flex my-3 my-lg-0 mx-lg-3" onSubmit={handleSearch}>
              
              <input
                type="search"
                className="form-control rounded-pill"
                placeholder="Search products..."
                value={searchItem}
                onChange={(e)=> setSearchItem(e.target.value)}
              />
            </form>


            {/* Icons */}
            <div className="d-flex align-items-center gap-4">
             
             {loggedInUser && (
              <span className="small fw-semibold text-dark"> Hi, {loggedInUser.name}</span>
             )}

             <i className="bi bi-heart"></i>
<Link to="/cart" className="text-dark">
    <i className="bi bi-cart3"></i>
  </Link>


            </div>

          </div>

        </div>

      </nav>

    </>
  )
}

export default Navbar
