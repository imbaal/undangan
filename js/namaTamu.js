// Ambil query string dari URL
const params = new URLSearchParams(window.location.search);

// Cek apakah ada query "untuk"
const untuk = params.get("untuk");

// Jika ada, tampilkan ke elemen di halaman
if (untuk) {
  // misalnya ada <h2 id="namaUndangan"></h2> di index.html
  document.getElementById("namaUndangan").textContent = `${decodeURIComponent(untuk)}`;
}