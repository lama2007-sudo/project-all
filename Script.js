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
addButtonsToCards();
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
const searchlnput = document.getElementById("product-search");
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
const applyFrame = (el, maxW = "1080px") => {
if (!el) return;
el.style.cssText = `
max-width: ${maxW};
margin: 30px auto;
padding: 28px;
background: #ffffff;
border: 2px solid #edd0d9;
border-radius: 16px;
text-align: center;
box-sizing: border-box;
 `;
};
const applyTextFrames = (container, selector) => {
if (!container) return;
container.querySelectorAll(selector).forEach((el) => {
 if (el.id === "form-status") return;
el.style.cssText += `
max-width: 880px;
margin: 12px auto;
padding: 10px 16px;
background: #fdf7f9;
border: 1px solid #edd0d9;
border-radius: 10px;
line-height: 1.6;
 `;
});
};
const aboutBox = document.getElementById("about");
applyFrame(aboutBox);
applyTextFrames(aboutBox, "h2, h3, p, blockquote");
const aboutImg = aboutBox?.querySelector("img");
if (aboutImg) {
aboutImg.style.cssText = `
display: block;
width: 100%;
max-width: 960px;
height: 480px;
margin: 18px auto;
object-fit: cover;
border-radius: 12px;
`;
}
const searchBox = document.getElementById("product-search");
const productsHeader = searchBox?.closest("section");
if (productsHeader) {
productsHeader.style.cssText = `
max-width: 1080px;
margin: 35px auto 20px;
padding: 30px;
background: #fff5f8;
border: 2px solid #e598b3;
border-radius: 16px;
text-align: center;
color: #3b1e29;
box-sizing: border-box;
`;
productsHeader.querySelectorAll("h2, h3").forEach((h) => {
h.style.cssText = `
max-width: 880px;
margin: 0 auto 16px;
padding: 12px 18px;
background: #ffe4ee;
border: 1.5px solid #e598b3;
border-radius: 12px;
color: #96385a;
font-weight: bold;
`;
});
productsHeader.querySelectorAll("button").forEach((btn) => {
btn.style.cssText = `
margin: 4px;
padding: 9px 18px;
background: #ffe4ee;
color: #96385a;
border: 1.5px solid #e598b3;
border-radius: 10px;
font-weight: bold;
cursor: pointer;
`;
});
if (searchBox) {
searchBox.style.cssText = `
display: block;
width: 100%;
max-width: 480px;
margin: 14px auto 0;
padding: 11px 14px;
background: #ffffff;
color: #3b1e29;
border: 1.5px solid #e598b3;
border-radius: 10px;
box-sizing: border-box;
`;
}
}
const productsGrid = document.getElementById("products-list");
if (productsGrid) {
productsGrid.style.setProperty("max-width", "1080px", "important");
productsGrid.style.setProperty("margin", "25px auto", "important");
productsGrid.style.setProperty("display", "grid", "important");
productsGrid.style.setProperty("grid-template-columns", "repeat(2, 1fr)", "important");
productsGrid.style.setProperty("gap", "24px", "important");
productsGrid.style.setProperty("box-sizing", "border-box", "important");
}
const styleCards = () => {
if (!productsGrid) return;
 productsGrid.querySelectorAll(".product-card").forEach((card) => {
card.style.cssText = `
background: #ffffff;
border: 2px solid #edd0d9;
border-radius: 14px;
padding: 18px;
display: flex;
flex-direction: column;
gap: 10px;
text-align: right;
box-sizing: border-box;
`;
const img = card.querySelector("img");
if (img) {
img.style.cssText = `
display: block;
width: 100%;
height: 290px;
margin: 0 auto;
border-radius: 10px;
object-fit: cover;
`;
}
applyTextFrames(card, "h3, p, span");
});
};
styleCards();
if (productsGrid) {
new MutationObserver(styleCards).observe(productsGrid, { childList: true });
}
const routineBox = document.querySelector("section[id='features - routine'], #features-routine");
if (routineBox) {
routineBox.style.cssText = `
max-width: 1080px;
margin: 35px auto;
padding: 32px;
background: #fff5f8;
border: 2px solid #e598b3;
border-radius: 16px;
 text-align: center;
 color: #3b1e29;
box-sizing: border-box;
`;
routineBox.querySelectorAll("h2, h3").forEach((title) => {
title.style.cssText = `
max-width: 880px;
margin: 14px auto;
padding: 12px 18px;
background: #ffe4ee;
border: 1.5px solid #e598b3;
border-radius: 12px;
color: #96385a;
font-weight: bold;
`;
});
routineBox.querySelectorAll("ul, ol").forEach((list) => {
list.style.cssText = `
max-width: 880px;
margin: 14px auto 24px;
padding: 18px 42px;
background: #ffffff;
border: 1.5px solid #f2bfd1;
border-radius: 12px;
color: #3b1e29;
text-align: right;
list-style-position: inside;
line-height: 1.9;
 `;
});
}
const hoursTable = document.querySelector("table");
const contactAnchor = document.getElementById("full-name") || document.querySelector("form");
const extraSections = new Set([
hoursTable?.closest("section"),
contactAnchor?.closest("section"),
]);
extraSections.forEach((sec) => {
if (!sec) return;
sec.style.cssText = `
max-width: 1080px;
margin: 35px auto;
padding: 32px;
background: #fff5f8;
border: 2px solid #e598b3;
border-radius: 16px;
text-align: center;
color: #3b1e29;
box-sizing: border-box;
`;
sec.querySelectorAll("h2, h3").forEach((h) => {
h.style.cssText = `
max-width: 880px;
margin: 14px auto;
padding: 12px 18px;
background: #ffe4ee;
border: 1.5px solid #e598b3;
border-radius: 12px;
color: #96385a;
font-weight: bold;
`;
});
sec.querySelectorAll("p").forEach((p) => {
if (p.id === "form-status") return;
p.style.cssText = `
max-width: 880px;
margin: 12px auto;
padding: 12px 16px;
background: #ffffff;
border: 1.5px solid #f2bfd1;
border-radius: 12px;
color: #3b1e29;
line-height: 1.7;
`;
});
const tbl = sec.querySelector("table");
if (tbl) {
tbl.style.cssText = `
width: 100%;
max-width: 920px;
margin: 18px auto;
background: #ffffff;
border: 2px solid #e598b3;
border-radius: 12px;
border-collapse: collapse;
overflow: hidden;
`;
tbl.querySelectorAll("th").forEach((th) => {
th.style.cssText = `
padding: 14px 12px;
background: #ffe4ee;
color: #96385a;
border: 1px solid #f2bfd1;
font-weight: bold;
`;
});
tbl.querySelectorAll("td").forEach((td, idx) => {
const rowIndex = td.parentElement?.rowIndex ?? idx;
td.style.cssText = `
padding: 13px 12px;
background: ${rowIndex % 2 === 0 ? "#fff9fb" : "#ffffff"};
color: #3b1e29;
border: 1px solid #f2bfd1;
`;
});
}
sec.querySelectorAll("input, textarea, select").forEach((inp) => {
inp.style.cssText = `
display: block;
width: 100%;
max-width: 560px;
margin: 10px auto 14px;
padding: 12px 14px;
background: #ffffff;
color: #3b1e29;
border: 1.5px solid #e598b3;
border-radius: 10px;
box-sizing: border-box;
`;
});
});
const headerEl = document.querySelector("header#home, header");
if (headerEl) {
headerEl.style.cssText = `
max-width: 1080px;
margin: 20px auto;
padding: 16px 24px;
background: #fff5f8;
border: 1.5px solid #e598b3;
border-radius: 14px;
box-sizing: border-box;
`;
headerEl.querySelectorAll("h1, .brand, .logo, a").forEach((item) => {
if (item.closest("nav")) {
item.style.color = "#96385a";
item.style.fontWeight = "bold";
} else if (item.tagName === "H1" || item.textContent.trim().toLowerCase().includes("elora")) {
item.style.display = "inline-block";
item.style.padding = "8px 16px";
item.style.background = "#ffe4ee";
item.style.border = "1.5px solid #e598b3";
item.style.borderRadius = "10px";
item.style.color = "#96385a";
item.style.fontWeight = "bold";
}
});
}
document.querySelectorAll("#about h2, #about h3, .product-card h3").forEach((title) => {
title.style.background = "#ffe4ee";
title.style.border = "1.5px solid #e598b3";
title.style.borderRadius = "10px";
title.style.color = "#96385a";
title.style.padding = "8px 14px";
});
const headerBox = document.querySelector("header#home, header");
if (headerBox) {
headerBox.style.cssText += `
padding: 18px 24px;
background: #fff5f8;
border: 2px solid #e598b3;
border-radius: 14px;
overflow: visible;
`;
}
const formBox = document.querySelector("form");
if (formBox) {
formBox.style.cssText += `
max-width: 720px;
margin: 20px auto 0;
padding: 24px;
background: #fff5f8;
border: 2px solid #e598b3;
border-radius: 14px;
box-sizing: border-box;
`;
formBox.querySelectorAll("label").forEach((l) => {
l.style.cssText += "color: #96385a; font-weight: bold; display: inline-block; margin: 6px 10px;";
});
formBox.querySelectorAll("input:not([type='radio']):not([type='submit']), textarea, select").forEach((f) => {
f.style.cssText += `
background: #ffffff;
color: #3b1e29;
border: 1.5px solid #e598b3;
border-radius: 10px;
padding: 11px 14px;
box-sizing: border-box;
`;
if (f.tagName === "TEXTAREA") f.style.minHeight = "115px";
});
formBox.querySelectorAll("input[type='radio']").forEach((r) => {
r.style.accentColor = "#96385a";
if (r.parentElement && r.parentElement !== formBox) {
r.parentElement.style.cssText += `
display: inline-flex;
align-items: center;
gap: 6px;
background: #ffe4ee;
border: 1.5px solid #e598b3;
border-radius: 10px;
padding: 6px 14px;
margin: 6px;
color: #96385a;
`;
}
});
const btn = formBox.querySelector("button, input[type='submit']");
if (btn) {
btn.style.cssText += `
background: #96385a;
color: #ffffff;
border: 2px solid #782946;
border-radius: 10px;
padding: 11px 26px;
font-weight: bold;
cursor: pointer;
`;
}
}
const formGender = document.querySelector("form");
if (formGender) {
formGender.querySelectorAll("*").forEach((el) => {
if (
el.children.length === 0 &&
el.textContent.trim() === "الجنس"
) {
el.style.cssText += `
display: inline-block;
background: #ffe4ee;
color: #96385a;
border: 1.5px solid #e598b3;
border-radius: 10px;
padding: 7px 18px;
font-weight: bold;
margin: 10px auto 8px;
`;
}
});
formGender.querySelectorAll("input[type='radio']").forEach((radio) => {
radio.style.accentColor = "#96385a";
radio.style.cursor = "pointer";
const next = radio.nextSibling;
const textLabel = next && next.nodeType === Node.TEXT_NODE ? next.textContent.trim() : "";
const pill = document.createElement("label");
pill.style.cssText = `
display: inline-flex;
align-items: center;
gap: 8px;
background: #ffe4ee;
color: #96385a;
border: 1.5px solid #e598b3;
border-radius: 10px;
padding: 7px 16px;
margin: 6px 8px;
font-weight: bold;
cursor: pointer;
`;
radio.parentNode.insertBefore(pill, radio);
pill.appendChild(radio);
if (textLabel) {
const span = document.createElement("span");
span.textContent = textLabel;
pill.appendChild(span);
next.remove();
}
});
}
const fontStyle = document.createElement("style");
fontStyle.textContent = `
 @import url('https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700&family=Playfair+Display:wght@600;700&display=swap');
 body, input, textarea, select, button {
font-family: 'Playfair Display', 'Cairo', sans-serif !important;
}
h1, h2, h3, .brand, .logo {
font-weight: 700 !important;
}
p, blockquote, label {
line-height: 1.75;
}
`;
document.head.appendChild(fontStyle);

