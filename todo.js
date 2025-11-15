const taskInput = document.getElementById('task-input');
const addTaskButton = document.getElementById('add-task-button');
const taskList = document.getElementById('task-list');

let liBeingEdited = null; // ⭐ important

addTaskButton.addEventListener('click', addTask);

function addTask() {
    const taskText = taskInput.value;

    if (taskText === '') {
        alert("please enter the text")
        return;
    }

    // ⭐ If editing → update the same LI
    if (liBeingEdited !== null) {
        liBeingEdited.firstChild.textContent = taskText;
        liBeingEdited = null;      // reset edit mode
        taskInput.value = "";      // clear input
        return;
    }

    // ⭐ If not editing → create new LI
    var li = document.createElement('li');

    // first child: text node
    li.append(document.createTextNode(taskText));
    taskList.append(li);
    taskInput.value = "";

    // delete button
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "delete";
    li.append(deleteButton);

    deleteButton.addEventListener('click', function () {
        taskList.removeChild(li);
    });

    // edit button
    const editButton = document.createElement("button");
    editButton.textContent = "edit";
    li.append(editButton);

    editButton.addEventListener('click', editList);
}

function editList(event) {
    const li = event.target.parentElement;
    const currentText = li.firstChild.textContent;

    taskInput.value = currentText;     // fill input
    liBeingEdited = li;               // ⭐ store li being edited
}
