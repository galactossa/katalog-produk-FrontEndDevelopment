import { useState } from "react";
import { Link } from "react-router-dom";
import produkData from "../data/produk";

function Home() {
  const [produk] = useState(produkData);
  const [cart, setCart] = useState([]);

  const tambahKeKeranjang = (produkItem) => {
    const sudahAda = cart.find((item) => item.id === produkItem.id);

    if (sudahAda) {
      setCart(
        cart.map((item) =>
          item.id === produkItem.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        ),
      );
    } else {
      setCart([...cart, { ...produkItem, quantity: 1 }]);
    }
  };

  const totalItem = cart.reduce((total, item) => total + item.quantity, 0);
  const totalBelanja = cart.reduce(
    (total, item) => total + item.harga * item.quantity,
    0,
  );

  return (
    <div style={{ padding: "1rem", maxWidth: "1200px", margin: "0 auto" }}>
      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1.5rem",
        }}
      >
        <h1>
          <span style={{ color: "#7b7a7a" }}>Belanja</span>
          <span style={{ color: "#1a56db" }}>In</span>
        </h1>
        <div
          style={{
            backgroundColor: "#e5e7eb",
            padding: "0.5rem 1rem",
            borderRadius: "8px",
          }}
        >
          Keranjang: {totalItem} item | Rp{" "}
          {totalBelanja.toLocaleString("id-ID")}
        </div>
      </div>

      {/* List Produk */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "1rem",
        }}
      >
        {produk.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "1rem",
              backgroundColor: "white",
            }}
          >
            <img
              src={p.gambar}
              alt={p.nama}
              style={{
                width: "100%",
                height: "150px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />
            <h3 style={{ margin: "0.5rem 0" }}>{p.nama}</h3>
            <p
              style={{
                color: "#1a56db",
                fontWeight: "bold",
                fontSize: "1.1rem",
              }}
            >
              Rp {p.harga.toLocaleString("id-ID")}
            </p>
            <p>Stok: {p.stok}</p>
            <div
              style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}
            >
              <Link to={`/produk/${p.id}`}>
                <button
                  style={{
                    backgroundColor: "#e5e7eb",
                    border: "none",
                    padding: "0.3rem 0.8rem",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  Detail
                </button>
              </Link>
              <button
                onClick={() => tambahKeKeranjang(p)}
                style={{
                  backgroundColor: "#1a56db",
                  color: "white",
                  border: "none",
                  padding: "0.3rem 0.8rem",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Beli
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
