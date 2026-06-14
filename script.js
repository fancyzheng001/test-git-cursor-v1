const STORAGE_KEY = "my-todos";

const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");
const emptyState = document.getElementById("emptyState");
const itemsLeft = document.getElementById("itemsLeft");
const clearCompletedBtn = document.getElementById("clearCompleted");
const filters = document.getElementById("filters");
const dateText = document.getElementById("dateText");

let todos = loadTodos();
let currentFilter = "all";

function loadTodos() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
        return [];
    }
}

function saveTodos() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function addTodo(text) {
    const value = text.trim();
    if (!value) return;
    todos.unshift({ id: Date.now(), text: value, completed: false });
    saveTodos();
    render();
}

function toggleTodo(id) {
    const todo = todos.find((t) => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos();
        render();
    }
}

function deleteTodo(id) {
    todos = todos.filter((t) => t.id !== id);
    saveTodos();
    render();
}

function clearCompleted() {
    todos = todos.filter((t) => !t.completed);
    saveTodos();
    render();
}

function getFilteredTodos() {
    if (currentFilter === "active") return todos.filter((t) => !t.completed);
    if (currentFilter === "completed") return todos.filter((t) => t.completed);
    return todos;
}

function render() {
    const filtered = getFilteredTodos();
    list.innerHTML = "";

    filtered.forEach((todo) => {
        const li = document.createElement("li");
        li.className = "todo-item" + (todo.completed ? " completed" : "");

        const checkbox = document.createElement("span");
        checkbox.className = "checkbox" + (todo.completed ? " checked" : "");
        checkbox.addEventListener("click", () => toggleTodo(todo.id));

        const span = document.createElement("span");
        span.className = "todo-text";
        span.textContent = todo.text;
        span.addEventListener("click", () => toggleTodo(todo.id));

        const delBtn = document.createElement("button");
        delBtn.className = "delete-btn";
        delBtn.innerHTML = "&times;";
        delBtn.setAttribute("aria-label", "删除");
        delBtn.addEventListener("click", () => deleteTodo(todo.id));

        li.append(checkbox, span, delBtn);
        list.appendChild(li);
    });

    emptyState.style.display = filtered.length === 0 ? "block" : "none";

    const remaining = todos.filter((t) => !t.completed).length;
    itemsLeft.textContent = `${remaining} 项未完成`;
}

form.addEventListener("submit", (e) => {
    e.preventDefault();
    addTodo(input.value);
    input.value = "";
    input.focus();
});

clearCompletedBtn.addEventListener("click", clearCompleted);

filters.addEventListener("click", (e) => {
    const btn = e.target.closest(".filter-btn");
    if (!btn) return;
    currentFilter = btn.dataset.filter;
    document
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.toggle("active", b === btn));
    render();
});

function showDate() {
    const now = new Date();
    const opts = { year: "numeric", month: "long", day: "numeric", weekday: "long" };
    dateText.textContent = now.toLocaleDateString("zh-CN", opts);
}

showDate();
render();
