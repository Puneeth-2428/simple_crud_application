const API_URL = "/api/v1/users";

// Load all users when page loads
document.addEventListener("DOMContentLoaded", loadUsers);

function loadUsers() {
    fetch(API_URL)
        .then(res => res.json())
        .then(users => {
            const tbody = document.getElementById("userTableBody");
            tbody.innerHTML = "";
            users.forEach(user => {
                const row = document.createElement("tr");
                row.innerHTML = `
                    <td>${user.id}</td>
                    <td>${user.name}</td>
                    <td>${user.email}</td>
                    <td>
                        <button onclick="editUser(${user.id}, '${user.name}', '${user.email}')">Edit</button>
                        <button onclick="deleteUser(${user.id})">Delete</button>
                    </td>
                `;
                tbody.appendChild(row);
            });
        })
        .catch(err => setStatus("Error loading users: " + err, true));
}

//CLIENT-SIDE VALIDATION

function clearFieldErrors() {
    document.getElementById("nameError").innerText = "";
    document.getElementById("emailError").innerText = "";
    document.getElementById("name").classList.remove("invalid");
    document.getElementById("email").classList.remove("invalid");
}

function validateForm(name, email) {
    let isValid = true;
    clearFieldErrors();

    //Name checks
    if (name.length === 0) {
        document.getElementById("nameError").innerText = "Name is required.";
        document.getElementById("name").classList.add("invalid");
        isValid = false;
    } else if (name.length < 2 || name.length > 50) {
        document.getElementById("nameError").innerText = "Name must be between 2 and 50 characters.";
        document.getElementById("name").classList.add("invalid");
        isValid = false;
    }

    //Email checks
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email.length === 0) {
        document.getElementByIad("emailError").innerText = "Email is required.";
        document.getElementById("email").classList.add("invalid");
        isValid = false;
    } else if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerText = "Enter a valid email address.";
        document.getElementById("email").classList.add("invalid");
        isValid = false;
    }

    return isValid;
}

//CRUD OPERATIONS

function saveUser() {
    const id = document.getElementById("userId").value;
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();


    if (!validateForm(name, email)) {
        setStatus("Please fix the errors above before submitting.", true);
        return;
    }

    const user = { name: name, email: email };

    if (id) {

        fetch(`${API_URL}/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user)
        })
            .then(handleResponse)
            .then(() => {
                setStatus("User updated successfully.");
                resetForm();
                loadUsers();
            })
            .catch(err => setStatus(err.message, true));
    } else {
        fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(user)
        })
            .then(handleResponse)
            .then(() => {
                setStatus("User added successfully.");
                resetForm();
                loadUsers();
            })
            .catch(err => setStatus(err.message, true));
    }
}
function editUser(id, name, email) {
    clearFieldErrors();
    document.getElementById("userId").value = id;
    document.getElementById("name").value = name;
    document.getElementById("email").value = email;
    document.getElementById("form-title").innerText = "Edit User";
    document.getElementById("saveBtn").innerText = "Update User";
    document.getElementById("cancelBtn").style.display = "inline-block";
}

function deleteUser(id) {
    if (!confirm("Are you sure you want to delete this user?")) return;

    fetch(`${API_URL}/${id}`, { method: "DELETE" })
        .then(() => {
            setStatus("User deleted successfully.");
            loadUsers();
        })
        .catch(err => setStatus("Error deleting user: " + err, true));
}

function resetForm() {
        clearFieldErrors();
        document.getElementById("userId").value = "";
        document.getElementById("name").value = "";
        document.getElementById("email").value = "";
        document.getElementById("form-title").innerT344ext = "Add New User";
        document.getElementById("saveBtn").innerText = "Add User";
        document.getElementById("cancelBtn").style.display = "none";
    }

    function setStatus(message, isError = false) {
        const el = document.getElementById("statusMsg");
        el.innerText = message;
        el.style.color = isError ? "red" : "green";
}