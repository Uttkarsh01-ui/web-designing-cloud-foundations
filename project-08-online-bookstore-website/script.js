// Online Bookstore JS
const books = [
    { id: 1, title: "Programming in ANSI C", author: "E. Balagurusamy", category: "Programming", price: 340 },
    { id: 2, title: "Data Structures & Algorithms in C++", author: "Adam Drozdek", category: "Programming", price: 520 },
    { id: 3, title: "Cloud Computing: Concepts & Arch", author: "Thomas Erl", category: "Cloud & Networks", price: 650 },
    { id: 4, title: "Computer Networks (5th Edition)", author: "Andrew S. Tanenbaum", category: "Cloud & Networks", price: 590 },
    { id: 5, title: "Higher Engineering Mathematics", author: "B.S. Grewal", category: "Mathematics", price: 620 },
    { id: 6, title: "Digital Design & Microprocessors", author: "M. Morris Mano", category: "Hardware", price: 470 },
    { id: 7, title: "Learning Web Design: A Beginner's Guide", author: "Jennifer Robbins", category: "Programming", price: 410 },
    { id: 8, title: "AWS Certified Cloud Practitioner Study Guide", author: "Ben Piper", category: "Cloud & Networks", price: 580 }
];

let cart = [];

function renderBooks() {
    const searchVal = document.getElementById('searchInput').value.toLowerCase();
    const catVal = document.getElementById('categoryFilter').value;
    const grid = document.getElementById('bookGrid');
    const noBooksMsg = document.getElementById('noBooksMsg');

    grid.innerHTML = '';

    const filtered = books.filter(b => {
        const matchesSearch = b.title.toLowerCase().includes(searchVal) || b.author.toLowerCase().includes(searchVal);
        const matchesCat = (catVal === 'All') || (b.category === catVal);
        return matchesSearch && matchesCat;
    });

    if (filtered.length === 0) {
        noBooksMsg.style.display = 'block';
    } else {
        noBooksMsg.style.display = 'none';
        filtered.forEach(book => {
            const card = document.createElement('div');
            card.className = 'book-card';
            card.innerHTML = `
                <div>
                    <h4 class="book-title">${book.title}</h4>
                    <p class="book-author">by ${book.author}</p>
                    <span class="book-category">${book.category}</span>
                </div>
                <div class="book-price-row">
                    <span class="book-price">Rs. ${book.price}</span>
                    <button class="add-btn" onclick="addBookToCart(${book.id})">+ Add to Cart</button>
                </div>
            `;
            grid.appendChild(card);
        });
    }
}

window.addBookToCart = function(id) {
    const book = books.find(b => b.id === id);
    if (book) {
        cart.push(book);
        updateCart();
    }
};

window.removeBookFromCart = function(index) {
    cart.splice(index, 1);
    updateCart();
};

function updateCart() {
    const list = document.getElementById('cartList');
    list.innerHTML = '';

    if (cart.length === 0) {
        list.innerHTML = '<p class="empty-note" style="color:#94a3b8; font-size:0.85rem;">Your cart is empty.</p>';
        document.getElementById('bookCheckoutBtn').disabled = true;
    } else {
        document.getElementById('bookCheckoutBtn').disabled = false;
        cart.forEach((b, idx) => {
            const item = document.createElement('div');
            item.className = 'cart-item';
            item.innerHTML = `
                <span>${b.title.substring(0, 22)}... (Rs. ${b.price})</span>
                <button class="remove-btn" onclick="removeBookFromCart(${idx})">x</button>
            `;
            list.appendChild(item);
        });
    }

    const total = cart.reduce((sum, b) => sum + b.price, 0);
    document.getElementById('cartCount').textContent = cart.length;
    document.getElementById('cartTotalPrice').textContent = total;
}

document.getElementById('searchInput').addEventListener('input', renderBooks);
document.getElementById('categoryFilter').addEventListener('change', renderBooks);

document.getElementById('bookCheckoutBtn').addEventListener('click', function() {
    alert(`Order Placed! Total amount of Rs. ${document.getElementById('cartTotalPrice').textContent} will be billed on delivery.`);
    cart = [];
    updateCart();
});

renderBooks();
