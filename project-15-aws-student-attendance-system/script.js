// Attendance Logic Script
let students = [
    { id: 1, roll: "24CSE01", name: "Aarav Sharma", attended: 18, totalClasses: 20 },
    { id: 2, roll: "24CSE02", name: "Aditi Rao", attended: 19, totalClasses: 20 },
    { id: 3, roll: "24CSE03", name: "Kunal Mehra", attended: 14, totalClasses: 20 },
    { id: 4, roll: "24CSE04", name: "Uttkarsh Verma", attended: 20, totalClasses: 20 }
];

let todayStatus = { 1: 'P', 2: 'P', 3: 'A', 4: 'P' };

function renderAttendanceTable() {
    const tbody = document.getElementById('attendanceTbody');
    tbody.innerHTML = '';

    let present = 0;
    let absent = 0;
    let totalPctSum = 0;

    students.forEach(st => {
        const isPresent = todayStatus[st.id] === 'P';
        if (isPresent) present++; else absent++;

        const pct = Math.round((st.attended / st.totalClasses) * 100);
        totalPctSum += pct;

        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td><strong>${st.roll}</strong></td>
            <td>${st.name}</td>
            <td>
                <label class="radio-attend">
                    <input type="radio" name="status_${st.id}" value="P" ${isPresent ? 'checked' : ''} onchange="setStatus(${st.id}, 'P')"> Present
                </label>
                <label class="radio-attend">
                    <input type="radio" name="status_${st.id}" value="A" ${!isPresent ? 'checked' : ''} onchange="setStatus(${st.id}, 'A')"> Absent
                </label>
            </td>
            <td>${st.attended} / ${st.totalClasses}</td>
            <td>
                <span class="status-badge ${pct >= 75 ? 'badge-green' : 'badge-red'}">${pct}%</span>
            </td>
        `;
        tbody.appendChild(tr);
    });

    document.getElementById('totalCount').textContent = students.length;
    document.getElementById('presentCount').textContent = present;
    document.getElementById('absentCount').textContent = absent;
    const avgPct = students.length > 0 ? Math.round(totalPctSum / students.length) : 0;
    document.getElementById('overallPct').textContent = `${avgPct}%`;
}

window.setStatus = function(id, val) {
    todayStatus[id] = val;
    renderAttendanceTable();
};

document.getElementById('addStudentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const roll = document.getElementById('newRoll').value.trim();
    const name = document.getElementById('newName').value.trim();

    if (!roll || !name) return;

    const newId = students.length + 1;
    students.push({
        id: newId,
        roll: roll,
        name: name,
        attended: 0,
        totalClasses: 0
    });
    todayStatus[newId] = 'P';

    document.getElementById('newRoll').value = '';
    document.getElementById('newName').value = '';
    renderAttendanceTable();
});

document.getElementById('saveAttendanceBtn').addEventListener('click', function() {
    students.forEach(st => {
        st.totalClasses++;
        if (todayStatus[st.id] === 'P') {
            st.attended++;
        }
    });
    alert(`Today's attendance saved successfully for date: ${document.getElementById('attendDate').value}`);
    renderAttendanceTable();
});

// Set default date to today
document.getElementById('attendDate').value = new Date().toISOString().split('T')[0];
renderAttendanceTable();
