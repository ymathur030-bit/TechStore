import { useCart } from "../context/CartContext";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";
function Checkout() {
  const { loggedInUser } = useAuth();
  const {cart,totalPrice, clearCart} = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderDetails, setOrderDetails] = useState(null);

  if (cart.length === 0 && !orderPlaced) {
  return (
    <div className="container text-center mt-5">
      <h3>Your cart is empty!</h3>
      <p>Please add products before checkout.</p>
    </div>
  );
}

 const handlePlaceOrder = () => {
  const order = {
    orderId: Date.now(),
    orderDate: new Date().toLocaleString(),
    customerName: loggedInUser.name,
customerEmail: loggedInUser.email,
    totalAmount: totalPrice,
    products: [...cart]
  };

  setOrderDetails(order);
  setOrderPlaced(true);
  clearCart();

};
  return (

    
 <div className="container card p-4 mt-5 shadow-sm">
  <h4>Order Summary</h4>

  {cart.map((product) => (
    <div key={product.id} className="d-flex justify-content-between  mb-3">
      <span>
        {product.name} × {product.quantity}
      </span>

      <strong>
        ₹{(product.price * product.quantity).toLocaleString("en-IN")}
      </strong>
    </div>
  ))}

  <hr />

  <div className="d-flex justify-content-between">
    <h5>Grand Total</h5>
    <h5>₹{totalPrice.toLocaleString("en-IN")}</h5>
  </div>

{!orderPlaced && (
  <button
    className="btn btn-success w-100 mt-4"
    onClick={handlePlaceOrder}
    disabled={cart.length === 0}
  >
    Place Order
  </button>
)}

{orderPlaced && (
  <div className="card shadow-sm p-4 mt-4">

    <h3 className="text-success">Order Placed Successfully!</h3>
    <p>Thank you for shopping with TechStore.</p>

    <hr />

    <p>
      <strong>Order ID:</strong> {orderDetails.orderId}
    </p>

    <p>
  <strong>Customer Name:</strong> {orderDetails.customerName}
</p>

<p>
  <strong>Customer Email:</strong> {orderDetails.customerEmail}
</p>

    <p>
      <strong>Order Date:</strong> {orderDetails.orderDate}
    </p>

    <h5 className="mt-3">Ordered Products</h5>

    {orderDetails.products.map((product) => (
      <div key={product.id} className="d-flex justify-content-between mb-2">
        <span>{product.name} × {product.quantity}</span>

        <strong>
          ₹{(product.price * product.quantity).toLocaleString("en-IN")}
        </strong>
      </div>
    ))}

    <hr />

    <div className="d-flex justify-content-between">
      <h5>Grand Total</h5>

      <h5 className="text-primary">
        ₹{orderDetails.totalAmount.toLocaleString("en-IN")}
      </h5>
    </div>

  </div>
)}
</div>
  );
}

export default Checkout;