// Food Ordering System JS
const menu = [
    { id: 1, name: "Veg Cheese Burger", category: "Snacks", price: 65, desc: "Crispy patty with fresh lettuce and cheese slice" },
    { id: 2, name: "Paneer Butter Masala Meal", category: "Meals", price: 120, desc: "Served with 3 rotis, jeera rice, and salad" },
    { id: 3, name: "Masala Dosa with Sambar", category: "South Indian", price: 50, desc: "Crispy dosa filled with potato masala and chutney" },
    { id: 4, name: "Chowmein Hakka Noodles", category: "Chinese", price: 60, desc: "Wok-tossed noodles with crunchy vegetables" },
    { id: 5, name: "Cold Coffee with Ice Cream", category: "Beverages", price: 45, desc: "Chilled blended coffee topped with vanilla scoop" },
    { id: 6, name: "Samosa Plate (2 pcs)", category: "Snacks", price: 25, desc: "Hot potato samosas with mint and tamarind chutney" }
];

let cart = {}; // id -> { item, qty }

function renderMenu() {
    const grid = document.getElementById('foodGrid');
    grid.innerHTML = '';

    menu.forEach(item => {
        const card = document.createElement('div');
        card.className = 'food-card';
        card.innerHTML = `
            <div>
                <h4>${item.name}</h4>
                <p class="food-desc">${item.desc}</p>
            </div>
            <div class="food-footer">
                <span class="price">Rs. ${item.price}</span>
                <button class="add-cart-btn" onclick="addToCart(${item.id})">+ Add</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

window.addToCart = function(id) {
    const foodItem = menu.find(m => m.id === id);
    if (!foodItem) return;

    if (cart[id]) {
        cart[id].qty++;
    } else {
        cart[id] = { item: foodItem, qty: 1 };
    }
    updateCartUI();
};

window.changeQty = function(id, delta) {
    if (cart[id]) {
        cart[id].qty += delta;
        if (cart[id].qty <= 0) {
            delete cart[id];
        }
        updateCartUI();
    }
};

function updateCartUI() {
    const container = document.getElementById('cartItemsContainer');
    container.innerHTML = '';

    const ids = Object.keys(cart);
    let totalItems = 0;
    let subtotal = 0;

    if (ids.length === 0) {
        container.innerHTML = '<p class="empty-cart-text" style="color:#94a3b8; font-size:0.9rem;">Your cart is empty.</p>';
        document.getElementById('checkoutBtn').disabled = true;
    } else {
        document.getElementById('checkoutBtn').disabled = false;
        ids.forEach(id => {
            const entry = cart[id];
            totalItems += entry.qty;
            const itemTotal = entry.item.price * entry.qty;
            subtotal += itemTotal;

            const row = document.createElement('div');
            row.className = 'cart-item-row';
            row.innerHTML = `
                <div>
                    <strong>${entry.item.name}</strong><br>
                    <small>Rs. ${entry.item.price} x ${entry.qty} = Rs. ${itemTotal}</small>
                </div>
                <div class="qty-controls">
                    <button class="qty-btn" onclick="changeQty(${id}, -1)">-</button>
                    <span>${entry.qty}</span>
                    <button class="qty-btn" onclick="changeQty(${id}, 1)">+</button>
                </div>
            `;
            container.appendChild(row);
        });
    }

    const deliveryFee = ids.length > 0 ? 20 : 0;
    const grandTotal = subtotal + deliveryFee;

    document.getElementById('cartCount').textContent = totalItems;
    document.getElementById('cartTotalNav').textContent = grandTotal;
    document.getElementById('subtotalVal').textContent = subtotal;
    document.getElementById('grandTotalVal').textContent = grandTotal;
}

document.getElementById('checkoutBtn').addEventListener('click', function() {
    const orderId = 'ORD-' + Math.floor(100000 + Math.random() * 900000);
    document.getElementById('orderIdText').textContent = orderId;

    let summaryHtml = '<ul style="list-style:none; padding:10px 0; font-size:0.9rem;">';
    Object.keys(cart).forEach(id => {
        const e = cart[id];
        summaryHtml += `<li>${e.qty}x ${e.item.name} (Rs. ${e.item.price * e.qty})</li>`;
    });
    summaryHtml += `</ul><p><strong>Total Bill: Rs. ${document.getElementById('grandTotalVal').textContent}</strong></p>`;

    document.getElementById('modalOrderDetails').innerHTML = summaryHtml;
    document.getElementById('orderModal').style.display = 'flex';

    // Clear cart
    cart = {};
    updateCartUI();
});

document.getElementById('closeModalBtn').addEventListener('click', function() {
    document.getElementById('orderModal').style.display = 'none';
});

renderMenu();
updateCartUI();
