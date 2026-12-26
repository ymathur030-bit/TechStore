
import { Link,useNavigate } from "react-router-dom";
import {useState} from "react";
import { useAuth } from "../context/AuthContext";

function Login() {

  const navigate = useNavigate();



  const {login} = useAuth();

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  })

  const [errors, setErrors] = useState({});



  const handleChange = (e)=>{
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  };

  const handleSubmit=(e)=>{
e.preventDefault();

const newErrors ={};

if (!formData.email.trim()) {
  newErrors.email="Email is required"
}

if (!formData.password) {
  newErrors.password="Password is required"
  
}

setErrors(newErrors);

if (Object.keys(newErrors).length > 0) {
    return;
  }

  const savedUser = JSON.parse(
    localStorage.getItem("techstoreUser")
  );

  if (!savedUser) {
    setErrors({
      login: "Please create an account first"
    })
    return
    
  }
 const emailMatches =
    savedUser.email.trim().toLowerCase() ===
    formData.email.trim().toLowerCase();

  const passwordMatches =
    savedUser.password === formData.password;

  if (emailMatches && passwordMatches) {
    login(savedUser);

    alert("Login successful!");

navigate("/");
  } else {
    setErrors({
      login: "Invalid email or password"
    });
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
                  Welcome Back
                </h2>

                <p className="text-muted mb-0">
                  Login to your TechStore account.
                </p>
              </div>

              {/* Login Form */}
              <form  onSubmit={handleSubmit}  >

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
                <div className="mb-4">
                  <label className="form-label fw-semibold">
                    Password
                  </label>

                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className="form-control"
                    placeholder="Enter your password"
                  />
                  {errors.password && (
  <small className="text-danger">{errors.password}</small>
)}
                </div>

{errors.login && (
  <p className="text-danger mt-2">{errors.login}</p>
)}
                {/* Login Button */}
                <button
                  type="submit"
                  className="btn btn-primary w-100 py-2 fw-semibold"
                >
                  Login
                </button>

              </form>

              {/* Signup Link */}
              <p className="text-center mt-4 mb-0">
                Don't have an account?

                <Link
                  to="/signup"
                  className="text-primary text-decoration-none fw-semibold ms-1"
                >
                  Sign Up
                </Link>
              </p>

            </div>
          </div>

        </div>
      </div>

    </div>
  );
}

export default Login;
