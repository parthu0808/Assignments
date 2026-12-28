
const taskInput = document.getElementById("taskInput");
const Addbtn = document.getElementById("Addbtn");
const taskList = document.getElementById("taskList");
const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");


function updateCounts() {
    totalCount.textContent = taskList.children.length;

    completedCount.textContent =
        taskList.querySelectorAll("input[type='checkbox']:checked").length;
}


Addbtn.addEventListener("click", () => {

    const task = taskInput.value.trim();

    
    if (task === "") {
        alert("Please enter a task");
        taskInput.focus();
        return;
    }

    
    const li = document.createElement("li");
    li.className = "d-flex align-items-center gap-3 border rounded-3 p-3 mb-2";

 
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "form-check-input";

    
    const span = document.createElement("span");
    span.textContent = task;

   
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn btn-danger ms-auto";
    deleteBtn.textContent = "🗑️";

   
    checkbox.addEventListener("change", () => {

        if (checkbox.checked) {
            span.style.textDecoration = "line-through";
            li.style.backgroundColor = "#e2f5df";
        } else {
            span.style.textDecoration = "none";
            li.style.backgroundColor = "white";
        }

        updateCounts();
    });

    
    deleteBtn.addEventListener("click", () => {

        li.remove();
        updateCounts();

    });

   
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

  
    taskList.appendChild(li);

   
    taskInput.value = "";
    taskInput.focus();

   
    updateCounts();

});


updateCounts();