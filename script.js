// script.js

let students = [];
let currentId = 1;

const form = document.getElementById('student-form');
const tableBody = document.getElementById('student-table-body');
const studentIdInput = document.getElementById('student-id');
const fullNameInput = document.getElementById('full-name');
const emailInput = document.getElementById('email');
const gradeInput = document.getElementById('grade');

// Render students
function renderStudents() {
  tableBody.innerHTML = '';
  students.forEach(student => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${student.id}</td>
      <td>${student.name}</td>
      <td>${student.email}</td>
      <td>${student.grade}</td>
      <td>
        <button class="edit" onclick="editStudent(${student.id})">Edit</button>
        <button class="delete" onclick="deleteStudent(${student.id})">Delete</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

// Add or update student
form.addEventListener('submit', function(e) {
  e.preventDefault();
  const id = studentIdInput.value;
  const name = fullNameInput.value;
  const email = emailInput.value;
  const grade = gradeInput.value;

  if (id) {
    // Update existing student
    const student = students.find(s => s.id == id);
    student.name = name;
    student.email = email;
    student.grade = grade;
  } else {
    // Add new student
    students.push({ id: currentId++, name, email, grade });
  }

  form.reset();
  studentIdInput.value = '';
  renderStudents();
});

// Edit student
function editStudent(id) {
  const student = students.find(s => s.id == id);
  studentIdInput.value = student.id;
  fullNameInput.value = student.name;
  emailInput.value = student.email;
  gradeInput.value = student.grade;
}

// Delete student
function deleteStudent(id) {
  students = students.filter(s => s.id != id);
  renderStudents();
}
