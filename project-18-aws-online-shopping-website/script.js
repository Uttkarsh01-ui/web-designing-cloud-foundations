// Online Shopping Logic
const catalog = [
    { id: 1, name: "Wireless Optical Mouse", cat: "Electronics", price: 399 },
    { id: 2, name: "USB-C Multiport Adapter 4-in-1", cat: "Electronics", price: 699 },
    { id: 3, name: "Spiral Coding Notebook (300 pgs)", cat: "Stationery", price: 140 },
    { id: 4, name: "Scientific Calculator FX-991CW", cat: "Electronics", price: 950 },
    { id: 5, name: "Desk Study Lamp (Rechargeable LED)", cat: "Hostel Essentials", price: 450 },
    { id: 6, name: "Stainless Steel Water Flask (1 Litre)", cat: "Hostel Essentials", price: 320 }
];

let cart = {};

function renderProducts() {
    const q = document.getElementById('shopSearch').value.toLowerCase();
    const cat = document.getElementById('shopCategory').value;
    const grid = document.getElementById('productGrid');
    grid.innerHTML = '';

    const filtered = catalog.filter(p => {
        const matchesQ = p.name.toLowerCase().includes(q);
        const matchesCat = (cat === 'All') || (p.cat === cat);
        return matchesQ && matchesCat;
    });

    filtered.forEach(p => {
        const card = document.createElement('div');
        card.className = 'prod-card';
        card.innerHTML = `
            <div>
                <span class="prod-cat">${p.cat}</span>
                <h4 class="prod-title">${p.name}</h4>
            </div>
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:15px;">
                <span class="prod-price">Rs. ${p.price}</span>
                <button class="add-shop-btn" onclick="addToCart(${p.id})">+ Add</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

window.addToCart = function(id) {
    const p = catalog.find(item => item.id === id);
    if (!p) return;
    if (cart[id]) cart[id].qty++;
    else cart[id] = { item: p, qty: 1 };
    updateCartUI();
};

window.updateQty = function(id, d) {
    if (cart[id]) {
        cart[id].qty += d;
        if (cart[id].qty <= 0) delete cart[id];
        updateCartUI();
    }
};

function updateCartUI() {
    const list = document.getElementById('cartItemsList');
    list.innerHTML = '';
    const ids = Object.keys(cart);

    let subtotal = 0;
    let totalItems = 0;

    if (ids.length === 0) {
        list.innerHTML = '<p style="color:#94a3b8; text-align:center; padding:20px;">Cart is empty.</p>';
        document.getElementById('orderCheckoutBtn').disabled = true;
    } else {
        document.getElementById('orderCheckoutBtn').disabled = false;
        ids.forEach(id => {
            const entry = cart[id];
            totalItems += entry.qty;
            const lineTotal = entry.item.price * entry.qty;
            subtotal += lineTotal;

            const div = document.createElement('div');
            div.className = 'cart-row';
            div.innerHTML = `
                <div>
                    <strong>${entry.item.name}</strong><br>
                    <small>Rs. ${entry.item.price} x ${entry.qty} = Rs. ${lineTotal}</small>
                </div>
                <div>
                    <button onclick="updateQty(${id}, -1)" style="padding:2px 6px;">-</button>
                    <span style="margin:0 6px;">${entry.qty}</span>
                    <button onclick="updateQty(${id}, 1)" style="padding:2px 6px;">+</button>
                </div>
            `;
            list.appendChild(div);
        });
    }

    const tax = Math.round(subtotal * 0.05);
    const grand = subtotal + tax;

    document.getElementById('cartCountBadge').textContent = totalItems;
    document.getElementById('cartSubtotal').textContent = subtotal;
    document.getElementById('cartTax').textContent = tax;
    document.getElementById('cartGrandTotal').textContent = grand;
}

window.toggleCart = function() {
    const drawer = document.getElementById('cartDrawer');
    drawer.scrollIntoView({ behavior: 'smooth' });
};

document.getElementById('orderCheckoutBtn').addEventListener('click', function() {
    alert(`Order simulation completed! Order stored with total Rs. ${document.getElementById('cartGrandTotal').textContent}.`);
    cart = {};
    updateCartUI();
});

document.getElementById('shopSearch').addEventListener('input', renderProducts);
document.getElementById('shopCategory').addEventListener('change', renderProducts);
renderProducts();
updateCartUI();
