import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav
      style={{
        backgroundColor: "#1a56db",
        padding: "1rem",
        display: "flex",
        gap: "2rem",
        justifyContent: "center",
        boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
      }}
    >
      <Link
        to="/"
        style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}
      >
        🏠 Beranda
      </Link>
      <Link
        to="/about"
        style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}
      >
        📖 Tentang
      </Link>
      <Link
        to="/contact"
        style={{ color: "white", textDecoration: "none", fontWeight: "bold" }}
      >
        📞 Kontak
      </Link>
    </nav>
  );
}

export default Navbar;
