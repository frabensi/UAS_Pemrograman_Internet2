function pesan() {
    let nama = document.getElementById("nama").value;
    let menu = document.getElementById("menuMakanan");
    let namaMenu = menu.options[menu.selectedIndex].text;
    let harga = parseInt(menu.value);
    let jumlah = parseInt(document.getElementById("jumlah").value);

    if (nama === "" || isNaN(jumlah)) {
        alert("Lengkapi data terlebih dahulu!");
        return;
    }

    let total = harga * jumlah;

    document.getElementById("hasil").style.display = "block";
    document.getElementById("hasil").innerHTML = `
        <h3>✅ Pesanan Berhasil</h3>
        <p><b>Nama :</b> ${nama}</p>
        <p><b>Menu :</b> ${namaMenu}</p>
        <p><b>Jumlah :</b> ${jumlah}</p>
        <p><b>Total Bayar :</b> Rp ${total.toLocaleString('id-ID')}</p>
    `;
}