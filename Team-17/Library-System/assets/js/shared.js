function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');

    if (document.body.classList.contains('dark-mode')) {
        localStorage.setItem('darkMode', 'enabled');
    } else {
        localStorage.setItem('darkMode', 'disabled');
    }
}

document.addEventListener('DOMContentLoaded', function () {
    if (localStorage.getItem('darkMode') === 'enabled') {
        document.body.classList.add('dark-mode');
    }
});

function setCookie(name, value, days) {
    try {
        var expires = '';
        if (typeof days === 'number') {
            var date = new Date();
            date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
            expires = '; expires=' + date.toUTCString();
        }
        document.cookie = name + '=' + encodeURIComponent(value) + expires + '; path=/';
    } catch (error) {
        console.error('Cookie set error:', error);
    }
}

function getCookie(name) {
    try {
        var value = '; ' + document.cookie;
        var parts = value.split('; ' + name + '=');
        if (parts.length === 2) return decodeURIComponent(parts.pop().split(';').shift());
    } catch (error) {
        console.error('Cookie get error:', error);
    }
    return null;
}

function deleteCookie(name) {
    setCookie(name, '', -1);
}

function setLoggedUser(username) {
    try {
        localStorage.setItem('loggedUser', username);
    } catch (error) {
        console.error('Set logged user error:', error);
    }
}

function getLoggedUser() {
    try {
        var user = localStorage.getItem('loggedUser');
        if (user) {
            return user;
        }
        var cookieUser = getCookie('rememberedUser');
        if (cookieUser) {
            setLoggedUser(cookieUser);
            return cookieUser;
        }
    } catch (error) {
        console.error('Get logged user error:', error);
    }
    return null;
}

function isUserLoggedIn() {
    return !!getLoggedUser();
}

function checkAuth(redirectTo) {
    if (!isUserLoggedIn()) {
        window.location.href = redirectTo || 'login.html';
        return false;
    }
    return true;
}

function getAppRoot() {
    var path = window.location.pathname;
    var markers = ['/user/', '/admin/', '/user', '/admin'];
    for (var i = 0; i < markers.length; i++) {
        var idx = path.indexOf(markers[i]);
        if (idx !== -1) {
            return idx === 0 ? '' : path.substring(0, idx);
        }
    }
    var lastSlash = path.lastIndexOf('/');
    return lastSlash > 0 ? path.substring(0, lastSlash) : '';
}

function logout() {
    try {
        localStorage.removeItem('loggedUser');
        deleteCookie('rememberedUser');
        window.location.href = getAppRoot() + '/index.html';
    } catch (error) {
        console.error('Logout error:', error);
    }
}

function getUserAccounts() {
    try {
        var users = localStorage.getItem('library_users');
        return users ? JSON.parse(users) : [];
    } catch (error) {
        console.error('Get user accounts error:', error);
        return [];
    }
}

function saveUserAccounts(users) {
    try {
        localStorage.setItem('library_users', JSON.stringify(users));
    } catch (error) {
        console.error('Save user accounts error:', error);
    }
}

function findUserAccount(username) {
    if (typeof username !== 'string') {
        return null;
    }
    var normalized = username.toLowerCase();
    var users = getUserAccounts();
    for (var i = 0; i < users.length; i++) {
        var user = users[i];
        if (user && typeof user.username === 'string' && user.username.toLowerCase() === normalized) {
            return user;
        }
    }
    return null;
}

function registerUserAccount(username, password, bankCard) {
    var users = getUserAccounts();
    users.push({ username: username, password: password, bankCard: bankCard });
    saveUserAccounts(users);
}

function validateBankCard(bankCard) {
    if (!bankCard) {
        return false;
    }
    var digits = bankCard.replace(/\D/g, '');
    return digits.length >= 12 && digits.length <= 19;
}