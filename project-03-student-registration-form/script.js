// Registration form validation logic
document.getElementById('regForm').addEventListener('submit', function(e) {
    e.preventDefault();

    let valid = true;

    let fullName = document.getElementById('fullName').value.trim();
    let email = document.getElementById('email').value.trim();
    let mobile = document.getElementById('mobile').value.trim();
    let course = document.getElementById('course').value;
    let gender = document.querySelector('input[name="gender"]:checked');
    let password = document.getElementById('password').value;
    let confirmPassword = document.getElementById('confirmPassword').value;

    let nameErr = document.getElementById('nameError');
    let emailErr = document.getElementById('emailError');
    let mobileErr = document.getElementById('mobileError');
    let courseErr = document.getElementById('courseError');
    let genderErr = document.getElementById('genderError');
    let passErr = document.getElementById('passwordError');
    let confErr = document.getElementById('confirmError');
    let successBox = document.getElementById('successBox');

    // Reset errors
    nameErr.textContent = '';
    emailErr.textContent = '';
    mobileErr.textContent = '';
    courseErr.textContent = '';
    genderErr.textContent = '';
    passErr.textContent = '';
    confErr.textContent = '';
    successBox.style.display = 'none';

    // Name check
    if (fullName === '') {
        nameErr.textContent = 'Full name is required.';
        valid = false;
    } else if (fullName.length < 3) {
        nameErr.textContent = 'Name should be at least 3 letters.';
        valid = false;
    }

    // Email check
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (email === '') {
        emailErr.textContent = 'Email address is required.';
        valid = false;
    } else if (!emailPattern.test(email)) {
        emailErr.textContent = 'Enter a valid email address.';
        valid = false;
    }

    // Mobile check (10 digits)
    let mobilePattern = /^[0-9]{10}$/;
    if (mobile === '') {
        mobileErr.textContent = 'Mobile number is required.';
        valid = false;
    } else if (!mobilePattern.test(mobile)) {
        mobileErr.textContent = 'Enter a valid 10-digit mobile number.';
        valid = false;
    }

    // Course
    if (course === '') {
        courseErr.textContent = 'Please choose a course.';
        valid = false;
    }

    // Gender
    if (!gender) {
        genderErr.textContent = 'Please select your gender.';
        valid = false;
    }

    // Password
    if (password === '') {
        passErr.textContent = 'Password is required.';
        valid = false;
    } else if (password.length < 6) {
        passErr.textContent = 'Password must be at least 6 characters.';
        valid = false;
    }

    // Confirm password
    if (confirmPassword === '') {
        confErr.textContent = 'Please confirm your password.';
        valid = false;
    } else if (password !== confirmPassword) {
        confErr.textContent = 'Passwords do not match.';
        valid = false;
    }

    if (valid) {
        successBox.innerHTML = '<strong>Registration Successful!</strong><br>' +
            'Student Name: ' + fullName + '<br>' +
            'Course: ' + course + '<br>' +
            'Email: ' + email + '<br>' +
            'Registered Gender: ' + gender.value;
        successBox.style.display = 'block';
        document.getElementById('regForm').reset();
    }
});
