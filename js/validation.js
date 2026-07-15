// validation.js
document.addEventListener('DOMContentLoaded', () => {
    const passwordInput = document.getElementById('password');
    const strengthBar = document.getElementById('strengthBar');
    const strengthText = document.getElementById('strengthText');

    if (passwordInput) {
        passwordInput.addEventListener('input', () => {
            const val = passwordInput.value;
            let strength = 0;

            if (val.length >= 8) strength += 25;
            if (val.match(/[A-Z]/)) strength += 25;
            if (val.match(/[0-9]/)) strength += 25;
            if (val.match(/[^A-Za-z0-9]/)) strength += 25;

            strengthBar.style.width = strength + '%';

            if (strength <= 25) {
                strengthBar.style.backgroundColor = 'var(--danger)';
                strengthText.innerText = 'Weak Password';
            } else if (strength <= 75) {
                strengthBar.style.backgroundColor = 'var(--warning)';
                strengthText.innerText = 'Medium Password';
            } else {
                strengthBar.style.backgroundColor = 'var(--success)';
                strengthText.innerText = 'Strong Password';
            }
        });
    }
});