// Fungsi untuk load file HTML ke dalam div
function loadSection(id, file) {
  fetch(file)
    .then(response => response.text())
    .then(data => {
      document.getElementById(id).innerHTML = data;
      
    })
    .catch(err => console.error("Gagal load section:", err));
}

// Panggil semua section
loadSection("cover", "../section/cover.html");
