const myUsers = [
  { login: 'user1', password: '111111' },
  { login: 'user2', password: '222222' },
  { login: 'user3', password: '333333' }
];

(function() {
    document.addEventListener('DOMContentLoaded', () => {
        const loginInput = document.getElementById('Login');
        const passwordInput = document.getElementById('Password');
        const form = document.getElementById('loginForm');
        const rememberMe = document.getElementById('rememberMe');

        const urlParams = new URLSearchParams(window.location.search);
        const passedLogin = urlParams.get('login');
        const passedRemember = urlParams.get('remember');

        if (passedLogin && loginInput) {
            loginInput.value = passedLogin;
            console.log('[Login] Логин подставлен из URL:', passedLogin);
      
            if (passedRemember === 'true' && rememberMe) {
                rememberMe.checked = true;
            }
        }

        if (!loginInput.value) {
            const realSaved = sessionStorage.getItem('realUserLogin');
            if (realSaved) {
                loginInput.value = realSaved;
                if (rememberMe) rememberMe.checked = true;
                console.log(realSaved);
            }
        }

        if (rememberMe && loginInput) {
            rememberMe.addEventListener('change', () => {
                if (rememberMe.checked) {
                    const val = loginInput.value.trim();
                    if (val) {
                        sessionStorage.setItem('realUserLogin', val);
                        console.log(val);
                    }
                }
                else {
                    sessionStorage.removeItem('realUserLogin');
                    console.log();
                }
            });
        }

        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            const login = loginInput.value.trim();
            const password = passwordInput.value;

            if (!login || !password) {
                alert('Заполните все поля');
                return;
            }

            const user = myUsers.find(u => u.login === login && u.password === password);

            if (!user) {
                alert('Неверный логин или пароль');
                if (rememberMe && rememberMe.checked) {
                    sessionStorage.removeItem('realUserLogin');
                }
                return;
            }

            console.log(user.login);
            alert('Вы вошли как: ' + user.login);

            sessionStorage.setItem('realUserLogin', user.login);

            location.href = '../pages/mass.html';
        });
    });
})();