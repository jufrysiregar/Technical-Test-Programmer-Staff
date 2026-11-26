const STORAGE_KEY = "simple_todo_items_v1";

let todos = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
let currentFilter = "all";
let editingId = null;

const form = document.getElementById("todo-form");
const input = document.getElementById("todo-input");
const listEl = document.getElementById("todo-list");
const filterBtns = document.querySelectorAll(".filter-btn");
const remainingEl = document.getElementById("remaining-count");
const clearCompletedBtn = document.getElementById("clear-completed");

function saveTodos() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function getFilteredTodos() {
  if (currentFilter === "active") return todos.filter((t) => !t.completed);
  if (currentFilter === "completed") return todos.filter((t) => t.completed);
  return todos;
}

function render() {
  const visibleTodos = getFilteredTodos();
  listEl.innerHTML = "";

  visibleTodos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = "todo-item";

    const left = document.createElement("div");
    left.className = "todo-left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.completed;
    checkbox.addEventListener("change", () => toggleTodo(todo.id));
    left.appendChild(checkbox);

    if (editingId === todo.id) {
      const editInput = document.createElement("input");
      editInput.type = "text";
      editInput.className = "edit-input";
      editInput.value = todo.text;

      editInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") saveEdit(todo.id, editInput.value);
        if (e.key === "Escape") {
          editingId = null;
          render();
        }
      });

      left.appendChild(editInput);
      setTimeout(() => editInput.focus(), 0);
    } else {
      const span = document.createElement("span");
      span.className = `todo-text ${todo.completed ? "completed" : ""}`;
      span.textContent = todo.text;
      left.appendChild(span);
    }

    const actions = document.createElement("div");
    actions.className = "item-actions";

    if (editingId === todo.id) {
      const saveBtn = document.createElement("button");
      saveBtn.type = "button";
      saveBtn.className = "btn-edit";
      saveBtn.textContent = "Simpan";
      saveBtn.addEventListener("click", () => {
        const currentInput = li.querySelector(".edit-input");
        if (currentInput) saveEdit(todo.id, currentInput.value);
      });
      actions.appendChild(saveBtn);
    } else {
      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "btn-edit";
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", () => {
        editingId = todo.id;
        render();
      });
      actions.appendChild(editBtn);
    }

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-delete";
    deleteBtn.textContent = "Hapus";
    deleteBtn.addEventListener("click", () => deleteTodo(todo.id));
    actions.appendChild(deleteBtn);

    li.appendChild(left);
    li.appendChild(actions);
    listEl.appendChild(li);
  });

  const remaining = todos.filter((t) => !t.completed).length;
  remainingEl.textContent = `${remaining} tugas tersisa`;
}

function addTodo(text) {
  const trimmed = text.trim();
  if (!trimmed) return;
  todos.unshift({
    id: Date.now().toString(),
    text: trimmed,
    completed: false,
  });
  saveTodos();
  render();
}

function toggleTodo(id) {
  todos = todos.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t));
  saveTodos();
  render();
}

function saveEdit(id, newText) {
  const trimmed = newText.trim();
  if (!trimmed) return;
  todos = todos.map((t) => (t.id === id ? { ...t, text: trimmed } : t));
  editingId = null;
  saveTodos();
  render();
}

function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  if (editingId === id) editingId = null;
  saveTodos();
  render();
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  addTodo(input.value);
  input.value = "";
  input.focus();
});

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    render();
  });
});

clearCompletedBtn.addEventListener("click", () => {
  todos = todos.filter((t) => !t.completed);
  saveTodos();
  render();
});

render();