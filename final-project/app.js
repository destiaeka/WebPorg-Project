const form = document.getElementById("presensi");
const nik = document.getElementById("nik");
const nama = document.getElementById("nama");
const jeniskelamin = document.getElementById("jeniskelamin");
const hadir = document.getElementById("hadir");
const keterangan = document.getElementById("keterangan");
const jabatan = document.getElementById("jabatan");
const jammasuk = document.getElementById("jammasuk");
const jamkeluar = document.getElementById("jamkeluar")
const submit = document.querySelector(".btn-submit");
const back = document.querySelector(".btn-back");
const tbody = document.getElementById("body");

function validateform() {
    if (nik.value.trim() === "") {
        alert("Isikan NIK");
        return false;
    }  
    if (nama.value.trim() === "") {
        alert("Isikan Nama");
        return false;
    } 
    if (jeniskelamin.value.trim() === "") {
        alert("Isikan Jenis Kelamin");
        return false;
    } 
    if (hadir.value.trim() === "") {
        alert("Masukkan Kehadiran");
        return false;
    } 
    if (keterangan.value.trim() === "") {
        alert("Isikan Alasan Ketidak Hadiran");
        return false;
    } 
    if (jabatan.value.trim() === ""){
        alert("Masukkan jabatan/posisi anda");
        return false;
    } 
    if (jammasuk.value.trim() === "") {
        alert("Masukkan Jam Masuk");
        return false;
    }
    if (jamkeluar.value.trim() === "") {
        alert("Masukkan Jam Keluar");
        return false;
    }
    return true;
}

submit.addEventListener("click", (event) => {
    event.preventDefault();

    if(!validateform()) return;

    let datanama = nama.value;
    let datajabatan = jabatan.value;
    let datastatus = hadir.value;
    
    let tr = document.createElement("tr");
    let tdNama = document.createElement("td");
    let tdJabatan = document.createElement("td");
    let tdStatus = document.createElement("td");
    
    tdNama.textContent = datanama;
    tdJabatan.textContent = datajabatan;
    tdStatus.textContent = datastatus;
    
    tr.appendChild(tdNama);
    tr.appendChild(tdJabatan);
    tr.appendChild(tdStatus);
    
    tbody.appendChild(tr);

    alert("Absensi Berhasil!");

    form.reset();
})