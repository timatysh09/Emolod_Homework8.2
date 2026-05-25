//Команди які вам потрібні для роботи з JS:
//Пошук елемента по id:
//const button = document.getElementById("button-id");
//Пошук елемента по id/class/tag:
//const element = document.querySelector("body"); 
//Додавання нового класу:
//document.querySelector(".box-container").classList.add("custom-box")
//Видалення існуючого класу:
//document.querySelector(".box-container").classList.remove("custom-box")
//Створення нового елементу: 
    //const listContainer = document.querySelector(".list");
    //const newLi = document.createElement("li");
   // newLi.textContent = "Новий пункт ";
   //listContainer.appendChild(newLi);
//Обробка події onClick: 
 //   const cartButton = document.getElementById("button-cart-id");
//cartButton.onclick = () => {
    // тут пишете код який потрібно виконати при написнені на кнопку
//}
//Обробка події onSubmit:
//const form= document.getElementById("form-id");
//cartButton.onsubmit = () => {
    // тут пишете код який потрібно виконати при відправки форми
//}


const form = document.getElementById("productForm");

form.onsubmit = (event) => {

    event.preventDefault();

    const code = form.elements["productCodeName"].value;
    const name = form.elements["productName"].value;
    const description = form.elements["descriptionName"].value;
    const price = form.elements["priceName"].value;
    const count = form.elements["countName"].value;
    const discount = form.elements["discountName"].value;
    const discountDate = form.elements["discountDateName"].value;


    if (price <= 0) {
        alert("Ціна повинна бути більше 0");
        return;
    }

    if (count <= 0) {
        alert("Кількість повинна бути більше 0");
        return;
    }

    if (discount) {

        if (discount < 1 || discount > 80) {
            alert("Скидка повинна бути від 1 до 80");
            return;
        }

        if (!discountDate) {
            alert("Вкажіть дату закінчення скидки");
            return;
        }
    }


    const product = {

        code: code,
        name: name,
        description: description,
        price: price,
        count: count,
        discount: discount,
        discountDate: discountDate,

        createdAt: Date.now()
    };

    console.log(product);

    alert("Товар успішно створений!");
};