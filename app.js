"use strict";

// State
let todos = loadTodos();

// Elements
const inputEl = document.getElementById("todoInput");
const addBtnEl = document.getElementById("addBtn");
const listEl = document.getElementById("todoList");

// Init
render();

// Events
addBtnEl.addEventListener("click", onAdd);
inputEl.addEventListener("keydown", (e) => {
  if (e.key === "Enter") onAdd();
});

// Event delegation for list actions
listEl.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;

  const li = btn.closest("li");
  if (!li) return;

  const id = li.dataset.id;

  if (btn.dataset.action === "toggle") toggleTodo(id);
  if (btn.dataset.action === "delete") deleteTodo(id);
});

// Handlers
function onAdd() {
  const text = inputEl.value.trim();
  if (!text) return;

  addTodo(text);
  inputEl.value = "";
  inputEl.focus();
}

// Actions (state changes)
function addTodo(text) {
  todos.push({ id: String(Date.now()), text, done: false });
  commit();
}

function toggleTodo(id) {
  todos = todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
  commit();
}

function deleteTodo(id) {
  todos = todos.filter((t) => t.id !== id);
  commit();
}

// Commit pipeline
function commit() {
  saveTodos(todos);
  render();
}

// Render (DOM from state)
function render() {
  listEl.innerHTML = "";

  if (todos.length === 0) {
    listEl.innerHTML = `<li class="empty">No todos yet.</li>`;
    return;
  }

  const frag = document.createDocumentFragment();

  for (const todo of todos) {
    const li = document.createElement("li");
    li.dataset.id = todo.id;
    li.className = todo.done ? "done" : "";

    li.innerHTML = `
      <span class="text"></span>
      <div class="actions">
        <button data-action="toggle" type="button">
          ${todo.done ? "Undo" : "Done"}
        </button>
        <button data-action="delete" type="button">Delete</button>
      </div>
    `;

    li.querySelector(".text").textContent = todo.text;
    frag.appendChild(li);
  }

  listEl.appendChild(frag);
}

// Storage
function loadTodos() {
  try {
    const raw = localStorage.getItem("todos_v1");
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveTodos(nextTodos) {
  localStorage.setItem("todos_v1", JSON.stringify(nextTodos));
}
