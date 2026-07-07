// Dashboard Page Logic
document.addEventListener('DOMContentLoaded', function () {
  loadDashboard();
  setupEventListeners();
});

async function loadDashboard() {
  try {
    loadClock();
    loadTodaysTasks();
    loadBudgetSummary();
  } catch (error) {
    console.error('Dashboard load error:', error);
  }
}

function loadClock() {
  const clockElement = document.querySelector('.clock');
  const dateElement = document.querySelector('.current-date');

  function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    if (clockElement) {
      clockElement.textContent = `${hours}:${minutes}:${seconds}`;
    }

    if (dateElement) {
      const dateString = now.toLocaleDateString('en-US', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      });
      dateElement.textContent = dateString;
    }
  }

  updateClock();
  setInterval(updateClock, 1000);
}

async function loadTodaysTasks() {
  try {
    const todos = await todosAPI.getAll();
    const activeTodos = todos.filter((t) => !t.completed);
    const completedTodos = todos.filter((t) => t.completed);

    const tasksContainer = document.querySelector('.tasks-summary');
    if (tasksContainer) {
      if (todos.length === 0) {
        tasksContainer.innerHTML = '<p class="text-muted text-center">No tasks yet. Add one to get started!</p>';
        return;
      }

      tasksContainer.innerHTML = `
        <div class="summary-stat">
          <div class="stat-label">Total Tasks</div>
          <div class="stat-value">${todos.length}</div>
        </div>
        <div class="summary-stat">
          <div class="stat-label">Active</div>
          <div class="stat-value">${activeTodos.length}</div>
        </div>
        <div class="summary-stat">
          <div class="stat-label">Completed</div>
          <div class="stat-value">${completedTodos.length}</div>
        </div>
      `;
    }

    // Show top 3 active tasks
    const tasksListContainer = document.querySelector('.latest-tasks');
    if (tasksListContainer) {
      if (activeTodos.length === 0) {
        tasksListContainer.innerHTML = '<p class="text-muted text-center">All tasks completed! Great job!</p>';
      } else {
        tasksListContainer.innerHTML = activeTodos.slice(0, 3).map((task) => `
          <div class="task-item">
            <div class="flex-between">
              <span class="task-title">${task.title}</span>
              <span class="badge badge-${task.priority.toLowerCase()}">${task.priority}</span>
            </div>
            ${task.dueDate ? `<div class="task-date text-small text-muted">Due: ${formatDateDisplay(task.dueDate)}</div>` : ''}
          </div>
        `).join('');
      }
    }
  } catch (error) {
    showError(error);
  }
}

async function loadBudgetSummary() {
  try {
    const budget = await budgetAPI.getBudget();
    const expenses = await budgetAPI.getMonthExpenses();
    const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    const remaining = budget.monthlyLimit - totalSpent;
    const percentageUsed = (totalSpent / budget.monthlyLimit) * 100;

    const budgetContainer = document.querySelector('.budget-summary');
    if (budgetContainer) {
      budgetContainer.innerHTML = `
        <div class="summary-stat">
          <div class="stat-label">Budget Limit</div>
          <div class="stat-value">$${budget.monthlyLimit.toFixed(2)}</div>
        </div>
        <div class="summary-stat">
          <div class="stat-label">Spent</div>
          <div class="stat-value" style="color: var(--warning);">$${totalSpent.toFixed(2)}</div>
        </div>
        <div class="summary-stat">
          <div class="stat-label">Remaining</div>
          <div class="stat-value" style="color: ${remaining >= 0 ? 'var(--success)' : 'var(--danger)'};">$${remaining.toFixed(2)}</div>
        </div>
      `;
    }

    const progressContainer = document.querySelector('.budget-progress');
    if (progressContainer) {
      progressContainer.innerHTML = `
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${Math.min(percentageUsed, 100)}%; background: ${percentageUsed > 100 ? 'var(--danger)' : percentageUsed > 80 ? 'var(--warning)' : 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))'}"></div>
        </div>
        <div class="progress-label text-small text-muted">${percentageUsed.toFixed(1)}% used</div>
      `;
    }
  } catch (error) {
    showError(error);
  }
}

function setupEventListeners() {
  const quickAddBtn = document.querySelector('.quick-add-task-btn');
  if (quickAddBtn) {
    quickAddBtn.addEventListener('click', () => {
      window.location.href = './todo.html';
    });
  }
}

// Get motivational quotes
const quotes = [
  "The only way to do great work is to love what you do. - Steve Jobs",
  "Success is not final, failure is not fatal. - Winston Churchill",
  "Believe you can and you're halfway there. - Theodore Roosevelt",
  "The future belongs to those who believe in the beauty of their dreams. - Eleanor Roosevelt",
  "It is during our darkest moments that we must focus to see the light. - Aristotle",
  "The only impossible journey is the one you never begin. - Tony Robbins",
  "In the middle of difficulty lies opportunity. - Albert Einstein",
];

function loadQuote() {
  const quoteElement = document.querySelector('.quote-text');
  if (quoteElement) {
    const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];
    quoteElement.textContent = `"${randomQuote}"`;
  }
}

// Load quote when page loads
window.addEventListener('load', loadQuote);
