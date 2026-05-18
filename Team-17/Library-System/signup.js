document.addEventListener('DOMContentLoaded', function () {
    var signupForm = document.getElementById('signupForm');
    var messageDiv = document.getElementById('signupMessage');

    signupForm.addEventListener('submit', function (e) {
        e.preventDefault();

        try {
            var username = document.getElementById('username').value.trim();
            var password = document.getElementById('password').value;
            var confirmPassword = document.getElementById('confirmPassword').value;

            if (!username || !password || !confirmPassword) {
                messageDiv.style.color = 'red';
                messageDiv.textContent = 'الرجاء ملء جميع الحقول.';
                return;
            }
            if (password.length < 4) {
                messageDiv.style.color = 'red';
                messageDiv.textContent = 'كلمة المرور يجب أن تكون 4 أحرف على الأقل.';
                return;
            }
            if (password !== confirmPassword) {
                messageDiv.style.color = 'red';
                messageDiv.textContent = 'كلمة المرور وتأكيدها غير متطابقتين.';
                return;
            }
            if (typeof username === 'string' && username.toLowerCase() === 'admin') {
                messageDiv.style.color = 'red';
                messageDiv.textContent = 'اسم المستخدم هذا محجوز.';
                return;
            }

            var existing = findLocalUser(username);
            if (existing) {
                messageDiv.style.color = 'red';
                messageDiv.textContent = 'اسم المستخدم موجود بالفعل. اختر اسمًا آخر.';
                return;
            }

            saveLocalUser(username, password);
            setLoggedUser(username);

            messageDiv.style.color = 'green';
            messageDiv.textContent = 'تم إنشاء الحساب بنجاح. جاري التحويل...';

            setTimeout(function () {
                window.location.href = getAppRoot() + '/user/home.html';
            }, 800);
        } catch (error) {
            console.error('Signup error:', error);
            messageDiv.style.color = 'red';
            messageDiv.textContent = 'حدث خطأ أثناء إنشاء الحساب: ' + (error.message || error);
        }
    });
});

function getLocalUsers() {
    var stored = localStorage.getItem('library_users');
    if (!stored) {
        return [];
    }
    try {
        return JSON.parse(stored);
    } catch (error) {
        console.error('Local users parse error:', error);
        return [];
    }
}

function saveLocalUsers(users) {
    localStorage.setItem('library_users', JSON.stringify(users));
}

function findLocalUser(username) {
    if (typeof username !== 'string') {
        return null;
    }
    var normalized = username.toLowerCase();
    var users = getLocalUsers();
    for (var i = 0; i < users.length; i++) {
        var item = users[i];
        if (item && typeof item.username === 'string' && item.username.toLowerCase() === normalized) {
            return item;
        }
    }
    return null;
}

function saveLocalUser(username, password) {
    var users = getLocalUsers();
    users.push({ username: username, password: password });
    saveLocalUsers(users);
}

