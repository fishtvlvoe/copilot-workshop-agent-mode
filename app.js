// ===== 我的待辦清單 =====
// 純前端實作，資料存在瀏覽器的 localStorage。

const STORAGE_KEY = 'workshop-todos';
const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const emptyState = document.getElementById('empty-state');
const remainingCount = document.getElementById('remaining-count');

let todos = loadTodos();

// 從 localStorage 載入清單；儲存資料格式異常時讓錯誤明確顯示。
function loadTodos() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved === null) return [];

  const parsed = JSON.parse(saved);
  if (!Array.isArray(parsed)) {
    throw new TypeError('localStorage 中的待辦清單格式不正確。');
  }

  return parsed;
}

// 先成功寫入儲存空間，再更新畫面狀態。
function updateTodos(nextTodos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(nextTodos));
  todos = nextTodos;
  render();
}

function render() {
  list.replaceChildren();

  todos.forEach((todo) => {
    const item = document.createElement('li');
    item.className = todo.completed ? 'todo-item completed' : 'todo-item';
    item.dataset.id = todo.id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    checkbox.setAttribute('aria-label', `標記「${todo.text}」為完成`);

    const text = document.createElement('span');
    text.className = 'todo-text';
    text.textContent = todo.text;

    const deleteButton = document.createElement('button');
    deleteButton.type = 'button';
    deleteButton.className = 'btn-delete';
    deleteButton.textContent = '刪除';
    deleteButton.setAttribute('aria-label', `刪除「${todo.text}」`);

    item.append(checkbox, text, deleteButton);
    list.append(item);
  });

  emptyState.hidden = todos.length > 0;
  const remaining = todos.filter((todo) => !todo.completed).length;
  remainingCount.textContent = `未完成:${remaining} 項`;
}

function createId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

form.addEventListener('submit', (event) => {
  event.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  updateTodos([...todos, { id: createId(), text, completed: false }]);
  input.value = '';
  input.focus();
});

list.addEventListener('click', (event) => {
  if (!(event.target instanceof Element)) return;

  const item = event.target.closest('.todo-item');
  if (!item) return;

  const { id } = item.dataset;
  if (!id) return;

  if (event.target.matches('input[type="checkbox"]')) {
    updateTodos(
      todos.map((todo) => todo.id === id ? { ...todo, completed: !todo.completed } : todo)
    );
  } else if (event.target.matches('.btn-delete')) {
    updateTodos(todos.filter((todo) => todo.id !== id));
  }
});

render();
