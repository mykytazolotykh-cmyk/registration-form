document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('form');
    const name = document.getElementById('name');
    const email = document.getElementById('email');
    const password = document.getElementById('password');
    const confirm = document.getElementById('confirm');
    const agree = document.getElementById('agree');
    const clearBtn = document.getElementById('clear');
    const success = document.getElementById('success');

    function setValid(el, errEl) {
        el.classList.remove('invalid');
        el.classList.add('valid');
        errEl.textContent = '';
    }

    function setInvalid(el, errEl, msg) {
        el.classList.remove('valid');
        el.classList.add('invalid');
        errEl.textContent = msg;
    }

    function checkName() {
        const err = document.getElementById('nameError');
        if (name.value.trim().length < 2) {
            setInvalid(name, err, "Мінімум 2 символи");
            return false;
        }
        setValid(name, err);
        return true;
    }

    function checkEmail() {
        const err = document.getElementById('emailError');
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!re.test(email.value.trim())) {
            setInvalid(email, err, "Некоректний email");
            return false;
        }
        setValid(email, err);
        return true;
    }

    function checkPassword() {
        const err = document.getElementById('passwordError');
        if (password.value.length < 6) {
            setInvalid(password, err, "Мінімум 6 символів");
            return false;
        }
        setValid(password, err);
        if (confirm.value) checkConfirm();
        return true;
    }

    function checkConfirm() {
        const err = document.getElementById('confirmError');
        if (confirm.value !== password.value || !confirm.value) {
            setInvalid(confirm, err, "Паролі не збігаються");
            return false;
        }
        setValid(confirm, err);
        return true;
    }

    function checkAgree() {
        const err = document.getElementById('agreeError');
        if (!agree.checked) {
            agree.classList.add('invalid');
            err.textContent = "Потрібна згода";
            return false;
        }
        agree.classList.remove('invalid');
        err.textContent = '';
        return true;
    }

    name.addEventListener('input', checkName);
    email.addEventListener('input', checkEmail);
    password.addEventListener('input', checkPassword);
    confirm.addEventListener('input', checkConfirm);
    agree.addEventListener('input', checkAgree);

    name.addEventListener('blur', checkName);
    email.addEventListener('blur', checkEmail);
    password.addEventListener('blur', checkPassword);
    confirm.addEventListener('blur', checkConfirm);

    clearBtn.addEventListener('click', () => {
        form.reset();
        form.querySelectorAll('input').forEach(i => i.classList.remove('valid', 'invalid'));
        form.querySelectorAll('.error').forEach(e => e.textContent = '');
        success.classList.remove('show');
        success.textContent = '';
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const ok = checkName() & checkEmail() & checkPassword() & checkConfirm() & checkAgree();
        if (!ok) {
            success.classList.remove('show');
            success.textContent = '';
        } else {
            success.textContent = 'Форму успішно заповнено!';
            success.classList.add('show');
        }
    });
});