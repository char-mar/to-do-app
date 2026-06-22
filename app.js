const form = document.querySelector("form");
const input = document.querySelector("input");
const itemsContainer = document.querySelector(".items-container");

// get saved tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// display existing tasks
displayTasks();

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const value = input.value.trim();

  if (value === "") {
    return;
  }

  const task = {
    id: Date.now(),
    text: value,
  };

  tasks.push(task);

  saveTasks();

  displayTasks();

  input.value = "";
});

// show tasks
function displayTasks() {
  itemsContainer.innerHTML = "";

  tasks.forEach((task) => {
    const item = document.createElement("div");
    item.classList.add("items");

    const p = document.createElement("p");
    p.textContent = task.text;

    // update button
    const updateBtn = document.createElement("button");
    updateBtn.classList.add("edit-btn");
    updateBtn.textContent = "Edit";

    updateBtn.addEventListener("click", () => {
      deleteBtn.classList.add("delete-btn");
      const newText = prompt("Update task:", task.text);

      if (newText !== null && newText.trim() !== "") {
        task.text = newText;

        saveTasks();

        displayTasks();
      }
    });

    const btn = document.createElement("div");
    btn.classList.add("btn");

    // delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.classList.add("delete-btn");

    deleteBtn.textContent = "x";

    deleteBtn.addEventListener("click", () => {
      tasks = tasks.filter((item) => {
        return item.id !== task.id;
      });

      saveTasks();

      displayTasks();
    });

    btn.appendChild(updateBtn);
    btn.appendChild(deleteBtn);

    item.appendChild(p);
    item.appendChild(btn);

    itemsContainer.appendChild(item);
  });
}

// save data
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}
