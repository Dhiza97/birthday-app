// Set API base URL based on environment
const API_BASE_URL = window.location.origin;

// DOM Elements
const birthdayForm = document.getElementById('birthdayForm');
const usernameInput = document.getElementById('username');
const emailInput = document.getElementById('email');
const dateOfBirthInput = document.getElementById('dateOfBirth');
const messageDiv = document.getElementById('message');

// Initialize
document.addEventListener('DOMContentLoaded', () => {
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
        const response = await fetch(`${API_BASE_URL}/api/add`, {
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
        } else {
            showMessage(data.message || 'Failed to add birthday', 'error');
        }
    } catch (error) {
        console.error('Error:', error);
        showMessage('Error adding birthday. Please try again.', 'error');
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
