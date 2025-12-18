const input = document.getElementById("todo-list");
const button = document.getElementById("add");
const ul = document.querySelector(".todo-items")
const alert = document.getElementById("alert")

button.addEventListener("click", () => {
    function validateform() {
        if (input.value.trim() === "") {
            alert.textContent = "Tuliskan items";
            return false;
        } else {
            alert.textContent = "Items berhasil ditambahkan";
            return true;
        }
    }

    if (!validateform()) return;

    const li = document.createElement("li"); /*buat element li */

    const span = document.createElement("span"); /*buat element spam */
    span.textContent = input.value; /*property yang menentukan teks didalam elemnt. jadi span ini isinya value yang di inputkan user */

    const editBtn = document.createElement("button"); /*buat element button */
    editBtn.textContent = "Edit"; /*nanti di button ada tulisan edit */

    const dltBtn = document.createElement("button"); /*buat element button */
    dltBtn.textContent = "Delete"; /*teks di button delete */

    const actions = document.createElement("div"); /*buat element div */
    actions.classList.add("actions"); /*menambahkan class actions ke div. jadi kurleb gini <div class="actions"></div> */
    actions.appendChild(editBtn); /*append chil itu digunakan untuk menambahkan element ke element lain. nah jadi editBtn & dltBtn dimasukkan ke <dic class="actions"> */
    actions.appendChild(dltBtn);

    li.appendChild(span); /*menambahkan element span ke li */
    li.appendChild(actions) /*menamahkan actions ke li dimana actions berisi button edit & delete */

    dltBtn.addEventListener("click", () => { /*buat event listener untuk button delete, ketika di klik menghapus li */
        ul.removeChild(li);
    });

    editBtn.addEventListener("click", () => { /*buat event listener untuk button edit */
        const newValue = prompt("Edit todo:", span.textContent); /*munculin kotak input dengan teks todo sebagai default value */
        if(newValue) span.textContent = newValue; /*user masukin value baru > update teks span dengan value baru yang diinputkan user */
    })

    ul.appendChild(li); /*nambahin elment li ke ul */
    input.value = ""; /*mengkosongkan input setelah di submit */
})