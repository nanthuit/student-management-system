const api = "http://localhost:8080/api/students";

const output = document.getElementById("output");

// ---------------- ADD FORM ----------------
function showAddForm() {
    output.innerHTML = `
        <h4>Add Student</h4>
        <input id="name" class="form-control mb-2" placeholder="Name">
        <input id="email" class="form-control mb-2" placeholder="Email">
        <input id="course" class="form-control mb-2" placeholder="Course">
        <button class="btn btn-primary" onclick="addStudent()">Save</button>
    `;
}

function addStudent() {
    const s = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        course: document.getElementById("course").value
    };

    fetch(api, {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(s)
    })
    .then(res => res.json())
    .then(data => output.innerHTML = `<div class="alert alert-success">Student Added! ID: ${data.id}</div>`);
}

// ---------------- VIEW ALL ----------------
function getAllStudents() {
    fetch(api)
        .then(res => res.json())
        .then(data => {
            let html = `
                <h4>All Students</h4>
                <table class="table table-bordered">
                    <tr>
                        <th>ID</th><th>Name</th><th>Email</th><th>Course</th>
                    </tr>
            `;

            data.forEach(s => {
                html += `
                    <tr>
                        <td>${s.id}</td>
                        <td>${s.name}</td>
                        <td>${s.email}</td>
                        <td>${s.course}</td>
                    </tr>`;
            });

            html += "</table>";
            output.innerHTML = html;
        });
}

// ---------------- UPDATE FORM ----------------
function showUpdateForm() {
    output.innerHTML = `
        <h4>Update Student</h4>
        <input id="id" class="form-control mb-2" placeholder="Student ID">
        <input id="name" class="form-control mb-2" placeholder="New Name">
        <input id="email" class="form-control mb-2" placeholder="New Email">
        <input id="course" class="form-control mb-2" placeholder="New Course">
        <button class="btn btn-warning" onclick="updateStudent()">Update</button>
    `;
}

function updateStudent() {
    const id = document.getElementById("id").value;

    const s = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        course: document.getElementById("course").value
    };

    fetch(`${api}/${id}`, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(s)
    })
    .then(res => res.json())
    .then(data => output.innerHTML = `<div class="alert alert-warning">Student Updated!</div>`);
}

// ---------------- DELETE FORM ----------------
function showDeleteForm() {
    output.innerHTML = `
        <h4>Delete Student</h4>
        <input id="id" class="form-control mb-2" placeholder="Student ID">
        <button class="btn btn-danger" onclick="deleteStudent()">Delete</button>
    `;
}

function deleteStudent() {
    const id = document.getElementById("id").value;

    fetch(`${api}/${id}`, { method: "DELETE" })
        .then(() => output.innerHTML = `<div class="alert alert-danger">Student Deleted!</div>`);
}
