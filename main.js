//FITUR FORM CONTACT (di contact)
let tombolKirim = document.getElementById("tombolKirim");

if (tombolKirim) {
    tombolKirim.onclick = function() {
        let namaUser = document.getElementById("nama").value;
        let emailUser = document.getElementById("email").value;
        let pesanku = document.getElementById("pesan").value;
        
        if (namaUser === "") {
            alert("Tolong isi Nama lengkap kamu terlebih dahulu ya!");
        } else if (emailUser === "") {
            alert("Alamat Email tidak boleh kosong!");
        } else if (pesanku === "") {
            alert("Jangan lupa tulis Pesannya ya!");
        } else {
            alert("Terima kasih " + namaUser + "! Pesan kamu sudah berhasil dikirim.");
        }
    };
}

// 2. FITUR KENALAN (di tentang saya)
let tombolKenalan = document.getElementById("tombolKenalan");
let teksHalo = document.getElementById("teksHalo");

if (tombolKenalan && teksHalo) {
    tombolKenalan.onclick = function() {
        let namaPengunjung = prompt("Halo! Siapa nama kamu?");
        if (namaPengunjung) {
            teksHalo.textContent = "Salam kenal, " + namaPengunjung + "! Saya Leon.";
            tombolKenalan.style.display = "none";
        }
    };
}