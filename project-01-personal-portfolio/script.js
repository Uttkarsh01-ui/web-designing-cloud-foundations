// Form validation script
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();

    let valid = true;

    let name = document.getElementById('name').value.trim();
    let email = document.getElementById('email').value.trim();
    let msg = document.getElementById('msg').value.trim();

    let nameErr = document.getElementById('nameErr');
    let emailErr = document.getElementById('emailErr');
    let msgErr = document.getElementById('msgErr');
    let statusMsg = document.getElementById('statusMsg');

    // Reset errors
    nameErr.textContent = '';
    emailErr.textContent = '';
    msgErr.textContent = '';
    statusMsg.style.display = 'none';

    if (name === '') {
        nameErr.textContent = 'Please enter your name';
        valid = false;
    }

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') {
        emailErr.textContent = 'Please enter your email';
        valid = false;
    } else if (!emailPattern.test(email)) {
        emailErr.textContent = 'Please enter a valid email address';
        valid = false;
    }

    if (msg === '') {
        msgErr.textContent = 'Please write a message';
        valid = false;
    } else if (msg.length < 5) {
        msgErr.textContent = 'Message is too short';
        valid = false;
    }

    if (valid) {
        statusMsg.textContent = 'Thank you, ' + name + '! Your message was sent successfully.';
        statusMsg.style.display = 'block';
        document.getElementById('contactForm').reset();
    }
});
