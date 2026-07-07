// API Configuration
const API_BASE = 'http://localhost:3000/api';

// Centralized API call function
async function apiCall(endpoint, method = 'GET', data = null) {
  try {
    const options = {
      method: method,
      headers: {
        'Content-Type': 'application/json',
      },
    };

    if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
      options.body = JSON.stringify(data);
    }

    const response = await fetch(`${API_BASE}${endpoint}`, options);

    if (!response.ok) {
      const error = await response.json();
      const err = new Error(error.error || `API Error: ${response.status}`);
      err.status = response.status;
      err.response = error;
      throw err;
    }

    return await response.json();
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
}

// ==================== FRIENDS API ====================
const friendsAPI = {
  getAll: () => apiCall('/friends'),
  getById: (id) => apiCall(`/friends/${id}`),
  create: (data) => apiCall('/friends', 'POST', data),
  update: (id, data) => apiCall(`/friends/${id}`, 'PUT', data),
  delete: (id) => apiCall(`/friends/${id}`, 'DELETE'),
};

// ==================== TODOS API ====================
const todosAPI = {
  getAll: () => apiCall('/todos'),
  getById: (id) => apiCall(`/todos/${id}`),
  create: (data) => apiCall('/todos', 'POST', data),
  update: (id, data) => apiCall(`/todos/${id}`, 'PUT', data),
  toggle: (id) => apiCall(`/todos/${id}/toggle`, 'PATCH'),
  delete: (id) => apiCall(`/todos/${id}`, 'DELETE'),
};

// ==================== BUDGET API ====================
const budgetAPI = {
  getBudget: () => apiCall('/budget/current'),
  updateBudget: (data) => apiCall('/budget/current', 'PUT', data),
  getAllExpenses: () => apiCall('/budget/expenses/all'),
  getMonthExpenses: () => apiCall('/budget/expenses/month'),
  createExpense: (data) => apiCall('/budget/expenses', 'POST', data),
  deleteExpense: (id) => apiCall(`/budget/expenses/${id}`, 'DELETE'),
  getSpendingSummary: () => apiCall('/budget/summary/spending'),
};

// ==================== CHAT API ====================
const chatAPI = {
  sendMessage: (message) => apiCall('/chat', 'POST', { message }),
};

// ==================== EMAIL API ====================
const emailAPI = {
  send: (data) => apiCall('/email/send', 'POST', data),
};

// ==================== UI HELPERS ====================
function showAlert(message, type = 'info') {
  const alert = document.createElement('div');
  alert.className = `alert alert-${type}`;
  alert.innerHTML = `
    <span>${type === 'success' ? '✓' : type === 'error' ? '✕' : 'ℹ'}</span>
    <span>${message}</span>
  `;
  
  const container = document.querySelector('.main-content') || document.body;
  container.insertBefore(alert, container.firstChild);
  
  setTimeout(() => {
    alert.remove();
  }, 4000);
}

function showError(error) {
  const message = error.message || 'An error occurred';
  showAlert(message, 'error');
}

function showSuccessMessage(message = 'Operation successful') {
  showAlert(message, 'success');
}

function showLoadingState(element, isLoading = true) {
  if (isLoading) {
    element.innerHTML = '<span class="loading"></span> Loading...';
    element.disabled = true;
  } else {
    element.disabled = false;
  }
}

// Format date
function formatDate(date) {
  const d = new Date(date);
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const year = d.getFullYear();
  return `${year}-${month}-${day}`;
}

// Format date display
function formatDateDisplay(date) {
  const d = new Date(date);
  return d.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
}

// Format time display
function formatTimeDisplay(date) {
  const d = new Date(date);
  return d.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
}
