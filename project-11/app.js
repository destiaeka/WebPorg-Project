const button = document.querySelector("#btn-toggle");
const body = document.querySelector("body");

button.addEventListener("click", () => {
    body.classList.toggle("dark-mode");
})

/* 
body.classList.toggle("dark-mode");

menambahkan atau menghapus class pada suatu elemen secara otomatis. misal belum ada maka menambahkan
tapi misal clasnya udah ada dihapus
*/