const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');

// Animation logic
signUpButton.addEventListener('click', () => {
    container.classList.add("right-panel-active");
});
signInButton.addEventListener('click', () => {
    container.classList.remove("right-panel-active");
});

// Signup handler
const signupForm = document.getElementById('signupForm');
signupForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    const userData = {
        username: document.getElementById('signupUsername').value,
        phoneNumber: document.getElementById('signupPhone').value,
        email: document.getElementById('signupEmail').value,
        password: document.getElementById('signupPassword').value,
        location: document.getElementById('signupLocation').value,
    };

    try {
        const response = await fetch('/signup', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json'},
            body: JSON.stringify(userData),
        });
        const result = await response.json();

        if (response.ok) {
            alert('Account created for ' + result.user.username);

            // ✅ Redirect after signup success
            window.location.href = '/web.html';
        } else {
            alert('Signup Failed: ' + (result.message || 'Server error.'));
        }
    } catch (error) {
        alert('Network Error! Cannot connect to the server.');
    }
});

// Login handler
const loginForm = document.getElementById('loginForm');
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const loginData = {
        username: document.getElementById('loginUsername').value,
        password: document.getElementById('loginPassword').value,
    };
    try {
        const response = await fetch('/login', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json'},
            body: JSON.stringify(loginData),
        });
        const result = await response.json();
        if (response.ok) {
            alert('Login successful! Welcome ' + result.user.username);
            // Optionally redirect to home.html or similar
            // window.location.href = '/home.html';
            loginForm.reset();
        } else {
            alert('Login Failed: ' + (result.message || 'Invalid credentials or server error.'));
        }
    } catch (error) {
        // Corrected alert to suggest the correct port or server status
        alert('Network Error! Cannot connect to the server.');
    }
});

