// Food Ordering System JS
const canteenItems = [
    { id: 101, name: "Special Thali Meal", cat: "Meals", price: 100 },
    { id: 102, name: "Veg Grilled Sandwich", cat: "Snacks", price: 50 },
    { id: 103, name: "Fried Rice with Manchurian", cat: "Chinese", price: 80 },
    { id: 104, name: "Fresh Lime Soda", cat: "Beverages", price: 30 }
];

let cart = {};

function renderMenu() {
    const list = document.getElementById('foodList');
    list.innerHTML = '';
    canteenItems.forEach(item => {
        const div = document.createElement('div');
        div.className = 'food-item';
        div.innerHTML = `
            <span class="food-cat">${item.cat}</span>
            <h4>${item.name}</h4>
            <div class="food-price">Rs. ${item.price}</div>
            <button class="btn-add-food" onclick="addFood(${item.id})">+ Add to Order</button>
        `;
        list.appendChild(div);
    });
}

window.addFood = function(id) {
    const item = canteenItems.find(m => m.id === id);
    if (!item) return;
    if (cart[id]) cart[id].qty++;
    else cart[id] = { item, qty: 1 };
    updateSummary();
};

window.remFood = function(id) {
    if (cart[id]) {
        cart[id].qty--;
        if (cart[id].qty <= 0) delete cart[id];
        updateSummary();
    }
};

function updateSummary() {
    const box = document.getElementById('orderItemsSummary');
    box.innerHTML = '';
    const ids = Object.keys(cart);
    let total = 0;

    if (ids.length === 0) {
        box.innerHTML = '<p style="color:#94a3b8; font-size:0.85rem;">No items added yet. Click + on menu.</p>';
        document.getElementById('placeOrderBtn').disabled = true;
    } else {
        document.getElementById('placeOrderBtn').disabled = false;
        ids.forEach(id => {
            const entry = cart[id];
            const line = entry.item.price * entry.qty;
            total += line;
            const p = document.createElement('p');
            p.style.fontSize = '0.88rem';
            p.style.marginBottom = '4px';
            p.innerHTML = `
                ${entry.item.name} x ${entry.qty} = Rs. ${line}
                <button type="button" onclick="remFood(${id})" style="padding:1px 4px; margin-left:6px;">-</button>
            `;
            box.appendChild(p);
        });
    }

    document.getElementById('foodTotalAmount').textContent = total;
}

document.getElementById('foodOrderForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('custName').value.trim();
    const room = document.getElementById('custRoom').value.trim();
    const phone = document.getElementById('custPhone').value.trim();
    const total = document.getElementById('foodTotalAmount').textContent;

    const confBox = document.getElementById('confirmedOrderBox');
    confBox.style.display = 'block';
    confBox.innerHTML = `
        <strong>Order Placed Successfully!</strong><br>
        Customer: ${name} (${phone})<br>
        Delivery Location: ${room}<br>
        Pay Rs. ${total} on delivery.
    `;

    cart = {};
    updateSummary();
    document.getElementById('foodOrderForm').reset();
});

renderMenu();
