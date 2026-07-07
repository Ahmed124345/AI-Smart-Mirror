// Budget Page Logic
document.addEventListener('DOMContentLoaded', function () {
  loadBudgetData();
  setupEventListeners();
});

let chartInstance = null;

function setupEventListeners() {
  const addExpenseBtn = document.querySelector('.add-expense-btn');
  const saveBudgetBtn = document.querySelector('.save-budget-btn');
  const closeBtn = document.querySelector('.modal-close');
  const submitBtn = document.querySelector('.modal-submit-btn');

  if (addExpenseBtn) {
    addExpenseBtn.addEventListener('click', openAddExpenseModal);
  }

  if (saveBudgetBtn) {
    saveBudgetBtn.addEventListener('click', saveBudgetLimit);
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (submitBtn) {
    submitBtn.addEventListener('click', saveExpense);
  }
}

async function loadBudgetData() {
  try {
    const budget = await budgetAPI.getBudget();
    const expenses = await budgetAPI.getMonthExpenses();
    const summary = await budgetAPI.getSpendingSummary();

    renderBudgetInfo(budget, expenses);
    renderChart(summary.expenses);
    renderExpensesList(expenses);
  } catch (error) {
    showError(error);
  }
}

function renderBudgetInfo(budget, expenses) {
  const totalSpent = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const remaining = budget.monthlyLimit - totalSpent;
  const percentageUsed = (totalSpent / budget.monthlyLimit) * 100;

  // Update budget display
  document.querySelector('#budgetLimitDisplay').textContent = `$${budget.monthlyLimit.toFixed(2)}`;
  document.querySelector('#currentBudgetInput').value = budget.monthlyLimit;

  // Update spending info
  const infoContainer = document.querySelector('.budget-info');
  if (infoContainer) {
    infoContainer.innerHTML = `
      <div class="info-card">
        <div class="info-label">Monthly Budget</div>
        <div class="info-value">$${budget.monthlyLimit.toFixed(2)}</div>
      </div>
      <div class="info-card">
        <div class="info-label">Total Spent</div>
        <div class="info-value" style="color: var(--warning);">$${totalSpent.toFixed(2)}</div>
      </div>
      <div class="info-card">
        <div class="info-label">Remaining</div>
        <div class="info-value" style="color: ${remaining >= 0 ? 'var(--success)' : 'var(--danger)'};">$${remaining.toFixed(2)}</div>
      </div>
      <div class="info-card">
        <div class="info-label">Used</div>
        <div class="info-value">${percentageUsed.toFixed(1)}%</div>
      </div>
    `;
  }

  // Update progress bar
  const progressContainer = document.querySelector('.budget-progress');
  if (progressContainer) {
    const progressColor = percentageUsed > 100 ? 'var(--danger)' : percentageUsed > 80 ? 'var(--warning)' : 'linear-gradient(90deg, var(--accent-primary), var(--accent-secondary))';

    progressContainer.innerHTML = `
      <div class="progress-bar">
        <div class="progress-fill" style="width: ${Math.min(percentageUsed, 100)}%; background: ${progressColor};"></div>
      </div>
      <div class="progress-text flex-between">
        <span>${percentageUsed > 100 ? 'Over Budget' : 'On Track'}</span>
        <span>${percentageUsed.toFixed(1)}% Used</span>
      </div>
    `;
  }
}

function renderChart(categoryData) {
  const chartContainer = document.querySelector('#spendingChart');
  if (!chartContainer || categoryData.length === 0) return;

  // Check if Chart.js is loaded
  if (typeof Chart === 'undefined') {
    console.warn('Chart.js not loaded. Rendering table instead.');
    renderCategoryTable(categoryData);
    return;
  }

  const labels = categoryData.map((item) => item._id);
  const data = categoryData.map((item) => item.total);
  const bgColors = [
    'rgba(102, 126, 234, 0.8)',
    'rgba(118, 75, 162, 0.8)',
    'rgba(76, 175, 80, 0.8)',
    'rgba(255, 152, 0, 0.8)',
    'rgba(244, 67, 54, 0.8)',
    'rgba(33, 150, 243, 0.8)',
  ];

  if (chartInstance) chartInstance.destroy();

  const ctx = chartContainer.getContext('2d');
  chartInstance = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [
        {
          data,
          backgroundColor: bgColors.slice(0, labels.length),
          borderColor: 'rgba(30, 30, 46, 0.95)',
          borderWidth: 2,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: '#ffffff',
            padding: 15,
            font: {
              size: 14,
            },
          },
        },
      },
    },
  });
}

