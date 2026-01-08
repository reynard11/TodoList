let addButton = document.getElementById("addButton");
let displayTask = document.getElementById("displayTask");
let message = document.getElementById("message");
// End getElementById //

// EventListener //
addButton.addEventListener("click", () => {
  let userTask = prompt("💡 Enter Task! ");

  if (userTask === "") {
    alert("Task can't skip for your Success!");
  } else {
    const li = document.createElement("li");
    li.className = "task-item";
    li.innerHTML = `${userTask} | ${new Date().toLocaleDateString()}
    <button class="btnDelete">Delete</button> <button class="btnUpdate">Update</button>`;
    displayTask.append(li);

    let tasks =
      JSON.parse(localStorage.getItem("TodoList")) || [];
    tasks.push(userTask);
    localStorage.setItem("TodoList", JSON.stringify(tasks));

    const btnDelete = li.querySelector(".btnDelete");

    btnDelete.addEventListener("click", () => {
      li.remove();
      let tasks = [];
      document
        .querySelectorAll(".task-item")
        .forEach(item => {
          tasks.push(item.innerText.split(" |")[0]);
        });
      localStorage.setItem(
        "TodoList",
        JSON.stringify(tasks)
      );
    });
  }
});
window.addEventListener("load", () => {
  let tasks =
    JSON.parse(localStorage.getItem("TodoList")) || [];
  tasks.forEach(task => {
    const li = document.createElement("li");
    li.className = "task-item";
    li.innerHTML = `${task} | ${new Date().toLocaleDateString()} <button
    class="btnDelete">Delete</button> <button class="btnUpdate">Update</button>`;
    displayTask.append(li);

    // Add delete listener dito!
    const btnDelete = li.querySelector(".btnDelete");
    btnDelete.addEventListener("click", () => {
      li.remove();
      updateLocalStorage();
    });
  });
});

function updateLocalStorage() {
  let tasks = [];
  document.querySelectorAll(".task-item").forEach(item => {
    let taskText = item.innerText.split(" |")[0];
    tasks.push(taskText);
  });
  localStorage.setItem("TodoList", JSON.stringify(tasks));
}
