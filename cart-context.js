import { useCart } from "../lib/cart-context";

function formatPrice(cents) {
  return `$${(cents / 100).toFixed(2)}`;
}

export default function ProductCard({ product }) {
  const { addItem } = useCart();

  return (
    <div className="product-card">
      <div className="product-image">
        {product.image ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={product.image} alt={product.name} />
        ) : (
          <span>No image yet</span>
        )}
      </div>
      <div className="product-info">
        <div>
          <p className="product-name">{product.name}</p>
          <p className="product-category">{product.category}</p>
        </div>
        <span className="product-price">{formatPrice(product.price)}</span>
      </div>
      <button className="add-button" onClick={() => addItem(product)}>
        Add to cart
      </button>
    </div>
  );
}
