// Tab switching functionality
const tabBtns = document.querySelectorAll('.tab-btn');
const formContainers = document.querySelectorAll('.form-container');

tabBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        const targetTab = e.target.dataset.tab;

        // Remove active class from all tabs and forms
        tabBtns.forEach(b => b.classList.remove('active'));
        formContainers.forEach(form => form.classList.remove('active'));

        // Add active class to clicked tab and corresponding form
        e.target.classList.add('active');
        document.querySelector(`[data-form="${targetTab}"]`).classList.add('active');
    });
});

// Register form submission
const registerForm = document.getElementById('registerForm');
const successMessage = document.getElementById('successMessage');

registerForm.addEventListener('submit', (e) => {
    e.preventDefault();

    // Get form values
    const firstName = document.getElementById('firstName').value;
    const lastName = document.getElementById('lastName').value;
    const study = document.getElementById('study').value;
    const gmail = document.getElementById('gmail').value;
    const discord = document.getElementById('discord').value;

    // Validate form
    if (!firstName || !lastName || !study || !gmail || !discord) {
        showMessage(successMessage, 'Please fill in all fields', 'error');
        return;
    }

    // Simulate form submission
    console.log('Registration Data:', {
        firstName,
        lastName,
        study,
        gmail,
        discord
    });

    // Show success message
    showMessage(successMessage, `✓ Welcome ${firstName}! Your account has been created.`);

    // Reset form
    setTimeout(() => {
        registerForm.reset();
        successMessage.classList.remove('show');
    }, 3000);
});

// Login form submission
const loginForm = document.getElementById('loginForm');
const loginSuccessMessage = document.getElementById('loginSuccessMessage');

loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;

    // Validate form
    if (!email || !password) {
        showMessage(loginSuccessMessage, 'Please fill in all fields', 'error');
        return;
    }

    // Simulate form submission
    console.log('Login Data:', { email, password });

    // Show success message
    showMessage(loginSuccessMessage, '✓ Welcome back! You have been signed in.');

    // Reset form
    setTimeout(() => {
        loginForm.reset();
        loginSuccessMessage.classList.remove('show');
    }, 3000);
});

// Helper function to show messages
function showMessage(element, message, type = 'success') {
    element.textContent = message;
    element.classList.add('show');

    if (type === 'error') {
        element.style.color = '#d32f2f';
    } else {
        element.style.color = '#388e3c';
    }
}

// Add subtle input field animations
const inputs = document.querySelectorAll('input');

inputs.forEach(input => {
    input.addEventListener('focus', (e) => {
        e.target.parentElement.style.transform = 'scale(1.02)';
    });

    input.addEventListener('blur', (e) => {
        e.target.parentElement.style.transform = 'scale(1)';
    });
});

// Envelope flap interaction
const envelopeFlap = document.querySelector('.envelope-flap');

envelopeFlap.addEventListener('mouseenter', () => {
    envelopeFlap.style.animation = 'none';
});