/* هاد كود عجلة الحظ */
// === عجلة الحظ - Elora Beauty ===
const wheelSec = document.createElement("section");
wheelSec.style.cssText = "max-width:600px;margin:30px auto;padding:25px;background:#fff5f8;border:2px solid #e598b3;border-radius:16px;text-align:center;";

wheelSec.innerHTML = `
  <h2 style="color:#96385a;margin-bottom:15px;">جربي حظك ✨</h2>
  <div style="position:relative;width:240px;height:240px;margin:0 auto 20px;">
    <div style="position:absolute;top:-10px;left:50%;transform:translateX(-50%);border-left:12px solid transparent;border-right:12px solid transparent;border-top:20px solid #96385a;z-index:2;"></div>
    <div id="wheel" style="position:relative;width:100%;height:100%;border-radius:50%;border:5px solid #e598b3;overflow:hidden;transition:transform 3s ease-out;background:conic-gradient(#e598b3 0 90deg,#f6cdd8 90deg 180deg,#edd0d9 180deg 270deg,#ffe4ee 270deg 360deg);">
      <span style="position:absolute;top:25%;right:14%;font-weight:bold;color:#3b1e29;font-size:14px;">خصم 15%</span>
      <span style="position:absolute;bottom:25%;right:18%;font-weight:bold;color:#3b1e29;font-size:14px;">هدية 🎁</span>
      <span style="position:absolute;bottom:25%;left:12%;font-weight:bold;color:#3b1e29;font-size:14px;">شحن مجاني</span>
      <span style="position:absolute;top:25%;left:16%;font-weight:bold;color:#3b1e29;font-size:14px;">حظ أوفر</span>
    </div>
  </div>
  <button id="spin-btn" style="background:#96385a;color:#fff;border:none;padding:10px 28px;border-radius:10px;font-size:16px;font-weight:bold;cursor:pointer;">دوّري العجلة</button>
  <p id="wheel-res" style="color:#96385a;font-weight:bold;margin-top:15px;min-height:24px;"></p>
`;

document.getElementById("contact").before(wheelSec);

let deg = 0;
const prizes = ["حظ أوفر 💕", "شحن مجاني 🚚", "هدية مع طلبك 🎁", "خصم 15% — كود: ELORA15"];

document.getElementById("spin-btn").onclick = () => {
  deg += 1080 + Math.floor(Math.random() * 360);
  document.getElementById("wheel").style.transform = `rotate(${deg}deg)`;
  document.getElementById("wheel-res").textContent = "جاري التدوير...";

  setTimeout(() => {
    const index = Math.floor((deg % 360) / 90);
    document.getElementById("wheel-res").textContent = prizes[index];
  }, 3000);
};
