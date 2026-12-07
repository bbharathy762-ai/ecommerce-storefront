
import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    cartTotal,
  } = useCart();

  const totalItems = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <main className="cart">
      <h1>🛒 My Shopping Cart</h1>
      <p>✨ Your favourite products are waiting for you!</p>

      {cartItems.length === 0 ? (
        <div style={{ textAlign: "center", padding: "45px 10px" }}>
          <div style={{ fontSize: "75px" }}>🛍️</div>
          <h2>Your Cart is Empty!</h2>
          <p style={{ margin: "15px 0" }}>
            Looks like you haven't added anything yet.
          </p>

          <Link to="/">
            <button>💜 Start Shopping</button>
          </Link>
        </div>
      ) : (
        <>
          <h3 style={{ margin: "25px 0", color: "#7549d7" }}>
            🎁 {totalItems} Items in Your Cart
          </h3>

          {cartItems.map((item) => (
            <div className="cart-item" key={item.id}>
              <img src={item.image} alt={item.title} />

              <div style={{ flex: 1, minWidth: "150px" }}>
                <h3>{item.title}</h3>

                <p style={{ color: "#7549d7", fontWeight: "bold" }}>
                  ${item.price.toFixed(2)}
                </p>

                <div style={{ marginTop: "12px" }}>
                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.quantity - 1)
                    }
                    disabled={item.quantity <= 1}
                  >
                    −
                  </button>

                  <strong>{item.quantity}</strong>

                  <button
                    onClick={() =>
                      updateQuantity(item.id, item.quantity + 1)
                    }
                  >
                    +
                  </button>
                </div>
              </div>

              <div style={{ textAlign: "right" }}>
                <h3>
                  ${(item.price * item.quantity).toFixed(2)}
                </h3>

                <button
                  onClick={() => removeFromCart(item.id)}
                  style={{
                    background: "#ffe4ed",
                    color: "#d6336c",
                  }}
                >
                  🗑️ Remove
                </button>
              </div>
            </div>
          ))}

          <div
            style={{
              marginTop: "30px",
              padding: "25px",
              borderRadius: "20px",
              background: "#eee6ff",
            }}
          >
            <h2>💜 Order Summary</h2>

            <p style={{ marginTop: "15px" }}>
              Total Products: {totalItems}
            </p>

            <p style={{ marginTop: "12px" }}>
              Delivery: <strong>FREE 🎉</strong>
            </p>

            <h2 style={{ marginTop: "20px" }}>
              Grand Total: ${cartTotal.toFixed(2)}
            </h2>

            <Link to="/">
              <button style={{ marginTop: "20px" }}>
                🛍️ Continue Shopping
              </button>
            </Link>
          </div>
        </>
      )}
    </main>
  );
}

export default Cart;
