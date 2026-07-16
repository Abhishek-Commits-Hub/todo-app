let toDoList = [{ item: 'Buy me milk', dueDate: '2026-05-14' }, { item: 'Go to college', dueDate: '2026-06-12' }];
displayItems();
function addToDo() {
  let inputElement = document.querySelector("#input-todo");
  let inputDate = document.querySelector("#todo-date");
  let toDoItem = inputElement.value;
  let toDoDate = inputDate.value;
  toDoList.push({ item: toDoItem, dueDate: toDoDate });
  inputElement.value = "";
  inputDate.value = "";
  displayItems();
}

function displayItems() {
  let displayElement = document.querySelector(".display-container");
  displayElement.innerText = "";

  let newHTML = "";

  for (let i = 0; i < toDoList.length; i++) {
    // let item = toDoList[i].item;
    // let dueDate = toDoList[i].dueDate;
    let { item, dueDate } = toDoList[i];
    newHTML += `<span id="todo-item">${item}</span>
                <span>${dueDate}</span>
                <button id="delete-btn" onclick="toDoList.splice(${i}, 1); displayItems();">Delete</button>`;
  }
  displayElement.innerHTML = newHTML;
}