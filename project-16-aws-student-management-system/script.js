// Student Management System JS
let students = [
    { id: 1, roll: "24CSE101", name: "Uttkarsh Verma", branch: "CSE", email: "uttkarsh@college.edu", cgpa: "9.20" },
    { id: 2, roll: "24CSE102", name: "Rohan Das", branch: "CSE", email: "rohan@college.edu", cgpa: "8.45" },
    { id: 3, roll: "24ECE205", name: "Ananya Sen", branch: "ECE", email: "ananya@college.edu", cgpa: "8.90" }
];

let editingId = null;

function renderStudents() {
    const q = document.getElementById('searchInput').value.toLowerCase();
    const tbody = document.getElementById('studentTableBody');
    tbody.innerHTML = '';

    const filtered = students.filter(s => {
        return s.name.toLowerCase().includes(q) || s.roll.toLowerCase().includes(q) || s.branch.toLowerCase().includes(q);
    });

    filtered.forEach(s => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${s.roll}</strong></td>
            <td>${s.name}</td>
            <td>${s.branch}</td>
            <td>${s.email}</td>
            <td>${s.cgpa}</td>
            <td>
                <button class="action-btn edit-btn" onclick="editStudent(${s.id})">Edit</button>
                <button class="action-btn delete-btn" onclick="deleteStudent(${s.id})">Delete</button>
            </td>
        `;
        tbody.appendChild(tr);
    });
}

window.deleteStudent = function(id) {
    if (confirm("Are you sure you want to delete this student record?")) {
        students = students.filter(s => s.id !== id);
        renderStudents();
    }
};

window.editStudent = function(id) {
    const s = students.find(item => item.id === id);
    if (!s) return;

    editingId = id;
    document.getElementById('roll').value = s.roll;
    document.getElementById('name').value = s.name;
    document.getElementById('branch').value = s.branch;
    document.getElementById('email').value = s.email;
    document.getElementById('cgpa').value = s.cgpa;

    document.getElementById('formTitle').textContent = "Update Student Record";
    document.getElementById('saveBtn').textContent = "Update Record";
    document.getElementById('cancelBtn').style.display = "inline-block";
};

document.getElementById('cancelBtn').addEventListener('click', function() {
    editingId = null;
    document.getElementById('studentForm').reset();
    document.getElementById('formTitle').textContent = "Add New Student";
    document.getElementById('saveBtn').textContent = "Save Student Record";
    this.style.display = "none";
});

document.getElementById('studentForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const roll = document.getElementById('roll').value.trim();
    const name = document.getElementById('name').value.trim();
    const branch = document.getElementById('branch').value;
    const email = document.getElementById('email').value.trim();
    const cgpa = document.getElementById('cgpa').value;

    if (editingId !== null) {
        // Update existing
        const idx = students.findIndex(s => s.id === editingId);
        if (idx !== -1) {
            students[idx] = { id: editingId, roll, name, branch, email, cgpa };
        }
        editingId = null;
        document.getElementById('formTitle').textContent = "Add New Student";
        document.getElementById('saveBtn').textContent = "Save Student Record";
        document.getElementById('cancelBtn').style.display = "none";
    } else {
        // Add new
        students.push({
            id: Date.now(),
            roll,
            name,
            branch,
            email,
            cgpa
        });
    }

    document.getElementById('studentForm').reset();
    renderStudents();
});

document.getElementById('searchInput').addEventListener('input', renderStudents);
renderStudents();
