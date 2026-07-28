import { useState } from "react";
import { useCart } from "../lib/cart-context";

function formatPrice(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

export default function CartDrawer({ onClose }) {
  const { items, updateQty, removeItem, subtotal } = useCart();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  async function handleCheckout() {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/checkout_sessions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: items.map((i) => ({ id: i.id, qty: i.qty })),
        }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        setError(data.error || "Something went wrong. Please try again.");
      }
    } catch (e) {
      setError("Could not reach checkout. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <div className="cart-overlay" onClick={onClose} />
      <div className="cart-drawer">
        <button className="close-cart" onClick={onClose} aria-label="Close cart">
          ×
        </button>
        <h2>Your cart</h2>

        {items.length === 0 ? (
          <p className="empty-cart">Nothing in here yet.</p>
        ) : (
          <div>
            {items.map((item) => (
              <div className="cart-line" key={item.id}>
                <div>
                  <p className="cart-line-name">{item.name}</p>
                  <p className="cart-line-meta">{formatPrice(item.price)} each</p>
                </div>
                <div className="qty-controls">
                  <button onClick={() => updateQty(item.id, item.qty - 1)}>−</button>
                  <span>{item.qty}</span>
                  <button onClick={() => updateQty(item.id, item.qty + 1)}>+</button>
                  <button onClick={() => removeItem(item.id)} aria-label="Remove">
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <div className="cart-footer">
          <div className="cart-subtotal">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          {error && (
            <p style={{ color: "#b3261e", fontSize: 13, marginBottom: 12 }}>{error}</p>
          )}
          <button
            className="checkout-button"
            disabled={items.length === 0 || loading}
            onClick={handleCheckout}
          >
            {loading ? "Redirecting…" : "Checkout"}
          </button>
        </div>
      </div>
    </>
  );
}
