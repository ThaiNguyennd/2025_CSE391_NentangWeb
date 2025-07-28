let students = [];

const form = document.getElementById("studentForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const dobInput = document.getElementById("dob");
const indexInput = document.getElementById("index");
const message = document.getElementById("message");
const table = document.getElementById("studentTable");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const dob = dobInput.value;
  const gender = document.querySelector('input[name="gender"]:checked').value;
  const index = indexInput.value;

  const student = { name, email, gender, dob };

  if (index === "") {
    students.push(student);
    showMessage("Đã thêm sinh viên");
  } else {
    students[index] = student;
    showMessage("Đã cập nhật sinh viên");
  }

  renderTable();
  form.reset();
  indexInput.value = "";
});

function renderTable() {
  table.innerHTML = "";
  students.forEach((s, i) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${s.name}</td>
      <td>${s.email}</td>
      <td>${s.gender}</td>
      <td>${s.dob}</td>
      <td>
        <button class="edit-btn" onclick="editStudent(${i})">Sửa</button>
        <button class="delete-btn" onclick="deleteStudent(${i})">Xoá</button>
      </td>
    `;
    table.appendChild(row);
  });
}

function editStudent(i) {
  const s = students[i];
  nameInput.value = s.name;
  emailInput.value = s.email;
  dobInput.value = s.dob;
  indexInput.value = i;
  document.querySelector(`input[name="gender"][value="${s.gender}"]`).checked = true;
}

function deleteStudent(i) {
  if (confirm("Bạn chắc chắn xoá?")) {
    students.splice(i, 1);
    renderTable();
    showMessage("Đã xoá sinh viên");
    form.reset();
    indexInput.value = "";
  }
}

function showMessage(msg) {
  message.textContent = msg;
  setTimeout(() => (message.textContent = ""), 2000);
}
