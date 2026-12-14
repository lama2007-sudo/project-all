const productsList = document.getElementById("products-list");
const filterButtons = document.querySelectorAll("#category-filters button");

function showProducts(list) {
productsList.innerHTML = "";

 for (let i = 0; i < list.length; i++) {
 const item = list[i];
 productsList.innerHTML += `
  <div class="product-card">
<img src="${item.image}" alt="${item.name}">
<h3>${item.name}</h3> 
<p>${item.desc}</p>
<span>${item.price}</span>
</div> `;
}
}
for (let i = 0; i < filterButtons.length; i++) {
filterButtons[i].addEventListener("click", function () {
const category = this.dataset.category;
 if (category === "all") {
 showProducts(products);
 } else {
 const filtered = [];
 for (let j = 0; j < products.length; j++) {
 if (products[j].category === category) {
filtered.push(products[j]);
 }
 }
 showProducts(filtered);
 }
  });
}
showProducts(products);
const searchlnput = document.getElementsById("product-search");
const contactForm = document.querySelector("#contact form");
if (searchlnput) {
searchlnput.addEventListener("input", function(){
const text = searchlnput.value.trim().toLowerCase();
const results = [];
for (let i = 0; i <products.length; i++) {
const name = products[i].name.toLowerCase();
const desc = products[i].desc.toLowerCase();
if (name.includes(text) || desc.includes(text)) {
results.push(products[i]);
}
}
showProducts(results);
});
}
if (contactForm) {
const statusMessage = document.createElement("p");
statusMessage.id="form-status";
 contactForm.appendChild(statusMessage);
 contactForm.addEventListener("submit", function (event){
event.preventDefault();
const fullNameInput = document.getElementById("full-name");
const emailInput = document.getElementById("user-email");
const fullName = fullNameInput ?
fullNameInput.value.trim() : "";
const email = emailInput ? emailInput.value.trim() :"";
if (fullName==="" || email===""){
statusMessage.textContent = "يرجى تعبئة الاسم الكامل والبريد الالكتروني";
return;
}
statusMessage.textContent = "شكرا لتواصلك يا + fullName + تم استلام رسالتك بنجاح";
contactForm.requestFullscreen();
 });
}
