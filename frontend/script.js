const API_BASE_URL = 'http://localhost:3000';

// DOM Elements
const birthdayForm = document.getElementById('birthdayForm');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const dateOfBirthInput = document.getElementById('dateOfBirth');
const messageDiv = document.getElementById('message');
const usersListDiv = document.getElementById('usersList');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadUsers();
    birthdayForm.addEventListener('submit', handleFormSubmit);
});

// Handle Form Submission
async function handleFormSubmit(e) {
    e.preventDefault();

    const username = usernameInput.value.trim();
    const email = emailInput.value.trim();
    const dateOfBirth = dateOfBirthInput.value;

    if (!username || !email || !dateOfBirth) {
        showMessage('Please fill in all fields', 'error');
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/add`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                username,
                email,
                dateOfBirth,
            }),
        });

        const data = await response.json();

        if (data.success) {
            showMessage('Birthday added successfully! 🎉', 'success');
            birthdayForm.reset();
            loadUsers();
        } else {
            showMessage(data.message || 'Failed to add birthday', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showMessage('Error adding birthday. Please try again.', 'error');
    }
}

// Load Users
async function loadUsers() {
    try {
        const response = await fetch(`${API_BASE_URL}/users`);
        const users = await response.json();

        if (Array.isArray(users) && users.length > 0) {
            displayUsers(users);
        } else {
            usersListDiv.innerHTML = '<p class="empty">No birthdays added yet. Add one to get started!</p>';
        }
    } catch (error) {
        console.error('Error loading users:', error);
        usersListDiv.innerHTML = '<p class="empty">Error loading birthdays</p>';
    }
}

// Display Users
function displayUsers(users) {
    usersListDiv.innerHTML = '';

    users.forEach(user => {
        const userCard = document.createElement('div');
        userCard.className = 'user-card';

        const dob = new Date(user.dateOfBirth);
        const formattedDate = dob.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
        });

        userCard.innerHTML = `
            <div class="user-info">
                <div class="user-name">${user.username}</div>
                <div class="user-email">📧 ${user.email}</div>
                <div class="user-dob">📅 ${formattedDate}</div>
            </div>
            <button class="btn btn-danger" onclick="deleteUser('${user._id}')">Delete</button>
        `;

        usersListDiv.appendChild(userCard);
    });
}

// Delete User
async function deleteUser(userId) {
    if (!confirm('Are you sure you want to delete this birthday?')) {
        return;
    }

    try {
        const response = await fetch(`${API_BASE_URL}/users/${userId}`, {
            method: 'DELETE',
        });

        const data = await response.json();

        if (response.ok) {
            showMessage('Birthday deleted successfully', 'success');
            loadUsers();
        } else {
            showMessage('Failed to delete birthday', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showMessage('Error deleting birthday', 'error');
    }
}

// Show Message
function showMessage(text, type) {
    messageDiv.textContent = text;
    messageDiv.className = `message show ${type}`;

    // Auto-hide message after 4 seconds
    setTimeout(() => {
        messageDiv.classList.remove('show');
    }, 4000);
}
