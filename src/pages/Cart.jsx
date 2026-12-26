import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {

  const navigate = useNavigate();

  const {
    cart,
    handleIncrease,
    handleDecrease,
    handleRemove,
    totalPrice
  } = useCart();


  return (
    <div className="container mt-5">

      <h2 className="text-center mb-4">My Shopping Cart</h2>

      {cart.length === 0 ? (

        <div className="text-center mt-5">
          <h4>Your cart is empty!</h4>
          <p className="text-muted">Add some products to get started.</p>
        </div>

      ) : (

        <>
          {cart.map((product) => (

            <div className="card shadow-sm p-3 mb-3" key={product.id}>

              <div className="row align-items-center g-3">

                <div className="col-4 col-md-2">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="img-fluid"
                  />
                </div>

                <div className="col-8 col-md-3">
                  <h5>{product.name}</h5>
                  <p className="text-primary mb-0">
                    ₹{product.price.toLocaleString("en-IN")}
                  </p>
                </div>

                <div className="col-6 col-md-3 d-flex align-items-center gap-2">
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => handleDecrease(product.id)}
                  >
                    -
                  </button>

                  <span>{product.quantity}</span>

                  <button
                    className="btn btn-outline-success btn-sm"
                    onClick={() => handleIncrease(product.id)}
                  >
                    +
                  </button>
                </div>

                <div className="col-6 col-md-2">
                  <strong>
                    ₹{(product.price * product.quantity).toLocaleString("en-IN")}
                  </strong>
                </div>

                <div className="col-12 col-md-2">
                  <button
                    className="btn btn-danger btn-sm"
                    onClick={() => handleRemove(product.id)}
                  >
                    Remove
                  </button>
                </div>

              </div>

            </div>

          ))}

          <div className="card shadow-sm p-4 mt-4 mb-3">
            <div className="d-flex justify-content-between align-items-center">
              <h4>Grand Total</h4>
              <h4 className="text-primary">
                ₹{totalPrice.toLocaleString("en-IN")}
              </h4>

            </div>
                <button
  className="btn btn-success w-50 m-auto mt-3"
  onClick={() => navigate("/checkout")}
>
  Proceed to Checkout
</button>
           </div>
       
        </>

      )}

    </div>
  );
}

export default Cart;
