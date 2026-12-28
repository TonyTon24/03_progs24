
const myLogins = ['user1', 'user2', 'user3'];

(function() {
    const regForm = document.getElementById('regForm');
    const saveData = document.getElementById('saveData');

    if (!regForm) return;

    regForm.addEventListener('submit', function(e) {
        e.preventDefault();

        const regLogin = document.getElementById('regLogin').value.trim();
        const regPassword = document.getElementById('regPassword').value;

        if (!regLogin) {
            alert('Введите логин');
            return;
        }

        const loginRegex = /^[a-zA-Z0-9_-]+$/;
        if (!loginRegex.test(regLogin)) {
            alert('Логин должен содержать только латинские буквы, цифры, _ и -');
            return;
        }

        if (myLogins.includes(regLogin)) {
            alert('Такой логин уже занят. Попробуйте войти.');
            location.href = '../pages/login.html';
            return;
        }

        if (regPassword.length < 6) {
            alert('Пароль должен быть не менее 6 символов');
            return;
        }

        myLogins.push(regLogin);
        console.log(regLogin);

        alert('Регистрация успешна! Теперь войдите.');

        if (saveData && saveData.checked) {
            const url = '../pages/login.html?login=' + encodeURIComponent(regLogin) + '&remember=true';
            location.href = url;
        }
        else {
            location.href = '../pages/login.html';
        }
    });
})();