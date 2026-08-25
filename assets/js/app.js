const cl = console.log;

const form = document.getElementById("form");
const todoContainer = document.getElementById("todoContainer");
const taskNameControl = document.getElementById("task");
const categoryControl = document.getElementById("category");
const statusControl = document.getElementById("status");
const dateControl = document.getElementById("date");
const submitBtn = document.getElementById("submitBtn");
const updateBtn = document.getElementById("updateBtn");

// Database

let todoArr = [
  {
    id: "101",
    taskName: "Complete JavaScript Practice",
    priority: "High",
    category: "Study",
    status: "In Progress",
    dueDate: "2026-08-26",
  },
  {
    id: "102",
    taskName: "Buy Groceries",
    priority: "Medium",
    category: "Shopping",
    status: "Pending",
    dueDate: "2026-08-27",
  },
  {
    id: "103",
    taskName: "Go to Gym",
    priority: "Low",
    category: "Personal",
    status: "Completed",
    dueDate: "2026-08-25",
  },
  {
    id: "104",
    taskName: "Finish Bootstrap Project",
    priority: "High",
    category: "Work",
    status: "In Progress",
    dueDate: "2026-08-29",
  },
];

// Functions

function showOnUI(arr) {
  let result = "";

  arr.forEach((ele, i) => {
    result += `
                                <tr id="${ele.id}">
                                    <td>${i + 1}</td>
                                    <td>${ele.taskName}</td>
                                    <td>${ele.priority}</td>
                                    <td>${ele.category}</td>
                                    <td>${ele.status}</td>
                                    <td>${ele.dueDate}</td>
                                    <td class="d-flex justify-content-between">
                                        <i onclick = "editTodo(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                                        <i onclick="removeTodo(this)" class="fa-solid fa-trash-can fa-2x text-danger"></i>
                                    </td>
                                </tr>`;
  });
  todoContainer.innerHTML = result;
}

showOnUI(todoArr);

// Creating  tr

function createTr(newTodo) {
  let tr = document.createElement("tr");

  tr.id = newTodo.id;

  tr.innerHTML = `
                                    <td>${todoArr.length}</td>
                                    <td>${newTodo.taskName}</td>
                                    <td>${newTodo.priority}</td>
                                    <td>${newTodo.category}</td>
                                    <td>${newTodo.status}</td>
                                    <td>${newTodo.dueDate}</td>
                                    <td class="d-flex justify-content-between">
                                        <i onclick = "editTodo(this)" class="fa-solid fa-pen-to-square fa-2x text-primary"></i>
                                        <i onclick="removeTodo(this)" class="fa-solid fa-trash-can fa-2x text-danger"></i>
                                    </td>`;
  todoContainer.append(tr);
}

// Editing todo

function editTodo(ele) {
  let editId = ele.closest("tr").id;

  let todoObj = todoArr.find((ele) => ele.id === editId);
  if (!todoObj) return;

  taskNameControl.value = todoObj.taskName;
  document.querySelector(
    `input[name="priority"][value="${todoObj.priority}"]`,
  ).checked = true;
  categoryControl.value = todoObj.category;
  statusControl.value = todoObj.status;
  dateControl.value = todoObj.dueDate;

  submitBtn.classList.add("d-none");
  updateBtn.classList.remove("d-none");
  updateBtn.setAttribute("data-edit-id", editId);
}

// Update todo

function onUpdateClick(event) {
  let updateId = event.target.dataset.editId;

  let taskName = taskNameControl.value.trim();
  let priority = document.querySelector(`input[name="priority"]:checked`);
  let category = categoryControl.value;
  let status = statusControl.value;
  let dueDate = dateControl.value;

  if (!taskName || !priority || !category || !status || !dueDate) {
    return;
  }

  let updatedObj = {
    id: updateId,
    taskName: taskName,
    priority: priority.value,
    category: category,
    status: status,
    dueDate: dueDate,
  };

  let getIndex = todoArr.findIndex((ele) => ele.id === updateId);
  if (getIndex === -1) return;
  updateBtn.removeAttribute("data-edit-id");

  todoArr[getIndex] = updatedObj;

  let td = [...document.getElementById(updateId).children];

  td[1].innerText = updatedObj.taskName;
  td[2].innerText = updatedObj.priority;
  td[3].innerText = updatedObj.category;
  td[4].innerText = updatedObj.status;
  td[5].innerText = updatedObj.dueDate;

  updateBtn.classList.add("d-none");
  submitBtn.classList.remove("d-none");

  Swal.fire({
    title: "Todo Updated!",
    text: "Your todo has been updated successfully.",
    icon: "success",
    timer: 1500,
  });

  form.reset();
}

// Remove todo

function removeTodo(ele) {
  let removeId = ele.closest("tr").id;

  let getConfirmed = confirm("Are you sure, You want to delete this Todo?");

  if (getConfirmed) {
    let getIndex = todoArr.findIndex((ele) => ele.id === removeId);
    if (getIndex === -1) return;

    todoArr.splice(getIndex, 1);

    ele.closest("tr").remove();

    let srno = [
      ...document.querySelectorAll("#todoContainer tr td:first-child"),
    ];
    srno.forEach((ele, i) => (ele.innerText = i + 1));

    Swal.fire({
      title: "Deleted!",
      text: "Todo has been deleted.",
      icon: "success",
      timer: 1500,
    });
  }
}

function onTodoAdd(event) {
  event.preventDefault();

  let taskName = taskNameControl.value.trim();
  let priority = document.querySelector(`input[name="priority"]:checked`);
  let category = categoryControl.value;
  let status = statusControl.value;
  let dueDate = dateControl.value;

  if (!taskName || !priority || !category || !status || !dueDate) {
    Swal.fire({
      title: "Incomplete Form",
      text: "Please fill all the Fields.",
      icon: "warning",
      timer: 1500,
    });
    return;
  }

  let newTodo = {
    id: crypto.randomUUID(),
    taskName: taskName,
    priority: priority.value,
    category: category,
    status: status,
    dueDate: dueDate,
  };

  todoArr.push(newTodo);

  createTr(newTodo);

  form.reset();
}

form.addEventListener("submit", onTodoAdd);
updateBtn.addEventListener("click", onUpdateClick);
