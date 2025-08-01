let inputbox = document.getElementById("inputbox");
let dateinput = document.querySelector(".date");
let descinput = document.getElementById("description");
let taskcontainer = document.getElementById("task");
let addbutton = document.querySelector(".button");

function checkdate(selectedDate) {
    let today = new Date();
    today.setHours(0, 0, 0, 0); 

    let inputDate = new Date(selectedDate);

    if (inputDate < today) {
        alert("Please select a future date!");
        return false;
    }
    return true;
}

function addTask() {
    let tasktext = inputbox.value.trim();
    let taskdate = dateinput.value;
    let taskdesc = descinput.value.trim();

    if (!tasktext) {
        alert("Please enter a task!");
        return;
    }
    if (!taskdate) {
        alert("Please select a due date!");
        return;
    }

    if (!checkdate(taskdate)) {
        return;
    }

    createtask(tasktext, taskdate, taskdesc);

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push({ text: tasktext, date: taskdate, desc: taskdesc });
    localStorage.setItem("tasks", JSON.stringify(tasks));

    inputbox.value = "";
    dateinput.value = "";
    descinput.value = "";
}

function createtask(tasktext, taskdate, taskdesc) {
    let taskdiv = document.createElement("div");
    taskdiv.classList.add("task-item");

    let taskcontent = document.createElement("span");
    taskcontent.classList.add("task-content");
    taskcontent.innerText = `${tasktext} (Due: ${taskdate})`;

    let taskdescription = document.createElement("span");
    taskdescription.classList.add("task-desc");
    taskdescription.innerText = `Description: ${taskdesc}`;

    let editButton = document.createElement("button");
    editButton.innerText = "Edit";
    editButton.classList.add("edit-button");
    editButton.onclick = function () {
        let newTaskText = prompt("Edit your task:", tasktext);
        let newTaskDate = prompt("Edit your due date:", taskdate);
        let newTaskDesc = prompt("Edit your description:", taskdesc);

        if (newTaskText && newTaskDate && newTaskDesc) {
            if (!checkdate(newTaskDate)) {
                return;
            }

            taskcontent.innerText = `${newTaskText} (Due: ${newTaskDate})`;
            taskdescription.innerText = `Description: ${newTaskDesc}`;
            updateTaskInStorage(tasktext, newTaskText, newTaskDate, newTaskDesc);
        }
    };

    let deleteButton = document.createElement("button");
    deleteButton.innerText = "Delete";
    deleteButton.classList.add("delete-button");
    deleteButton.onclick = function () {
        taskdiv.remove();
        deletetaskStorage(tasktext);
    };

    let buttoncontainer = document.createElement("div");
    buttoncontainer.classList.add("buttons");
    buttoncontainer.appendChild(editButton);
    buttoncontainer.appendChild(deleteButton);

    taskdiv.appendChild(taskcontent);
    taskdiv.appendChild(taskdescription);
    taskdiv.appendChild(buttoncontainer);
    taskcontainer.appendChild(taskdiv);
}

function loadtasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    taskcontainer.innerHTML = "";

    tasks.forEach(task => {
        createtask(task.text, task.date, task.desc);
    });
}

function updateTaskInStorage(oldText, newText, newDate, newDesc) {
    newText = newText.trim();
    newDesc = newDesc.trim();

    if (!newText) {
        alert("Task is empty");
        return;
    }
    if (!newDate) {
        alert("Please select a valid date.");
        return;
    }

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let taskIndex = tasks.findIndex(task => task.text === oldText);

    if (taskIndex !== -1) {
        tasks[taskIndex] = { text: newText, date: newDate, desc: newDesc };
        localStorage.setItem("tasks", JSON.stringify(tasks));
    }
}

function deletetaskStorage(tasktext) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks = tasks.filter(task => task.text !== tasktext);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

addbutton.addEventListener("click", addTask);
window.addEventListener("load", loadtasks);
