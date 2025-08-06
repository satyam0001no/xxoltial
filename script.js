// Google OAuth
window.onload = function () {
    google.accounts.id.initialize({
        client_id: 'YOUR_GOOGLE_CLIENT_ID', // Replace with your Google Client ID
        callback: handleGoogleLogin
    });
    google.accounts.id.renderButton(
        document.getElementById('google-login-btn'),
        { theme: 'outline', size: 'large' }
    );
};

function handleGoogleLogin(response) {
    fetch('/auth/google', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: response.credential })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            alert('Logged in successfully!');
            document.getElementById('login-modal').style.display = 'none';
        } else {
            alert('Google login failed.');
        }
    });
}

// Phone OTP Login
document.getElementById('phone-send-otp').addEventListener('click', () => {
    const phone = document.getElementById('phone-input').value;
    fetch('/auth/phone/send-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            document.getElementById('phone-send-otp').style.display = 'none';
            document.getElementById('phone-input').style.display = 'none';
            document.getElementById('otp-input').style.display = 'block';
            document.getElementById('phone-verify-otp').style.display = 'block';
        } else {
            alert('Failed to send OTP.');
        }
    });
});

document.getElementById('phone-verify-otp').addEventListener('click', () => {
    const phone = document.getElementById('phone-input').value;
    const otp = document.getElementById('otp-input').value;
    fetch('/auth/phone/verify-otp', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, otp })
    })
    .then(res => res.json())
    .then(data => {
        if (data.success) {
            alert('Phone login successful!');
            document.getElementById('login-modal').style.display = 'none';
        } else {
            alert('Invalid OTP.');
        }
    });
});

// Modal controls
document.getElementById('login-btn').addEventListener('click', () => {
    document.getElementById('login-modal').style.display = 'flex';
});
document.getElementById('close-modal').addEventListener('click', () => {
    document.getElementById('login-modal').style.display = 'none';
});

// Buy button (requires login)
document.getElementById('buy-btn').addEventListener('click', handleBuy);
document.getElementById('buy-hero-btn').addEventListener('click', handleBuy);

function handleBuy() {
    fetch('/auth/check', {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
    })
    .then(res => res.json())
    .then(data => {
        if (data.loggedIn) {
            window.location.href = '/download';
        } else {
            document.getElementById('login-modal').style.display = 'flex';
        }
    });
}

// AI Chatbot
document.getElementById('chat-send').addEventListener('click', () => {
    const input = document.getElementById('chat-input').value;
    if (!input) return;

    const messages = document.getElementById('chat-messages');
    messages.innerHTML += `<p><strong>You:</strong> ${input}</p>`;

    fetch('/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message: input })
    })
    .then(res => res.json())
    .then(data => {
        messages.innerHTML += `<p><strong>AI:</strong> ${data.response}</p>`;
        messages.scrollTop = messages.scrollHeight;
        document.getElementById('chat-input').value = '';
    });
});