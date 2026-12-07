
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="not-found">
      <div style={{ fontSize: "80px" }}>🛍️</div>

      <h1>404</h1>

      <h2>Oops! Page Not Found</h2>

      <p style={{ marginTop: "15px", color: "#716987" }}>
        Looks like this page went shopping and got lost! 😅
      </p>

      <Link to="/">
        🏠 Back to Home
      </Link>
    </div>
  );
}

export default NotFound;
