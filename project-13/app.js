// AMBIL ELEMENT DI HTML SESUAI ID & CLASS
const pengeluaran = document.getElementById("pengeluaran");
const jumlah = document.getElementById("jumlah");
const button = document.getElementById("btn");
const daftar = document.querySelector(".daftar");
const total = document.querySelector(".total");

// BUAT ARRAY KOSONG, NANTINAY VALUE YANG DI INPUT USER MASUK SINI
let pengeluaranlist = [];

// BUAT EVENT LISTENER KETIKA BUTTIN DI CLIC
button.addEventListener("click", () => {

// BUAT VALIDATE FORM, NGECEK APA INPUT UDAH DI ISI DENGAN BENER
    function validateform() {
        if (pengeluaran.value.trim() === "") { /*ambil value dari pengeluaran, trim untuk menghapus spasi. (=== "") ini misal isinya kosong keluarin alert */
            alert("Isikan Nama Pengeluaran");
            return false;
        }
        if (jumlah.value.trim() === "" || isNaN(jumlah.value)) { /*cek jumlah input kosong apa engga. <iaNaN(jumlah.value)> cek input bukan angka. misal kondisi ini benar ntar keluarin alert */
            alert("Masukkan Jumlah Pengeluaran")
            return false;
        }
        return true; /*kalo berhasil lewatin 2 kondisi diatas maka true*/
    }

    if (!validateform()) return; /* menjalankan fungsi validateform(), "!" misal gagal langsung keluar*/

    let newItem = { /* bikin object baru namanya newItem, didalamnya ada nama & jumalh */
        nama: pengeluaran.value, /* nama di isi value dari variabel pengeluaran */
        jumlah: Number(jumlah.value) /*jumlah di isi value dari var jumlah, nah Number fungsinya buat convert ke angka */
    };
    pengeluaranlist.push(newItem) /* menambahkan item baru ke array. jadi object newItem ditambahkan ke array pengeluaranlist yang dibuat pertama*/

// setelah item dipush ke aray, kolom input akan kosong secara otomatis
    pengeluaran.value = "";
    jumlah.value = "";

// buat fungsi randerList untuk ngitung total pengeluaran
    function renderList() {
        daftar.innerHTML = ""; /* kosongin variabel daftar biar datanya ga dobel*/
        let totalPengeluaran = 0; /*buat var untuk jumlahin semua pengeluaran */

        pengeluaranlist.forEach((item) => { /*looping semua item di array */
            daftar.innerHTML += `Nama: ${item.nama} - Jumlah: ${item.jumlah}<br>`; /*ambil value dari element daftar. terus (+=) buat nambahin ke isi yang udah ada bukan malah menimpa. ${item.nama} & ${item.buah} tuh ambil item dgn nama itu yang di buat di object */
            totalPengeluaran += item.jumlah; /*hitung total pengeluaran */
        });

        total.innerHTML = `Total:  ${totalPengeluaran}`; /*ambil total pengeluaran di element totalPengeluaran */
    }

    renderList(); /*panggil fungsi tiap kali button di click --> soalnya ini kan masih ada di dalam event listener buttom */
})