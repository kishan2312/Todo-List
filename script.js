
// Function to add a new task
function addTask() {

    // Get input value
    let input = document.getElementById("taskInput");

    let task = input.value.trim();

    // Check empty input
    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    // Create new list item
    let li = document.createElement("li");

    // Create checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text
    let span = document.createElement("span");
    span.textContent = task;

    // Create delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete";

    // Add delete functionality
    deleteBtn.onclick = function() {
        li.remove();
    };

    // Add elements to list item
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    // Add task to list
    document.getElementById("taskList").appendChild(li);

    // Clear input
    input.value = "";
}


// Delete existing HTML tasks
document.querySelectorAll(".delete").forEach(function(button) {

    button.onclick = function() {
        button.parentElement.remove();
    };

});
