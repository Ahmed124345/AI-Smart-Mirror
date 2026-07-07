// Friends Page Logic
document.addEventListener('DOMContentLoaded', function () {
  loadFriends();
  setupEventListeners();
});

async function loadFriends() {
  try {
    const friends = await friendsAPI.getAll();
    renderFriendsGrid(friends);
  } catch (error) {
    showError(error);
  }
}

function renderFriendsGrid(friends) {
  const container = document.querySelector('.friends-grid');
  if (!container) return;

  if (friends.length === 0) {
    container.innerHTML = '<p class="text-muted text-center" style="grid-column: 1/-1;">No friends added yet. Click "Add Friend" to get started!</p>';
    return;
  }

  container.innerHTML = friends
    .map(
      (friend) => `
    <div class="friend-card card animate-in">
      <div class="friend-header flex-between">
        <div class="friend-avatar">${friend.name.charAt(0).toUpperCase()}</div>
        <div class="friend-actions">
          <button class="btn btn-small btn-secondary" onclick="editFriend('${friend._id}')">✏️ Edit</button>
          <button class="btn btn-small btn-danger" onclick="deleteFriend('${friend._id}')">🗑️ Delete</button>
        </div>
      </div>
      <div class="friend-info">
        <h3 class="friend-name">${friend.name}</h3>
        <p class="friend-email text-small text-muted">📧 ${friend.email}</p>
        ${friend.phone ? `<p class="friend-phone text-small text-muted">📱 ${friend.phone}</p>` : ''}
      </div>
      <button class="btn btn-primary btn-small" style="width: 100%; margin-top: 12px;" onclick="sendEmailTo('${friend.email}', '${friend.name}')">
        Send Email
      </button>
    </div>
  `
    )
    .join('');
}

function setupEventListeners() {
  const addBtn = document.querySelector('.add-friend-btn');
  const closeBtn = document.querySelector('.modal-close');
  const submitBtn = document.querySelector('.modal-submit-btn');
  const searchInput = document.querySelector('#searchFriends');

  if (addBtn) {
    addBtn.addEventListener('click', openAddFriendModal);
  }

  if (closeBtn) {
    closeBtn.addEventListener('click', closeModal);
  }

  if (submitBtn) {
    submitBtn.addEventListener('click', saveFriend);
  }

  if (searchInput) {
    searchInput.addEventListener('input', searchFriends);
  }
}

function openAddFriendModal() {
  const modal = document.querySelector('#friendModal');
  const form = document.querySelector('#friendForm');
  const title = document.querySelector('.modal-title');

  if (modal) {
    modal.classList.add('show');
    form.reset();
    form.dataset.friendId = '';
    title.textContent = 'Add New Friend';
  }
}

function openEditModal(friendId) {
  const modal = document.querySelector('#friendModal');
  const form = document.querySelector('#friendForm');
  const title = document.querySelector('.modal-title');

  if (modal) {
    modal.classList.add('show');
    form.dataset.friendId = friendId;
    title.textContent = 'Edit Friend';
    loadFriendData(friendId);
  }
}

async function loadFriendData(friendId) {
  try {
    const friend = await friendsAPI.getById(friendId);
    document.querySelector('#friendName').value = friend.name;
    document.querySelector('#friendEmail').value = friend.email;
    document.querySelector('#friendPhone').value = friend.phone || '';
  } catch (error) {
    showError(error);
  }
}

function closeModal() {
  const modal = document.querySelector('#friendModal');
  if (modal) {
    modal.classList.remove('show');
  }
}

async function saveFriend() {
  const friendId = document.querySelector('#friendForm').dataset.friendId;
  const name = document.querySelector('#friendName').value.trim();
  const email = document.querySelector('#friendEmail').value.trim();
  const phone = document.querySelector('#friendPhone').value.trim();

  if (!name || !email) {
    showAlert('Name and email are required', 'warning');
    return;
  }

  try {
    const btn = document.querySelector('.modal-submit-btn');
    showLoadingState(btn, true);

    const data = { name, email };
    if (phone) data.phone = phone;

    if (friendId) {
      await friendsAPI.update(friendId, data);
      showSuccessMessage('Friend updated successfully');
    } else {
      await friendsAPI.create(data);
      showSuccessMessage('Friend added successfully');
    }

    closeModal();
    loadFriends();
    showLoadingState(btn, false);
  } catch (error) {
    showError(error);
    showLoadingState(document.querySelector('.modal-submit-btn'), false);
  }
}

async function editFriend(friendId) {
  openEditModal(friendId);
}

async function deleteFriend(friendId) {
  if (confirm('Are you sure you want to delete this friend?')) {
    try {
      await friendsAPI.delete(friendId);
      showSuccessMessage('Friend deleted successfully');
      loadFriends();
    } catch (error) {
      showError(error);
    }
  }
}

async function searchFriends(e) {
  const query = e.target.value.toLowerCase();
  try {
    const friends = await friendsAPI.getAll();
    const filtered = friends.filter(
      (f) =>
        f.name.toLowerCase().includes(query) ||
        f.email.toLowerCase().includes(query)
    );
    renderFriendsGrid(filtered);
  } catch (error) {
    showError(error);
  }
}

function sendEmailTo(email, name) {
  const draftContent = document.querySelector('.email-draft-content') || document.querySelector('#emailBody');
  if (draftContent) {
    draftContent.value = `Dear ${name},\n\n[Your message here]\n\nBest regards`;
  }

  // Navigate to chat page
  window.location.href = './chat.html';
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
  const modal = document.querySelector('#friendModal');
  if (modal && e.target === modal) {
    closeModal();
  }
});
