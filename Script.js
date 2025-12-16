// This will work on signup/register page
const signupForm = document.getElementById('signupForm') || document.getElementById('registerForm') || document.querySelector('form');

if (signupForm && (window.location.pathname.includes('signup') || window.location.pathname.includes('register'))) {
    signupForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('name')?.value || document.getElementById('fullName')?.value || '';
        const email = document.getElementById('email')?.value;
        const password = document.getElementById('password')?.value || document.getElementById('pass')?.value;

        try {
            const response = await fetch('http://localhost:3000/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, password })
            });

            const data = await response.json();

            if (response.ok) {
                alert('Sign up successful! Now login.');
                window.location.href = 'login.html';  // Change to your login page name if different
            } else {
                alert(data.message || 'Sign up failed');
            }
        } catch (err) {
            alert('Error: Make sure backend server is running!');
        }
    });
}

// This will work on login page
const loginForm = document.getElementById('loginForm') || document.querySelector('form');

if (loginForm && window.location.pathname.includes('login')) {
    loginForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = document.getElementById('email')?.value;
        const password = document.getElementById('password')?.value || document.getElementById('pass')?.value;

        try {
            const response = await fetch('http://localhost:3000/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const data = await response.json();

            if (response.ok) {
                localStorage.setItem('token', data.token);  // Save login
                alert('Login successful!');
                window.location.href = 'dashboard.html';  // Go to dashboard
            } else {
                alert(data.message || 'Wrong email or password');
            }
        } catch (err) {
            alert('Error: Make sure backend server is running!');
        }
    });
}

// Protect dashboard page - if not logged in, go to login
if (window.location.pathname.includes('dashboard')) {
    if (!localStorage.getItem('token')) {
        alert('Please login first!');
        window.location.href = 'login.html';  // Change if your login page has different name
    }
}