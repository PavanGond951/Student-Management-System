let students = JSON.parse(localStorage.getItem("students")) || [];
let chart;

// GRADE LOGIC
function calculateGrade(m) {
  if (m >= 90) return "A";
  if (m >= 80) return "B";
  if (m >= 70) return "C";
  if (m >= 60) return "D";
  return "Fail";
}

// SAVE (ADD / UPDATE)
function saveStudent() {
  const index = document.getElementById("editIndex").value;
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const course = document.getElementById("course").value;
  const marks = Number(document.getElementById("marks").value);

  if (!name || !email || !mobile || course === "") {
    alert("All fields required");
    return;
  }

  if (!/^\d{10}$/.test(mobile)) {
    alert("Mobile must be 10 digits");
    return;
  }

  if (marks < 0 || marks > 100) {
    alert("Marks must be 0–100");
    return;
  }

  const studentData = {
    id: index === "" ? Date.now() : students[index].id,
    name,
    email,
    mobile,
    course,
    marks,
    grade: calculateGrade(marks)
  };

  if (index === "") {
    students.push(studentData);
  } else {
    students[index] = studentData;
  }

  localStorage.setItem("students", JSON.stringify(students));
  clearForm();
  displayStudents(students);
  updateCourseChart();
}

// DISPLAY
function displayStudents(data) {
  const table = document.getElementById("studentTable");
  table.innerHTML = "";

  if (data.length === 0) {
    table.innerHTML = `<tr><td colspan="6">No Students Found</td></tr>`;
    return;
  }

  data.forEach((s, i) => {
    table.innerHTML += `
      <tr>
        <td>${s.id}</td>
        <td>${s.name}</td>
        <td>${s.course}</td>
        <td>${s.marks}</td>
        <td>${s.grade}</td>
        <td>
          <button class="edit" onclick="editStudent(${i})">Edit</button>
          <button class="delete" onclick="deleteStudent(${i})">Delete</button>
        </td>
      </tr>
    `;
  });
}

// EDIT
function editStudent(index) {
  const s = students[index];
  document.getElementById("editIndex").value = index;
  document.getElementById("name").value = s.name;
  document.getElementById("email").value = s.email;
  document.getElementById("mobile").value = s.mobile;
  document.getElementById("course").value = s.course;
  document.getElementById("marks").value = s.marks;
}

// DELETE
function deleteStudent(index) {
  if (!confirm("Delete this student?")) return;
  students.splice(index, 1);
  localStorage.setItem("students", JSON.stringify(students));
  displayStudents(students);
  updateCourseChart();
}

// FILTER BY COURSE
function filterByCourse() {
  const c = document.getElementById("courseFilter").value;
  displayStudents(c ? students.filter(s => s.course === c) : students);
}

// CLEAR FORM
function clearForm() {
  document.getElementById("editIndex").value = "";
  document.getElementById("name").value = "";
  document.getElementById("email").value = "";
  document.getElementById("mobile").value = "";
  document.getElementById("course").value = "";
  document.getElementById("marks").value = "";
}

// COURSE CHART
function updateCourseChart() {
  const counts = {
    "Computer Science": 0,
    "Mechanical": 0,
    "Civil": 0,
    "AIML": 0,
    "AIDS": 0,
    "E&C": 0
  };

  students.forEach(s => counts[s.course]++);

  if (chart) chart.destroy();

  chart = new Chart(document.getElementById("courseChart"), {
    type: "bar",
    data: {
      labels: Object.keys(counts),
      datasets: [{
        label: "Students per Course",
        data: Object.values(counts)
      }]
    }
  });
}

// INITIAL LOAD
displayStudents(students);
updateCourseChart();
