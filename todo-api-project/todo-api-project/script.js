const API_URL = 'https://jsonplaceholder.typicode.com/todos';
const form = document.querySelector('#todo-form');
const input = document.querySelector('#todo-input');
const list = document.querySelector('#todo-list');
const count = document.querySelector('#count');
const message = document.querySelector('#message');
const reload = document.querySelector('#reload');
let todos = [];

function setMessage(text, isError = false) {
  message.textContent = text;
  message.style.color = isError ? '#c24154' : '#737991';
}

function renderTodos() {
  list.replaceChildren();
  const active = todos.filter(todo => !todo.completed).length;
  count.textContent = `${active} remaining · ${todos.length} total`;
  if (!todos.length) {
    const empty = document.createElement('li');
    empty.className = 'empty';
    empty.textContent = 'No tasks yet. Add one above to get started!';
    list.append(empty);
    return;
  }
  todos.forEach(todo => {
    const item = document.createElement('li');
    item.className = `todo-item${todo.completed ? ' done' : ''}`;
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = Boolean(todo.completed);
    checkbox.setAttribute('aria-label', `Mark ${todo.title} ${todo.completed ? 'incomplete' : 'complete'}`);
    checkbox.addEventListener('change', () => {
      todo.completed = checkbox.checked;
      renderTodos();
    });
    const title = document.createElement('span');
    title.className = 'task';
    title.textContent = todo.title;
    const tag = document.createElement('span');
    tag.className = 'tag';
    tag.textContent = todo.id > 200 ? 'Added' : `#${todo.id}`;
    item.append(checkbox, title, tag);
    list.append(item);
  });
}

async function fetchTodos() {
  reload.disabled = true;
  setMessage('Fetching todos from API…');
  try {
    const response = await fetch(`${API_URL}?_limit=10`);
    if (!response.ok) throw new Error(`Request failed (${response.status})`);
    todos = await response.json();
    renderTodos();
    setMessage('Tasks loaded successfully.');
  } catch (error) {
    setMessage(`Could not load tasks: ${error.message}. Check your internet connection and refresh.`, true);
    list.innerHTML = '<li class="empty">API data could not be loaded.</li>';
    count.textContent = 'Unavailable';
  } finally {
    reload.disabled = false;
  }
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  const submit = form.querySelector('button');
  submit.disabled = true;
  setMessage('Sending new task to API…');
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=UTF-8' },
      body: JSON.stringify({ title, completed: false, userId: 1 })
    });
    if (!response.ok) throw new Error(`POST failed (${response.status})`);
    const created = await response.json();
    // JSONPlaceholder returns a simulated ID; append locally for the current session.
    todos.unshift({ ...created, id: created.id || Date.now(), title, completed: false });
    renderTodos();
    input.value = '';
    setMessage('Task added (demo API response received).');
  } catch (error) {
    setMessage(`Could not add task: ${error.message}`, true);
  } finally {
    submit.disabled = false;
    input.focus();
  }
});

reload.addEventListener('click', fetchTodos);
fetchTodos();
