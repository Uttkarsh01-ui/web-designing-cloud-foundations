// Student Expense Calculator Logic
let budget = 5000;
let expenses = [];

const budgetDisplay = document.getElementById('budgetDisplay');
const totalSpentDisplay = document.getElementById('totalSpentDisplay');
const balanceDisplay = document.getElementById('balanceDisplay');
const expenseListBody = document.getElementById('expenseListBody');
const emptyMsg = document.getElementById('emptyMsg');

function updateDashboard() {
    let totalSpent = 0;
    expenses.forEach(item => {
        totalSpent += item.amount;
    });

    let balance = budget - totalSpent;

    budgetDisplay.textContent = budget;
    totalSpentDisplay.textContent = totalSpent;
    balanceDisplay.textContent = balance;

    if (balance < 0) {
        balanceDisplay.style.color = '#e53e3e';
    } else {
        balanceDisplay.style.color = '#38a169';
    }

    renderTable();
}

function renderTable() {
    expenseListBody.innerHTML = '';

    if (expenses.length === 0) {
        emptyMsg.style.display = 'block';
        return;
    }

    emptyMsg.style.display = 'none';

    expenses.forEach((item, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${item.date}</td>
            <td>${item.name}</td>
            <td>${item.category}</td>
            <td>Rs. ${item.amount}</td>
            <td><button class="del-btn" onclick="deleteExpense(${index})">Delete</button></td>
        `;
        expenseListBody.appendChild(row);
    });
}

window.deleteExpense = function(index) {
    expenses.splice(index, 1);
    updateDashboard();
};

document.getElementById('expenseForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('expenseName').value.trim();
    const amount = parseFloat(document.getElementById('expenseAmount').value);
    const category = document.getElementById('expenseCategory').value;

    if (name === '' || isNaN(amount) || amount <= 0) {
        alert('Please enter a valid expense name and positive amount.');
        return;
    }

    const today = new Date().toLocaleDateString('en-GB');
    expenses.push({
        date: today,
        name: name,
        category: category,
        amount: amount
    });

    document.getElementById('expenseName').value = '';
    document.getElementById('expenseAmount').value = '';

    updateDashboard();
});

document.getElementById('setBudgetBtn').addEventListener('click', function() {
    const newBudget = parseFloat(document.getElementById('newBudgetInput').value);
    if (!isNaN(newBudget) && newBudget >= 0) {
        budget = newBudget;
        document.getElementById('newBudgetInput').value = '';
        updateDashboard();
    } else {
        alert('Please enter a valid budget amount.');
    }
});

updateDashboard();
