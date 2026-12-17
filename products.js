const products = [
    { id: 1, name: "ملمع شفاه إلف ليب أويل - e.l.f. Glow Reviver Lip Oil", category: "lips", price: "45 ₪", image: "image_4.jpg", desc: "زيت وملمع شفاه مرطب يمنحكِ لمعاناً زجاجياً ساحراً ولوناً وردياً دافئاً دون أي شعور باللزوجة." },
    { id: 2, name: "ماسكارا مايبيلين سكاي هاي - Maybelline Sky High", category: "eyes", price: "65 ₪", image: "image_5.jpg", desc: "ماسكارا لتطويل وتكثيف الرموش بتركيبة خفيفة تدوم 12 ساعة لنظرة آسرة ورموش تصل للسماء." },
    { id: 3, name: "بودرة التثبيت إيزي بيك من هدى بيوتي - Huda Beauty Easy Bake", category: "face", price: "175 ₪", image: "image_6.jpg", desc: "بودرة حرة فائقة النعومة بلون وردي حريري تثبت المكياج وتخفي المسام لإطلالة مخملية مشرقة." },
    { id: 4, name: "بلاشر مضغوط مخملي - Silky Rose Blush", category: "face", price: "55 ₪", image: "image_10.jpg", desc: "أحمر خدود مضغوط بمرآة مدمجة يمنح وجنتيكِ تورداً طبيعياً ناعماً بلمسة واحدة تدوم طويلاً." },
    { id: 5, name: "ستيك بلاشر كريمي دوز أوف كولورز - Dose of Colors Blush Stick", category: "face", price: "95 ₪", image: "image_9.jpg", desc: "أحمر خدود كريمي بتصميم قلب أنيق، ينساب بنعومة على البشرة ليندمج بسهولة ويمنحكِ توهجاً صحياً." },
    { id: 6, name: "بخاخ تثبيت المكياج إيزي بيك - Huda Beauty Setting Spray", category: "face", price: "155 ₪", image: "image_7.jpg", desc: "رذاذ تثبيت منعش يحافظ على ثبات مكياجكِ طوال اليوم ويمنح بشرتكِ ملمساً ناعماً ومظهراً متألقاً." },
    { id: 7, name: "ملمع شفاه كيكو ميلانو - KIKO Milano 3D Hydra Lipgloss", category: "lips", price: "70 ₪", image: "image_8.jpg", desc: "ملمع شفاه غني بحبيبات اللؤلؤ الوردية البراقة لامتلاء فوري ولمعان ثلاثي الأبعاد يخطف الأنظار." },
    { id: 8, name: "ستيك متعدد الاستخدامات من إلف - e.l.f. Monochromatic Multi-Stick", category: "face", price: "40 ₪", image: "image_1 (1).jpg", desc: "قلم كريمي عملي 3 في 1 للخدود والشفاه والعيون، يضفي لمسة لونية دافئة ومشرقة في ثوانٍ." }
];
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let $count = document.querySelector("#count");
let $total = document.querySelector("#total");
let $cartItems = document.querySelector("#cart-items");
let $cartBox = document.querySelector("#cart-box");
let $cartToggle = document.querySelector("#cart-toggle");
let $cartPanel = document.querySelector("#cart-panel");
if ($cartBox) {
$cartBox.style.position = "fixed";
$cartBox.style.top = "15px";
$cartBox.style.right = "15px";
$cartBox.style.zIndex = "1000";
}
if ($cartPanel) {
$cartPanel.style.background = "#ffffff";
 $cartPanel.style.border = "1px solid #e598b3";
$cartPanel.style.padding = "10px";
$cartPanel.style.marginTop = "6px";
}
if ($cartToggle && $cartPanel) {
$cartToggle.addEventListener("click", function () {
 if ($cartPanel.style.display === "none") {
$cartPanel.style.display = "block";
} else {
 $cartPanel.style.display = "none";
 }
});
}
function saveCart() {
localStorage.setItem("cart", JSON.stringify(cart));
}
function getPriceNumber(priceValue) {
let text = String(priceValue);
let cleaned = "";
for (let k = 0; k < text.length; k++) {
 let ch = text[k];
 if ((ch >= "0" && ch <= "9") || ch === ".") {
cleaned = cleaned + ch;
 }
}
let num = Number(cleaned);
if (isNaN(num)) {
 return 0;
}
return num;
}
function renderCart() {
 if ($count) {
 $count.innerText = cart.length;
}
if ($cartItems) {
 $cartItems.innerHTML = "";
}
let total = 0;
 for (let j = 0; j < cart.length; j++) {
let item = cart[j];
 let priceNum = getPriceNumber(item.price);
 total = total + priceNum;
 if ($cartItems) {
 let $p = document.createElement("p");
 $p.innerText = item.name + " - " + priceNum + " ₪";
 $cartItems.appendChild($p);
 }
}
if ($total) {
 $total.innerText = "Total: " + total + " ₪";
}
}
function addButtonsToCards() {
let $cards = document.querySelectorAll("#products-list .product-card");
for (let i = 0; i < $cards.length; i++) {
let $card = $cards[i];
let product = products[i];
if ($card.querySelector(".add-cart-btn")) {
continue;
}
let $btn = document.createElement("button");
$btn.className = "add-cart-btn";
$btn.innerText = "Add to cart";
$btn.addEventListener("click", function () {
cart.push({
id: product.id,
name: product.name,
price: product.price
});
saveCart();
renderCart();
$btn.innerText = "Added ✔︎";
});
$card.appendChild($btn);
}
}
addButtonsToCards();
renderCart();
