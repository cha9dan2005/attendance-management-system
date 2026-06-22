// Attendance Mark करो
function markPresent(index) {
    var students = JSON.parse(localStorage.getItem('sem6Students'));
    students[index].attendance++;
    localStorage.setItem('sem6Students', JSON.stringify(students));
    loadStudents();
}

function markAbsent(index) {
    var students = JSON.parse(localStorage.getItem('sem6Students'));
    if (students[index].attendance > 0) {
        students[index].attendance--;
    }
    localStorage.setItem('sem6Students', JSON.stringify(students));
    loadStudents();
}

// Student Delete करो
function deleteStudent(index) {
    if (confirm('Are you sure you want to delete this student?')) {
        var students = JSON.parse(localStorage.getItem('sem6Students'));
        students.splice(index, 1);
        localStorage.setItem('sem6Students', JSON.stringify(students));
        loadStudents();
    }
}

// All Clear करो
function clearAllStudents() {
    if (confirm('Delete all students? This cannot be undone!')) {
        localStorage.removeItem('sem6Students');
        loadStudents();
    }
}
// Page Load होते ही Students दिखाओ
document.addEventListener('DOMContentLoaded', function() {
    loadStudents();
});

// Form Submit = Student Add करो
document.getElementById('studentForm').addEventListener('submit', function(e) {
    e.preventDefault(); // Page Refresh Rok दो

    // Form se Data लो
    var name = document.getElementById('studentName').value.trim();
    var roll = document.getElementById('rollNo').value.trim();
    var reg = document.getElementById('regNo').value.trim();

    // Local Storage से पुराना Data लो
    var students = JSON.parse(localStorage.getItem('sem6Students')) || [];

    // Check: Roll No Duplicate तो नहीं
    var exists = students.find(s => s.roll === roll);
    if (exists) {
        alert('Error: Roll No. ' + roll + ' already exists!');
        return;
    }

    // Naya Student Object बनाओ
    students.push({
        name: name,
        roll: roll,
        reg: reg,
        attendance: 0
    });

    // Local Storage में Save करो
    localStorage.setItem('sem6Students', JSON.stringify(students));

    // Form Clear करो + Table Update करो
    document.getElementById('studentForm').reset();
    loadStudents();
    alert('Student Added Successfully!');
});

// Table में Students Load करो
function loadStudents() {
    var students = JSON.parse(localStorage.getItem('sem6Students')) || [];
    var tableBody = document.getElementById('studentTableBody');
    var noDataMsg = document.getElementById('noDataMsg');
    var table = document.getElementById('studentTable');

    tableBody.innerHTML = '';

    if (students.length === 0) {
        noDataMsg.style.display = 'block';
        table.style.display = 'none';
        return;
    }

    noDataMsg.style.display = 'none';
    table.style.display = 'table';

    students.forEach(function(student, index) {
        var row = `
            <tr>
                <td>${index + 1}</td>
                <td>${student.name}</td>
                <td>${student.roll}</td>
                <td>${student.reg}</td>
                <td>
                    <button onclick="markPresent(${index})" class="present-btn">P</button>
                    <span class="att-count">${student.attendance}</span>
                    <button onclick="markAbsent(${index})" class="absent-btn">A</button>
                </td>
                <td>
                    <button onclick="deleteStudent(${index})" class="delete-btn">Delete</button>
                </td>
            </tr>
        `;
        tableBody.innerHTML += row;
    });
}

// Present Mark करो
function markPresent(index) {
    var students = JSON.parse(localStorage.getItem('sem6Students'));
    students[index].attendance++;
    localStorage.setItem('sem6Students', JSON.stringify(students));
    loadStudents();
}

// Absent Mark करो
function markAbsent(index) {
    var students = JSON.parse(localStorage.getItem('sem6Students'));
    if (students[index].attendance > 0) {
        students[index].attendance--;
    }
    localStorage.setItem('sem6Students', JSON.stringify(students));
    loadStudents();
}

// Student Delete करो
function deleteStudent(index) {
    if (confirm('Are you sure you want to delete this student?')) {
        var students = JSON.parse(localStorage.getItem('sem6Students'));
        students.splice(index, 1);
        localStorage.setItem('sem6Students', JSON.stringify(students));
        loadStudents();
    }
}

// All Clear करो
function clearAllStudents() {
    if (confirm('Delete all students? This cannot be undone!')) {
        localStorage.removeItem('sem6Students');
        loadStudents();
    }
}
// Date Default Aaj ki Set Karo
document.addEventListener('DOMContentLoaded', function() {
    document.getElementById('attendanceDate').valueAsDate = new Date();
    loadStudents();
});

// Save Attendance Function
function saveAttendance() {
    var subject = document.getElementById('subjectSelect').value;
    var date = document.getElementById('attendanceDate').value;
    
    if (subject === '') {
        alert('Please Select a Subject First!');
        return;
    }
    if (date === '') {
        alert('Please Select a Date!');
        return;
    }

    var students = JSON.parse(localStorage.getItem('sem6Students')) || [];
    var attendanceRecord = {
        date: date,
        subject: subject,
        students: students
    };

    // Attendance History Save Karo
    var allAttendance = JSON.parse(localStorage.getItem('sem6AttendanceHistory')) || [];
    allAttendance.push(attendanceRecord);
    localStorage.setItem('sem6AttendanceHistory', JSON.stringify(allAttendance));
    
    alert(`Attendance Saved for ${subject} on ${date}!`);
}

// Export to Excel Function
function exportToExcel() {
    var students = JSON.parse(localStorage.getItem('sem6Students')) || [];
    
    if (students.length === 0) {
        alert('No students to export!');
        return;
    }

    // CSV Banayenge
    var csv = 'S.No,Student Name,Roll No,Reg. No,Total Attendance\n';
    
    students.forEach(function(student, index) {
        csv += `${index + 1},${student.name},${student.roll},${student.reg},${student.attendance}\n`;
    });

    // Download File
    var hiddenElement = document.createElement('a');
    hiddenElement.href = 'data:text/csv;charset=utf-8,' + encodeURI(csv);
    hiddenElement.target = '_blank';
    hiddenElement.download = 'Sem6_Attendance_' + new Date().toLocaleDateString() + '.csv';
    hiddenElement.click();
    
    alert('Excel File Downloaded!');
}
