import { useParams, Link } from "react-router-dom";
import produkData from "../data/produk";

function ProductDetail() {
  const { id } = useParams();
  const product = produkData.find((p) => p.id === parseInt(id));

  if (!product) {
    return (
      <div style={{ padding: "2rem", textAlign: "center" }}>
        <h2>⚠️ Produk tidak ditemukan</h2>
        <Link to="/" style={{ color: "#1a56db" }}>
          ← Kembali ke BelanjaIn
        </Link>
      </div>
    );
  }

  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <Link to="/" style={{ color: "#1a56db", textDecoration: "none" }}>
        ← Kembali ke BelanjaIn
      </Link>

      <div
        style={{
          display: "flex",
          gap: "2rem",
          marginTop: "1rem",
          flexWrap: "wrap",
          backgroundColor: "white",
          padding: "1.5rem",
          borderRadius: "8px",
          boxShadow: "0 2px 4px rgba(0,0,0,0.1)",
        }}
      >
        <img
          src={product.gambar}
          alt={product.nama}
          style={{ width: "250px", borderRadius: "8px" }}
        />

        <div>
          <h1 style={{ color: "#1a56db" }}>{product.nama}</h1>
          <p style={{ fontSize: "24px", fontWeight: "bold", color: "#1a56db" }}>
            Rp {product.harga.toLocaleString("id-ID")}
          </p>
          <p>
            <strong>Deskripsi:</strong> {product.deskripsi}
          </p>
          <p>
            <strong>Stok:</strong> {product.stok} unit
          </p>
          <button
            style={{
              backgroundColor: "#1a56db",
              color: "white",
              padding: "10px 20px",
              border: "none",
              borderRadius: "5px",
              cursor: "pointer",
              marginTop: "1rem",
            }}
          >
            🛒 Beli Sekarang
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
