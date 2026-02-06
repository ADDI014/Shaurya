import axios from "axios";

const Cart = ({ cart, clearCart }) => {
  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const placeOrder = async () => {
    try {
      await axios.post("http://localhost:5000/api/orders", {
        products: cart.map((item) => ({
          productId: item._id,
          quantity: item.quantity
        })),
        totalAmount
      });

      alert("Order placed successfully");
      clearCart();
    } catch (error) {
      alert("Order failed");
    }
  };

  if (cart.length === 0) return <h3>Cart is empty</h3>;

  return (
    <div>
      <h2>Cart</h2>

      {cart.map((item) => (
        <div key={item._id}>
          {item.name} × {item.quantity}
        </div>
      ))}

      <h3>Total: ₹{totalAmount}</h3>
      <button onClick={placeOrder}>Place Order</button>
    </div>
  );
};

export default Cart;
