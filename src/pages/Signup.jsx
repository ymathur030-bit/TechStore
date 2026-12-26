
import { useState } from "react";
import {  Link, useNavigate} from "react-router-dom";


function Signup() {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
      name: "",
  email: "",
  password: "",
  confirmPassword: ""
  })

  const [errors, setErrors] = useState({})



  const handleChange = (e)=>{
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e)=>{
    e.preventDefault();

    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
    }else if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)){
      newErrors.email= "Enter a Valid email"
    }


    if (!formData.password) {
      newErrors.password="Password is required"
    }else if(formData.password.length < 8){
       newErrors.password = "Password must be at least 8 characters";
    }

      // Confirm Password validation
  if (!formData.confirmPassword) {
    newErrors.confirmPassword = "Please confirm your password";
  } else if (formData.password !== formData.confirmPassword) {
    newErrors.confirmPassword = "Passwords do not match";
  }

  setErrors(newErrors);

  if (Object.keys(newErrors).length === 0) {
   
const newUser = {
  name: formData.name,
    email: formData.email,
    password: formData.password
};

localStorage.setItem("techstoreUser", JSON.stringify(newUser));

alert("Account created Successfuly")

navigate("/login")
  }

  }

  return (
 <div className="container-fluid bg-primary-subtle min-vh-100 d-flex align-items-start justify-content-center py-5">

      <div className="row justify-content-center w-100">
        <div className="col-12 col-md-8 col-lg-6 col-xl-5">

          <div className="card border-0 shadow-sm rounded-4">
            <div className="card-body p-4 p-md-5">

              {/* Heading */}
              <div className="text-center mb-4">
                <h2 className="fw-bold">
                  Create Account
                </h2>

                <p className="text-muted mb-0">
                  Join TechStore and explore the latest technology.
                </p>
              </div>

              {/* Signup Form */}
              <form onSubmit={handleSubmit}>

                {/* Name */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Full Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                  />
                  {errors.name && (
  <small className="text-danger">{errors.name}</small>
)}
                </div>

                {/* Email */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Email Address
                  </label>

                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter your email"
                  />
                  {errors.email && (
  <small className="text-danger">{errors.email}</small>
)}
                </div>

                {/* Password */}
                <div className="mb-3">
                  <label className="form-label fw-semibold">
                    Password
                  </label>

                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Create a password"
                  />
                  {errors.password && (
  <small className="text-danger">{errors.password}</small>
)}
                </div>

                {/* Confirm Password */}
                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Confirm Password
                  </label>

                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Confirm your password"
                  />
                  {errors.confirmPassword && (
  <small className="text-danger">{errors.confirmPassword}</small>
)}
                </div>

                {/* Signup Button */}
                <button
                  type="submit"
                  className="btn btn-primary w-100 py-2 fw-semibold"
                >
                  Create Account
                </button>

              </form>

              {/* Login Link */}
              <p className="text-center mt-4 mb-0">
                Already have an account?

                <Link
                  to="/login"
                  className="text-primary text-decoration-none fw-semibold ms-1"
                >
                  Login
                </Link>
              </p>

            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Signup;
