function About() {
  return (
    <div style={{ padding: "2rem", maxWidth: "800px", margin: "0 auto" }}>
      <h1 style={{ color: "#1a56db" }}>Tentang BelanjaIn</h1>

      <p>
        <strong>BelanjaIn</strong> adalah platform toko online sederhana yang
        menyediakan berbagai kebutuhan fashion dan aksesoris sehari-hari.
        Aplikasi ini dibuat untuk memenuhi tugas Frontend Development dalam
        program Celerates Acceleration Mastery Program (CAMP).
      </p>

      <h2 style={{ color: "#1a56db", marginTop: "1.5rem" }}>
        Produk yang Dijual
      </h2>
      <p>BelanjaIn saat ini menyediakan 6 produk fashion berkualitas:</p>
      <ul>
        <li>
          <strong>Kaos Polos Premium</strong> - Kaos katun 100% bahan adem,
          tersedia berbagai ukuran (Rp 99.000)
        </li>
        <li>
          <strong>Celana BaggyJeans</strong> - Baggy Jeans Y2K (Rp 199.000)
        </li>
        <li>
          <strong>Converse One Star 95</strong> - Sepatu Gen Z (Rp 299.000)
        </li>
        <li>
          <strong>Tas Ransel</strong> - Tas ransel casual dengan banyak
          kompartemen (Rp 149.000)
        </li>
        <li>
          <strong>Jam Tangan Sport</strong> - Jam tangan sport anti air,
          tampilan elegan (Rp 249.000)
        </li>
        <li>
          <strong>Topi Baseball</strong> - Topi baseball adjustable, cocok untuk
          gaya casual (Rp 59.000)
        </li>
      </ul>

      <h2 style={{ color: "#1a56db", marginTop: "1.5rem" }}>Fitur Aplikasi</h2>
      <ul>
        <li> Melihat semua produk di halaman beranda</li>
        <li> Menampilkan detail produk (dynamic routing)</li>
        <li> State management (keranjang belanja) di halaman utama</li>
        <li> Navigasi antar halaman dengan React Router</li>
        <li> Halaman Not Found untuk route yang tidak dikenal</li>
      </ul>

      <h2 style={{ color: "#1a56db", marginTop: "1.5rem" }}>Tujuan</h2>
      <p>
        Aplikasi ini dibuat sebagai portofolio untuk menunjukkan kemampuan dalam
        membangun aplikasi React dengan routing, state management, dan integrasi
        frontend-backend yang akan datang.
      </p>
    </div>
  );
}

export default About;
