// ambil element di HTML
const input = document.getElementById("input");
const button = document.querySelectorAll("button");

let currentInput = ""; /*nyimpan angka yang di masukkan user. misal user klik 7 artinya currentInput = 7 */
input.value = ""; /*biar pas di reload displaynya kosong */

button.forEach((btn) => { /*buat perulangan, ambil seluruh button di variabel button lalu jalanin kode dibawah */
    btn.addEventListener("click", () => { /*ketika btn di klik jalanin code ini */
        const value = btn.innerText; /*buat var value yang isinya ambil tulisan di tombol, kaya ambil value di button yang di klik user */
        
        if (value === "C") { /*kalo tombol C ditekan */
            currentInput  = ""; /*hapus data */
            input.value = ""; /*hapus value didisplay */
        } else if (value === "=") { /*kalau user mau hitung hasil */
            try {
                let result = currentInput /*ubah simbil */
                    .replace(/x/g, "*") /*merubah x menjadi "*" g itu global jadi merubah semua x menjadi * */
                    .replace(/÷/g, "/"); /*merubah seluruh ÷ jadi "/" */
                currentInput = eval(result); /*eval ini menghitung string matematika jadi nantiny akna begini eval("7+8") */
                input.value = currentInput; /*kalo udah hasilnya dimasukin ke var currentInput */
            } catch (error) {
                input.value = "Error"; /*kalo error tampilin pesan erroe */
                currentInput = ""; /*bersihin display/reset data */
            }
        }
        else {
            currentInput += value; /*kalo ada tombol/angka operator tambahkan ke belakang*/
            input.value = currentInput;
        }
    });
});