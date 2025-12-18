// ambil element dari HTML 
const kota = document.getElementById("kota");
const icon = document.getElementById("icon");
const cuaca = document.querySelector(".cuaca");

// kosongin input ketika direload
kota.value = "";


// buat event ketika button di click
icon.addEventListener("click", () => {
    function validateform() {  /*buat validasi harus memasukkan kota id input */
        if (kota.value.trim() === "") {
            alert("Masukkan Kota");
            return false;
        } else {
            return true;
        }
    }
    if (!validateform()) return; /*panggil function */

    let namaKota = kota.value.trim(); /* variabel yang mengambil value yang diinputkan user */
    const API_KEY = "4e4a326ddf0def4496b7a51362de2d89" /* api openwheatermap */
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${namaKota}&appid=${API_KEY}&units=metric` /*ini buat url nah nama kota dan api itu pake variabel biar bisa dinamis */

    async function weather() { /*buat async function buat fetch api, async supaya bisa pake await */
        let response = await fetch(url); /*panggil api openweather */
        let data = await response.json(); /*ubah respon jadi object js */

        // buat variabel yang nggambil value suhu, deskripsi, icon dari JSON
        let suhu = data.main.temp;
        let deskripsi = data.weather[0].description;
        let icon = data.weather[0].icon;
        let url_icon = `https://openweathermap.org/img/wn/${icon}.png`;

        // update container, masukin teks sesuai input variabel
        cuaca.innerHTML = "";
        cuaca.innerHTML = `
        <h3>${namaKota}</h3>
        <p>${suhu}°C</p>
        <p>${deskripsi}</p>
        <img src="${url_icon}" alt="icon cuaca">
        `
    }

    weather()
})