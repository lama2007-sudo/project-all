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