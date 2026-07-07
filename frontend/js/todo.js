// Todo Page Logic
document.addEventListener('DOMContentLoaded', function () {
  loadTodos();
  setupEventListeners();
});

let todos = [];

function setupEventListeners() {
  const addBtn = document.querySelector('.add-todo-btn');
  const filterBtns = document.querySelectorAll('.filter-btn');

  if (addBtn) {
    addBtn.addEventListener('click', openAddTodoModal);
  }

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      filterTodos(filter);
    });
  });
}

async function loadTodos() {
  try {
    todos = await todosAPI.getAll();
    renderTodos(todos);
  } catch (error) {
    showError(error);
  }
}

function renderTodos(todosToRender) {
  const container = document.querySelector('.todos-list');
  if (!container) return;

  if (todosToRender.length === 0) {
    container.innerHTML = '<p class="text-muted text-center">No tasks yet. Add one to get started!</p>';
    return;
  }

  container.innerHTML = todosToRender
    .map(
      (todo) => `
    <div class="todo-item card animate-in ${todo.completed ? 'completed' : ''}">
      <div class="todo-checkbox">
        <input type="checkbox" ${todo.completed ? 'checked' : ''} onchange="toggleTodo('${todo._id}')">
      </div>
      <div class="todo-content">
        <h3 class="todo-title" style="${todo.completed ? 'text-decoration: line-through; opacity: 0.6;' : ''}">${todo.title}</h3>
        <div class="todo-meta flex" style="gap: 15px; margin-top: 8px;">
          <span class="badge priority-${todo.priority?.toLowerCase() || 'medium'}">${todo.priority || 'Medium'}</span>
          ${todo.dueDate ? `<span class="text-small text-muted">📅 ${formatDateDisplay(todo.dueDate)}</span>` : ''}
        </div>
      </div>
      <div class="todo-actions">
        <button class="btn btn-small btn-secondary" onclick="openEditTodoModal('${todo._id}')">✏️</button>
        <button class="btn btn-small btn-danger" onclick="deleteTodo('${todo._id}')">🗑️</button>
      </div>
    </div>
  `
    )
    .join('');

  updateTodoStats();
}

function filterTodos(filter) {
  let filtered = todos;

  if (filter === 'active') {
    filtered = todos.filter((t) => !t.completed);
  } else if (filter === 'completed') {
    filtered = todos.filter((t) => t.completed);
  }

  renderTodos(filtered);
}

function updateTodoStats() {
  const total = todos.length;
  const completed = todos.filter((t) => t.completed).length;
  const active = total - completed;

  const statsContainer = document.querySelector('.todo-stats');
  if (statsContainer) {
    statsContainer.innerHTML = `
      <div class="stat">
        <div class="stat-label">Total</div>
        <div class="stat-value">${total}</div>
      </div>
      <div class="stat">
        <div class="stat-label">Active</div>
        <div class="stat-value">${active}</div>
      </div>
      <div class="stat">
        <div class="stat-label">Completed</div>
        <div class="stat-value" style="color: var(--success);">${completed}</div>
      </div>
    `;
  }
}

function openAddTodoModal() {
  const modal = document.querySelector('#todoModal');
  const form = document.querySelector('#todoForm');
  const title = document.querySelector('.modal-title');

  if (modal) {
    modal.classList.add('show');
    form.reset();
    form.dataset.todoId = '';
    title.textContent = 'Add New Task';
  }
}

function openEditTodoModal(todoId) {
  const modal = document.querySelector('#todoModal');
  const form = document.querySelector('#todoForm');
  const title = document.querySelector('.modal-title');
  const todo = todos.find((t) => t._id === todoId);

  if (modal && todo) {
    modal.classList.add('show');
    form.dataset.todoId = todoId;
    title.textContent = 'Edit Task';
    document.querySelector('#todoTitle').value = todo.title;
    document.querySelector('#todoPriority').value = todo.priority || 'Medium';
    document.querySelector('#todoDueDate').value = todo.dueDate ? formatDate(todo.dueDate) : '';
  }
}

function closeModal() {
  const modal = document.querySelector('#todoModal');
  if (modal) {
    modal.classList.remove('show');
  }
}

async function saveTodo() {
  const todoId = document.querySelector('#todoForm').dataset.todoId;
  const title = document.querySelector('#todoTitle').value.trim();
  const priority = document.querySelector('#todoPriority').value;
  const dueDate = document.querySelector('#todoDueDate').value;

  if (!title) {
    showAlert('Task title is required', 'warning');
    return;
  }

  try {
    const btn = document.querySelector('.modal-submit-btn');
    showLoadingState(btn, true);

    const data = { title, priority };
    if (dueDate) data.dueDate = dueDate;

    if (todoId) {
      await todosAPI.update(todoId, data);
      showSuccessMessage('Task updated successfully');
    } else {
      await todosAPI.create(data);
      showSuccessMessage('Task added successfully');
    }

    closeModal();
    loadTodos();
    showLoadingState(btn, false);
  } catch (error) {
    showError(error);
    showLoadingState(document.querySelector('.modal-submit-btn'), false);
  }
}

async function toggleTodo(todoId) {
  try {
    await todosAPI.toggle(todoId);
    loadTodos();
  } catch (error) {
    showError(error);
  }
}

async function deleteTodo(todoId) {
  if (confirm('Are you sure you want to delete this task?')) {
    try {
      await todosAPI.delete(todoId);
      showSuccessMessage('Task deleted successfully');
      loadTodos();
    } catch (error) {
      showError(error);
    }
  }
}

// Setup modal events
document.addEventListener('DOMContentLoaded', function () {
  const closeBtn = document.querySelector('.modal-close');
  const submitBtn = document.querySelector('.modal-submit-btn');

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (submitBtn) {
    submitBtn.addEventListener('click', saveTodo);
  }
});

// Close modal when clicking outside
window.addEventListener('click', (e) => {
  const modal = document.querySelector('#todoModal');
  if (modal && e.target === modal) {
    closeModal();
  }
});
