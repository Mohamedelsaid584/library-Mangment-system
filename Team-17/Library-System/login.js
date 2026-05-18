document.addEventListener('DOMContentLoaded', function () {
    var loginForm = document.getElementById('loginForm');
    var messageDiv = document.getElementById('loginMessage');

    var currentUser = getLoggedUser();
    if (currentUser) {
        messageDiv.style.color = 'green';
        messageDiv.textContent = 'أنت مسجل دخول بالفعل. يتم تحويلك...';
        setTimeout(function () {
            redirectAfterLogin(currentUser);
        }, 1200);
        return;
    }

    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();

        try {
            var username = document.getElementById('username').value.trim();
            var password = document.getElementById('password').value;
            var rememberMe = document.getElementById('rememberMe').checked;

            if (!username || !password) {
                messageDiv.style.color = 'red';
                messageDiv.textContent = 'الرجاء إدخال اسم المستخدم وكلمة المرور.';
                return;
            }

            if (typeof username === 'string' && username.toLowerCase() === 'admin') {
                if (password !== 'admin123') {
                    messageDiv.style.color = 'red';
                    messageDiv.textContent = 'بيانات دخول المسؤول غير صحيحة.';
                    return;
                }
            } else {
                var user = findUserAccount(username);
                if (!user || user.password !== password) {
                    messageDiv.style.color = 'red';
                    messageDiv.textContent = 'اسم المستخدم أو كلمة المرور غير صحيحة. إذا لم يكن لديك حساب، أنشئ واحدًا.';
                    return;
                }
            }

            setLoggedUser(username);

            if (rememberMe) {
                setCookie('rememberedUser', username, 30);
            } else {
                deleteCookie('rememberedUser');
            }

            messageDiv.style.color = 'green';
            messageDiv.textContent = 'تم تسجيل الدخول بنجاح. جاري التحويل...';

            setTimeout(function () {
                redirectAfterLogin(username);
            }, 800);
        } catch (error) {
            console.error('Login error:', error);
            messageDiv.style.color = 'red';
            messageDiv.textContent = 'حدث خطأ أثناء تسجيل الدخول. حاول مرة أخرى.';
        }
    });
});

function redirectAfterLogin(username) {
    if (username.toLowerCase() === 'admin') {
        window.location.href = getAppRoot() + '/admin/dashboard.html';
    } else {
        window.location.href = getAppRoot() + '/user/home.html';
    }
}
