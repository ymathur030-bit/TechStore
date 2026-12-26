
import Navbar from "./components/Navbar";
import "./App.css";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import FeatureProducts from "./components/FeatureProducts";
import OfferBanner from "./components/OfferBanner";
import Cart from "./pages/Cart";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { CartProvider } from "./context/CartContext";
import Signup from "./pages/Signup";
import Login from "./pages/Login";
import { AuthProvider } from "./context/AuthContext";
import Products from "./pages/Product";
import ProductDetails from "./pages/ProductDetails";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Checkout from "./pages/Checkout";
import NotFound from "./pages/NotFound";
import Footer from "./components/Footer";

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <BrowserRouter>

          <div className="d-flex flex-column min-vh-100">

            <Navbar />

            <main className="flex-grow-1">
              <Routes>

                <Route
                  path="/"
                  element={
                    <>
                      <Hero />
                      <Categories />
                      <FeatureProducts />
                      <OfferBanner />
                    </>
                  }
                />

                <Route path="/cart" element={<Cart />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/login" element={<Login />} />
                <Route path="/products" element={<Products />} />
                <Route path="/products/:id" element={<ProductDetails />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/checkout" element={<Checkout />} />

                <Route path="*" element={<NotFound />} />

              </Routes>
            </main>

            <Footer />

          </div>

        </BrowserRouter>
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
