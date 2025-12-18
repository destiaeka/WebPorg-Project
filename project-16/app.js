const question = document.getElementById("question"); 
const options = document.querySelector(".option");

const soal = [ /*buat soal yang ditampilkan */
    {
        question: "Apakah HTML adalah bahasa pemrograman?",
        options: ["Ya", "Tidak"],
        answer: 1
    },
    {
        question: "CSS digunakan untuk",
        options: ["kerangka", "styling", "logika"],
        answer: 1
    },
    {
        question: "addEventListener berfungsi untuk",
        options: ["menghapus element melalui js", "menggosongkan element", "membuat event pada element"],
        answer: 2
    }
];

let currentQuestion = 0; /*buat variabel yang menunjukkan soal keberapa */

function loadQuestion() { /*fungsi buat nampilin soal dihalaman */
    const soalAktif = soal[currentQuestion]; /*ambil soal berdasarkan currentQuestion */
    question.textContent = soalAktif.question; /*menampilkan pertanyaan sesuai soal aktif (soal aktif ini ambil berdasarkan current soal) */
    
    options.innerHTML = ""; /*bersihin options biar yang sebelumnya hilang & nampilin yang baru*/

    soalAktif.options.forEach((text, index) => { /*looping semua opsi jawaban yang aktif, teks itu teks jawaban nah index itu jawaban di array */
        const li = document.createElement("li"); /*buat li untuk setiap opsi */
        li.textContent = text;
        li.style.backgroundColor = "navy"; /**styling */
        li.style.cursor = "pointer";
        li.style.color = "white";
        li.style.width = "250px";
        li.style.height = "35px";
        li.style.textAlign = "center";
        li.style.margin = "50px auto";
        li.style.marginLeft = "auto";
        li.style.paddingTop = "15px";
        li.style.borderRadius = "5px"


        li.addEventListener("click", () => { /*buat listener untuk li */
            if (index === soalAktif.answer) { /*index ini jawaban yang di klik user, nah soalAktif.answer ini jawaban yang benar dari soal aktif */
                li.style.backgroundColor = "green"; /*kalo jawabannya betul bg rubah hijau */
            } else {
                li.style.backgroundColor = "red"; /*kalo jawaban salah bg rubah merah */
                options.children[soalAktif.answer].style.backgroundColor = "green";
            }

            Array.from(options.children).forEach(li => li.style.pointerEvents = "none"); /*semua <li> jawaban ubah menjadi array biar bisa dipake lagi. nah pointerenvents none itu mencegah user klik lagi setelah pilih jawaban*/

            setTimeout(() => { /*tunda 1 detik sebelum pindah soal */
                currentQuestion++; /*pindah ke soal berikutnya */
                if(currentQuestion < soal.length) { /*kalo masih ada soal panggil loadQuestion lagi */
                    loadQuestion();
                } else {
                    question.textContent = `Quiz selesai!`; /*kalo soal habis nampilin output ini */
                    options.innerHTML = "";
                }
            }, 1000);
        });

        options.appendChild(li); /*setelah li dibuat dan diatur ditambahkan ke options(ul) biar ke load di halaman */
    });
}
loadQuestion();
