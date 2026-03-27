let employees = JSON.parse(localStorage.getItem("employees")) || [];

const inputName = document.getElementById("inputName");
const inputDob = document.getElementById("inputDob");
const inputEmail = document.getElementById("inputEmail");
const inputAddress = document.getElementById("inputAddress");
const editId = document.getElementById("editId");
const btnSubmit = document.getElementById("btnSubmit");
const tableBody = document.getElementById("tableBody");
const formTitle = document.getElementById("formTitle");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
const listCount = document.getElementById("listCount");

function renderTable(list) {
    tableBody.innerHTML = "";

    if (list.length === 0) {
        emptyState.style.display = "block";
        tableBody.parentElement.style.display = "none";
        listCount.innerText = "0 kết quả";
    } else {
        emptyState.style.display = "none";
        tableBody.parentElement.style.display = "table";
        listCount.innerText = list.length + " kết quả";

        list.forEach(function (emp, index) {
            let dobArr = emp.dob.split("-");
            let formatDob = dobArr[2] + "/" + dobArr[1] + "/" + dobArr[0];

            let tr = document.createElement("tr");
            tr.innerHTML = `
                <td>${index + 1}</td>
                <td class="td-name">${emp.name}</td>
                <td>${formatDob}</td>
                <td class="td-email">${emp.email}</td>
                <td>${emp.address}</td>
                <td>
                    <div class="td-actions">
                        <button class="btn btn-sm btn-edit" onclick="editEmployee(${emp.id})">✏ Sửa</button>
                        <button class="btn btn-sm btn-delete" onclick="deleteEmployee(${emp.id})">✕ Xóa</button>
                    </div>
                </td>
            `;
            tableBody.appendChild(tr);
        });
    }
}

function saveAndRender() {
    localStorage.setItem("employees", JSON.stringify(employees));
    renderTable(employees);
}

function resetForm() {
    inputName.value = "";
    inputDob.value = "";
    inputEmail.value = "";
    inputAddress.value = "";
    editId.value = "";
    formTitle.innerText = "Thêm nhân viên mới";
    btnSubmit.innerText = "Thêm nhân viên";
}

btnSubmit.addEventListener("click", function () {
    let name = inputName.value.trim();
    let dob = inputDob.value;
    let email = inputEmail.value.trim();
    let address = inputAddress.value.trim();
    let currentId = editId.value;

    if (name === "" || dob === "" || email === "") {
        alert("Vui lòng nhập đầy đủ Họ tên, Ngày sinh và Email!");
        return;
    }

    let viTriACong = email.indexOf("@");
    let viTriCham = email.lastIndexOf(".");

    if (
        viTriACong < 1 ||
        viTriCham < viTriACong + 2 ||
        viTriCham === email.length - 1 ||
        email.includes(" ")
    ) {
        alert("Email không đúng định dạng!");
        return;
    }

    let isEmailExist = employees.some(function (emp) {
        return emp.email === email && emp.id != currentId;
    });

    if (isEmailExist) {
        alert("Email đã bị trùng với nhân viên khác!");
        return;
    }

    if (currentId === "") {
        let newId = employees.length + 1;
        employees.push({
            id: newId,
            name: name,
            dob: dob,
            email: email,
            address: address
        });
        alert("Thêm nhân viên thành công!");
    } else {
        let empIndex = employees.findIndex(function (emp) {
            return emp.id == currentId;
        });
        if (empIndex !== -1) {
            employees[empIndex].name = name;
            employees[empIndex].dob = dob;
            employees[empIndex].email = email;
            employees[empIndex].address = address;
            alert("Cập nhật nhân viên thành công!");
        }
    }

    saveAndRender();
    resetForm();
});

window.deleteEmployee = function (id) {
    let emp = employees.find(function (e) { return e.id == id; });
    if (!emp) return;

    let confirmDelete = confirm("Bạn có chắc muốn xóa nhân viên " + emp.name + " không?");
    if (confirmDelete) {
        employees = employees.filter(function (e) { return e.id != id; });
        saveAndRender();
        alert("Xóa nhân viên thành công!");
    }
};

window.editEmployee = function (id) {
    let emp = employees.find(function (e) { return e.id == id; });
    if (emp) {
        inputName.value = emp.name;
        inputDob.value = emp.dob;
        inputEmail.value = emp.email;
        inputAddress.value = emp.address;
        editId.value = emp.id;

        formTitle.innerText = "Cập nhật nhân viên";
        btnSubmit.innerText = "Lưu thay đổi";
    }
};

searchInput.addEventListener("input", function () {
    let keyword = searchInput.value.toLowerCase().trim();
    let filteredData = employees.filter(function (emp) {
        return emp.name.toLowerCase().includes(keyword) || emp.email.toLowerCase().includes(keyword);
    });
    renderTable(filteredData);
});

let btnReset = document.querySelector(".btn-secondary");
if (btnReset) {
    btnReset.addEventListener("click", resetForm);
}

renderTable(employees);