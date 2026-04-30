import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>404 - Halaman Tidak Ditemukan</h1>
      <p>Maaf, halaman yang Anda cari tidak tersedia.</p>
      <Link to="/" style={{ color: "#1a56db" }}>
        Kembali ke BelanjaIn
      </Link>
    </div>
  );
}

export default NotFound;
