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
const $count = document.querySelector("#count");
const $total = document.querySelector("#total");
const $cartItems = document.querySelector("#cart-items");
const $cartBox = document.querySelector("#cart-box");
const $cartToggle = document.querySelector("#cart-toggle");
const $cartPanel = document.querySelector("#cart-panel");

//تنسيق عشان السلة
if ($cartBox) $cartBox.style.cssText = "position:fixed;top:15px;left:15px;z-index:1000;direction:rtl;";
if ($cartPanel) $cartPanel.style.cssText = "display:none;width:270px;background:#fff5f8;border:2px solid #e598b3;border-radius:12px;padding:12px;margin-top:6px;";

/*تفريغ السلة*/
if ($cartPanel && !document.querySelector("#clear-cart-btn")) {
    const $clear = document.createElement("button");
    $clear.id = "clear-cart-btn";
    $clear.innerText = "تفريغ السلة 🗑️";
    $clear.style.cssText = "width:100%;margin-top:8px;padding:7px;background:#ffe4ee;color:#96385a;border:1px solid #e598b3;border-radius:8px;cursor:pointer;font-weight:bold;";
    $clear.onclick = () => { cart = []; saveCart(); renderCart(); };
    $cartPanel.appendChild($clear);
}

if ($cartToggle && $cartPanel) {
    $cartToggle.onclick = () => {
        $cartPanel.style.display = $cartPanel.style.display === "none" ? "block" : "none";
    };
}

function saveCart() {
    localStorage.setItem("cart", JSON.stringify(cart));
}

function getPriceNumber(price) {
    return Number(String(price).replace(/[^\d.]/g, "")) || 0;
}

function renderCart() {
    if ($count) $count.innerText = cart.length;
    if ($cartItems) $cartItems.innerHTML = cart.length ? "" : "<p style='text-align:center;color:#96385a;'>السلة فارغة</p>";

    let total = 0;
    cart.forEach((item, index) => {
        const priceNum = getPriceNumber(item.price);
        total += priceNum;
        if ($cartItems) {
            const p = document.createElement("p");
            p.style.cssText = "display:flex;justify-content:space-between;align-items:center;margin:6px 0;font-size:13px;";
            p.innerHTML = `<span>${item.name} - ${priceNum} ₪</span> <button style="background:none;border:none;cursor:pointer;">❌</button>`;
            p.querySelector("button").onclick = () => { cart.splice(index, 1); saveCart(); renderCart(); };
            $cartItems.appendChild(p);
        }
    });

    if ($total) $total.innerText = "الإجمالي: " + total + " ₪";
}

function addButtonsToCards() {   document.querySelectorAll("#products-list .product-card").forEach((card, i) => {
if (card.querySelector(".add-cart-btn")) return;
const name = card.querySelector("h3")?.innerText.trim();
const product = products.find(p => p.name === name) || products[i];
const btn = document.createElement("button");
btn.className = "add-cart-btn";
btn.innerText = "أضيفي للسلة 🛒";
btn.style.cssText = "width:100%;padding:8px;background:#96385a;color:#fff;border:none;border-radius:8px;cursor:pointer;font-weight:bold;";
btn.onclick = () => {
cart.push({ id: product.id, name: product.name, price: product.price });
saveCart();
renderCart();
btn.innerText = "تمت الإضافة ✔";
};
card.appendChild(btn);
});
}

addButtonsToCards();
renderCart();  

/*تاكيد الشراء */ 

if ($cartPanel && !document.querySelector("#checkout-btn")) {
    const $checkout = document.createElement("button");
    $checkout.id = "checkout-btn";
    $checkout.innerText = "تأكيد الشراء ✅";
    $checkout.style.cssText = "width:100%;margin-top:6px;padding:8px;background:#96385a;color:#fff;border:none;border-radius:8px;cursor:pointer;font-weight:bold;";

    const $orderForm = document.createElement("div");
    $orderForm.style.cssText = "display:none;margin-top:8px;padding-top:8px;border-top:1px dashed #e598b3;";
    $orderForm.innerHTML = `
        <input id="cust-name" type="text" placeholder="الاسم الكامل" style="width:100%;padding:6px;margin-bottom:5px;border:1px solid #e598b3;border-radius:6px;box-sizing:border-box;">
        <input id="cust-phone" type="tel" placeholder="رقم الهاتف" style="width:100%;padding:6px;margin-bottom:5px;border:1px solid #e598b3;border-radius:6px;box-sizing:border-box;">
        <input id="cust-address" type="text" placeholder="عنوان المنزل" style="width:100%;padding:6px;margin-bottom:6px;border:1px solid #e598b3;border-radius:6px;box-sizing:border-box;">
        <button id="confirm-order-btn" style="width:100%;padding:7px;background:#782946;color:#fff;border:none;border-radius:6px;cursor:pointer;font-weight:bold;">تم ✔️</button>
    `;

    $checkout.onclick = () => {
        if (!cart.length) return alert("السلة فارغة! أضيفي منتجات أولاً 🌸");
        $orderForm.style.display = $orderForm.style.display === "none" ? "block" : "none";
    };

    $orderForm.querySelector("#confirm-order-btn").onclick = () => {
        const name = $orderForm.querySelector("#cust-name").value.trim();
        const phone = $orderForm.querySelector("#cust-phone").value.trim();
        const address = $orderForm.querySelector("#cust-address").value.trim();

        if (!name || !phone || !address) return alert("يرجى تعبئة الاسم والرقم والعنوان 🌸");

      alert(`تم تأكيد طلبك بنجاح يا ${name} 💕\nسيتم التواصل معك على الرقم: ${phone}\nالتوصيل إلى: ${address}`);
        cart = [];
        saveCart();
        renderCart();
        $orderForm.style.display = "none";
        $cartPanel.style.display = "none";
        $orderForm.querySelectorAll("input").forEach(inp => inp.value = "");
    };

    $cartPanel.appendChild($checkout);
    $cartPanel.appendChild($orderForm);
}