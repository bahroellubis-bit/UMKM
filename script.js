let dataPenjualan = [];

function tambah() {
  let produk = document.getElementById("produk").value;
  let harga = document.getElementById("harga").value;

  if (produk === "" || harga === "") {
    alert("Isi semua data!");
    return;
  }

  dataPenjualan.push({
    produk: produk,
    harga: Number(harga)
  });

  document.getElementById("produk").value = "";
  document.getElementById("harga").value = "";

  tampilkan();
}

function tampilkan() {
  let list = document.getElementById("list");
  let totalText = document.getElementById("total");

  list.innerHTML = "";
  let total = 0;

  dataPenjualan.forEach(item => {
    total += item.harga;
    let li = document.createElement("li");
    li.textContent = item.produk + " - Rp " + item.harga;
    list.appendChild(li);
  });

  totalText.textContent = "Rp " + total;

  laporanKeuangan();
}

function laporanKeuangan() {
  let totalTransaksi = dataPenjualan.length;
  let totalPendapatan = 0;

  dataPenjualan.forEach(item => {
    totalPendapatan += item.harga;
  });

  let rataRata = totalTransaksi > 0
    ? Math.round(totalPendapatan / totalTransaksi)
    : 0;

  document.getElementById("totalTransaksi").textContent = totalTransaksi;
  document.getElementById("totalPendapatan").textContent = "Rp " + totalPendapatan;
  document.getElementById("rataRata").textContent = "Rp " + rataRata;
}
