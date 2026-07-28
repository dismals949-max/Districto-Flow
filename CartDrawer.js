import { useCart } from "../lib/cart-context";

export default function Header({ onOpenCart }) {
  const { count } = useCart();

  return (
    <header className="site-header">
      <div className="container">
        <a href="/" className="wordmark">
          DISTRICTO<span>FLOW</span>
        </a>
        <nav className="nav-links">
          <a href="/#catalog">Shop</a>
          <a href="/#about">About</a>
        </nav>
        <button className="cart-button" onClick={onOpenCart}>
          Cart
          {count > 0 && <span className="cart-count">{count}</span>}
        </button>
      </div>
    </header>
  );
}
