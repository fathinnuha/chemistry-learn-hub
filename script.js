// Menampilkan pesan selamat datang
window.addEventListener("load", function() {
    console.log("Welcome to Chemistry Learning Hub!");
});

// Tombol kembali ke atas
function kembaliKeAtas() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Menampilkan tanggal
function tampilkanTanggal() {
    const tanggal = new Date();

    document.getElementById("tanggal").innerHTML =
        "Tanggal kunjungan: " + tanggal.toLocaleDateString("id-ID");
}