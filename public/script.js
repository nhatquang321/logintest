// Get the current form (login or register)
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const messageElement = document.getElementById('message');

// Handle login form submission
if (loginForm) {
  loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    
    try {
      const response = await fetch('/api/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        messageElement.textContent = 'Login successful! Redirecting...';
        messageElement.classList.add('success');
        messageElement.classList.remove('error');
        
        // Redirect after 1 second
        setTimeout(() => {
          window.location.href = '/dashboard';
        }, 1000);
      } else {
        messageElement.textContent = data.error || 'Login failed';
        messageElement.classList.add('error');
        messageElement.classList.remove('success');
      }
    } catch (error) {
      messageElement.textContent = 'An error occurred. Please try again.';
      messageElement.classList.add('error');
      messageElement.classList.remove('success');
      console.error('Error:', error);
    }
  });
}

// Handle registration form submission
if (registerForm) {
  registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    
    if (password !== confirmPassword) {
      messageElement.textContent = 'Passwords do not match';
      messageElement.classList.add('error');
      messageElement.classList.remove('success');
      return;
    }
    
    try {
      const response = await fetch('/api/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ email, password, confirmPassword })
      });
      
      const data = await response.json();
      
      if (response.ok) {
        messageElement.textContent = 'Registration successful! Redirecting to login...';
        messageElement.classList.add('success');
        messageElement.classList.remove('error');
        
        // Redirect after 2 seconds
        setTimeout(() => {
          window.location.href = '/';
        }, 2000);
      } else {
        messageElement.textContent = data.error || 'Registration failed';
        messageElement.classList.add('error');
        messageElement.classList.remove('success');
      }
    } catch (error) {
      messageElement.textContent = 'An error occurred. Please try again.';
      messageElement.classList.add('error');
      messageElement.classList.remove('success');
      console.error('Error:', error);
    }
  });
}
