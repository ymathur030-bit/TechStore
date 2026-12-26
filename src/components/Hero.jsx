import { useNavigate } from "react-router-dom"
function Hero() {
  const navigate = useNavigate();
  return (
    <section className="hero-section mx-2 mx-md-4 my-3 py-4 py-md-5">

      <div className="container">

        <div className="row align-items-center g-4">

          {/* Left Content */}
          <div className="col-12 col-md-6">

            <div className="rounded-3 px-2 py-1 d-inline-block">
              <p className="mb-0">NEW COLLECTION</p>
            </div>

            <h2 className="mt-3">
              Upgrade Your <br className="d-none d-md-block"/>
              Tech Life
            </h2>

            <p>
              Discover the latest gadgets at amazing prices.
            </p>

            <button className="btn btn-primary" onClick={()=> navigate("/products")}>
              Shop Now
            </button>

            <h5 className="mt-3">
              Up to 50% OFF
            </h5>

          </div>

          {/* Right Image */}
          <div className="col-12 col-md-6">

            <img
              src="https://images.openai.com/static-rsc-4/sfFW9sKLm_AjHTAUUlWj1lTRzAXhMnqDcmjqsz-jdVZVfaYVyzIx-xhRBckZr3oiBcgSI5TFkEDKTjAICchj3Ri9fwOyWYpi_q20XCWcOHOnAONgBSoGN9LRPrJOr5k1_Ygqg7HG86a1cT6nc7xzuuD51HRpVjZ7FWbW7FnsH4Fg8H9-lZJXIi1K-06_Ut4A?purpose=fullsize"
              className="img-fluid w-100"
              alt="Electronics collection"
            />

          </div>

        </div>

      </div>

    </section>
  )
}

export default Hero