function renderCategoryTable(categoryData) {
  const tableContainer = document.querySelector('#spendingChart').parentElement;
  const table = document.createElement('table');
  table.innerHTML = `
    <thead>
      <tr>
        <th>Category</th>
        <th>Amount</th>
        <th>Percentage</th>
      </tr>
    </thead>
    <tbody>
      ${categoryData
        .map((item) => {
          const total = categoryData.reduce((sum, d) => sum + d.total, 0);
          const percentage = ((item.total / total) * 100).toFixed(1);
          return `
            <tr>
              <td>${item._id}</td>
              <td>$${item.total.toFixed(2)}</td>
              <td>${percentage}%</td>
            </tr>
          `;
        })
        .join('')}
    </tbody>
  `;
  tableContainer.innerHTML = '';
  tableContainer.appendChild(table);
}

function renderExpensesList(expenses) {
  const container = document.querySelector('.expenses-list');
  if (!container) return;

  if (expenses.length === 0) {
    container.innerHTML = '<p class="text-muted text-center">No expenses recorded yet.</p>';
    return;
  }

  container.innerHTML = expenses
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .map(
      (expense) => `
    <div class="expense-item card animate-in">
      <div class="expense-header flex-between">
        <div class="expense-info">
          <h4 class="expense-description">${expense.description || 'Expense'}</h4>
          <p class="expense-meta text-small text-muted">
            <span class="badge badge-primary">${expense.category}</span>
            <span class="expense-date">📅 ${formatDateDisplay(expense.date)}</span>
          </p>
        </div>
        <div class="expense-actions">
          <span class="expense-amount">$${expense.amount.toFixed(2)}</span>
          <button class="btn btn-small btn-danger" onclick="deleteExpense('${expense._id}')">🗑️</button>
        </div>
      </div>
    </div>
  `
    )
    .join('');
}

function openAddExpenseModal() {
  const modal = document.querySelector('#expenseModal');
  const form = document.querySelector('#expenseForm');
  const title = document.querySelector('.modal-title');

  if (modal) {
    modal.classList.add('show');
    form.reset();
    form.dataset.expenseId = '';
    title.textContent = 'Add New Expense';
  }
}

function closeModal() {
  const modal = document.querySelector('#expenseModal');
  if (modal) {
    modal.classList.remove('show');
  }
}

async function saveBudgetLimit() {
  const budgetInput = document.querySelector('#currentBudgetInput');
  const amount = parseFloat(budgetInput.value);

  if (!amount || amount <= 0) {
    showAlert('Please enter a valid budget amount', 'warning');
    return;
  }

  try {
    const btn = document.querySelector('.save-budget-btn');
    showLoadingState(btn, true);

    await budgetAPI.updateBudget({ monthlyLimit: amount });
    showSuccessMessage('Budget updated successfully');
    loadBudgetData();
    showLoadingState(btn, false);
  } catch (error) {
    showError(error);
    showLoadingState(document.querySelector('.save-budget-btn'), false);
  }
}

async function saveExpense() {
  const amount = document.querySelector('#expenseAmount').value;
  const category = document.querySelector('#expenseCategory').value;
  const description = document.querySelector('#expenseDescription').value.trim();
  const date = document.querySelector('#expenseDate').value;

  if (!amount || !category) {
    showAlert('Amount and category are required', 'warning');
    return;
  }

  try {
    const btn = document.querySelector('.modal-submit-btn');
    showLoadingState(btn, true);

    const data = {
      amount: parseFloat(amount),
      category,
      description,
    };
    if (date) data.date = date;

    await budgetAPI.createExpense(data);
    showSuccessMessage('Expense added successfully');
    closeModal();
    loadBudgetData();
    showLoadingState(btn, false);
  } catch (error) {
    showError(error);
    showLoadingState(document.querySelector('.modal-submit-btn'), false);
  }
}

async function deleteExpense(expenseId) {
  if (confirm('Are you sure you want to delete this expense?')) {
    try {
      await budgetAPI.deleteExpense(expenseId);
      showSuccessMessage('Expense deleted successfully');
      loadBudgetData();
    } catch (error) {
      showError(error);
    }
  }
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
  const modal = document.querySelector('#expenseModal');
  if (modal && e.target === modal) {
    closeModal();
  }
});
