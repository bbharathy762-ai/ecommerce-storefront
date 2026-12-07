
import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchProduct() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch(
          `https://fakestoreapi.com/products/${id}`
        );

        if (!response.ok) {
          throw new Error("Product not found");
        }

        const data = await response.json();
        setProduct(data);
      } catch (err) {
        setError("Unable to load product. Please try again.");
      } finally {
        setLoading(false);
      }
    }

    fetchProduct();
  }, [id]);

  if (loading) {
    return <h2 className="message">✨ Loading product...</h2>;
  }

  if (error || !product) {
    return (
      <div className="message">
        <h2>😕 Product not found</h2>
        <Link to="/">Go Back Home</Link>
      </div>
    );
  }

  return (
    <main className="product-details">
      <div>
        <img src={product.image} alt={product.title} />
      </div>

      <div>
        <span className="product-sticker">✨ Featured Product</span>

        <h1>{product.title}</h1>

        <p>🏷️ {product.category}</p>

        <h2 className="price">${product.price.toFixed(2)}</h2>

        <p className="rating">
          ⭐ {product.rating?.rate ?? "N/A"} / 5
          ({product.rating?.count ?? 0} reviews)
        </p>

        <p>{product.description}</p>

        <button onClick={() => addToCart(product)}>
          🛒 Add to Cart
        </button>

        <p style={{ marginTop: "18px" }}>
          🚚 Free delivery | 🎁 Happy Shopping!
        </p>

        <Link to="/">
          <button style={{ background: "#8061bd" }}>
            ← Continue Shopping
          </button>
        </Link>
      </div>
    </main>
  );
}

export default ProductDetails;
