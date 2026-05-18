// متغير عشان نحفظ فيه الـ ID بتاع الكتاب اللي اليوزر اختاره لحد ما يدفع
var currentBookIdToBorrow = null;

document.addEventListener('DOMContentLoaded', function () {
    displayBooks();

    document.getElementById('searchInput').addEventListener('input', displayBooks);
    document.getElementById('filterCategory').addEventListener('change', displayBooks);
    var statusFilter = document.getElementById('filterStatus');
    if (statusFilter) {
        statusFilter.addEventListener('change', displayBooks);
    }

    updateNavbarAuthLink();

    // إضافة مستمع لحدث التخزين لتحديث الكتب عند إضافة كتاب جديد
    window.addEventListener('storage', function (e) {
        if (e.key === 'library_books') {
            displayBooks();
        }
    });

    // تحديث الكتب كل 5 ثواني
    setInterval(displayBooks, 5000);

    // ==========================================
    // 💡 جديد: التعامل مع فورم الدفع
    // ==========================================
    var paymentForm = document.getElementById('paymentForm');
    if (paymentForm) {
        paymentForm.addEventListener('submit', function (e) {
            e.preventDefault(); // منع الريفريش

            if (currentBookIdToBorrow) {
                var userName = getLoggedUser();
                // تنفيذ عملية الاستعارة الفعلية بعد الدفع
                var result = borrowBook(currentBookIdToBorrow, userName);
                
                alert("تم الدفع بنجاح! 💳\n" + result.message);
                
                closePaymentModal(); // قفل المودال
                displayBooks(); // تحديث واجهة الكتب
            }
        });
    }
});

function displayBooks() {
    var books = getBooks();
    var container = document.getElementById('booksContainer');
    var searchText = document.getElementById('searchInput').value.toLowerCase();
    var filterCategory = document.getElementById('filterCategory').value;
    var filterStatusElement = document.getElementById('filterStatus');
    var filterStatus = filterStatusElement ? filterStatusElement.value : '';
    var isLoggedIn = isUserLoggedIn();

    var filteredBooks = [];

    for (var i = 0; i < books.length; i++) {
        var book = books[i];

        var matchSearch = true;
        if (searchText !== '') {
            matchSearch = book.title.toLowerCase().includes(searchText) ||
                book.author.toLowerCase().includes(searchText);
        }

        var matchCategory = true;
        if (filterCategory !== '') {
            matchCategory = book.category === filterCategory;
        }

        var matchStatus = true;
        if (filterStatus === 'available') {
            matchStatus = !book.isBorrowed;
        } else if (filterStatus === 'borrowed') {
            matchStatus = book.isBorrowed;
        }

        if (matchSearch && matchCategory && matchStatus) {
            filteredBooks.push(book);
        }
    }

    container.innerHTML = '';

    if (filteredBooks.length === 0) {
        container.innerHTML = '<p class="no-data">لا توجد كتب متطابقة</p>';
        return;
    }

    for (var j = 0; j < filteredBooks.length; j++) {
        var b = filteredBooks[j];
        var card = document.createElement('div');
        card.className = 'book-card';

        var statusText = b.isBorrowed ? 'معار' : 'متاح';
        var statusClass = b.isBorrowed ? 'borrowed' : 'available';
        var buttonHtml = '';
        var imageHtml = '';
        if (b.image) {
            imageHtml = '<div class="book-image-wrapper"><img src="' + b.image + '" alt="صورة الغلاف" class="book-image">';
            imageHtml += '</div>';
        }

        if (!b.isBorrowed) {
            if (!isLoggedIn) {
                buttonHtml = '<button class="btn" onclick="window.location.href=\'' + getAppRoot() + '/login.html\'">سجل دخول للاستعارة</button>';
            } else {
                // هنا الزرار بينادي فانكشن الاستعارة اللي بتفتح المودال
                buttonHtml = '<button onclick="borrowThisBook(\'' + b.id + '\')" class="btn btn-primary">استعارة</button>';
            }
        } else {
            buttonHtml = '<button disabled class="btn btn-danger">معار</button>';
        }

        card.innerHTML = '<div class="book-card-body">' +
            imageHtml +
            '<div class="book-card-content">' +
            '<div>' +
            '<h3>' + b.title + '</h3>' +
            '<p><strong>المؤلف:</strong> ' + b.author + '</p>' +
            '<p><strong>التصنيف:</strong> ' + b.category + '</p>' +
            '<p><strong>السعر:</strong> ' + (b.price ? b.price + ' ر.س' : 'بدون سعر') + '</p>' +
            '<p class="status ' + statusClass + '">' + statusText + '</p>' +
            '</div>' +
            buttonHtml +
            '</div>' +
            '</div>';

        container.appendChild(card);
    }
}

// ==========================================
// 💡 تعديل: دي الفانكشن اللي بتشتغل لما تدوس "استعارة"
// ==========================================
function borrowThisBook(bookId) {
    if (!isUserLoggedIn()) {
        alert('يجب تسجيل الدخول أولاً لاستعارة الكتب.');
        window.location.href = '../login.html';
        return;
    }

    // بدل ما نستعير فوراً، هنحفظ الـ ID ونفتح نافذة الدفع
    currentBookIdToBorrow = bookId;
    document.getElementById('paymentModal').style.display = 'flex';
}

// ==========================================
// 💡 جديد: قفل نافذة الدفع
// ==========================================
function closePaymentModal() {
    document.getElementById('paymentModal').style.display = 'none';
    var paymentForm = document.getElementById('paymentForm');
    if (paymentForm) paymentForm.reset();
    currentBookIdToBorrow = null; // تصفير المتغير
}

function updateNavbarAuthLink() {
    var navLinks = document.querySelectorAll('header.navbar nav a');
    if (!navLinks.length) {
        return;
    }

    var authLink = navLinks[navLinks.length - 1];
    if (isUserLoggedIn()) {
        authLink.textContent = 'تسجيل الخروج';
        authLink.href = '#';
        authLink.addEventListener('click', function (e) {
            e.preventDefault();
            logout();
        });
    } else {
        authLink.textContent = 'سجل الآن';
        authLink.href = getAppRoot() + '/signup.html';
    }
}
/* ============================================
   PAYMENT CARD LIVE PREVIEW
============================================ */

const cardNumberInput = document.getElementById("cardNumber");
const expiryInput = document.getElementById("expiryDate");
const cardNameInput = document.getElementById("cardName");

if (cardNumberInput) {

    cardNumberInput.addEventListener("input", () => {

        let value = cardNumberInput.value
            .replace(/\D/g, '')
            .replace(/(.{4})/g, '$1 ')
            .trim();

        cardNumberInput.value = value;

        document.getElementById("previewNumber").innerText =
            value || "0000 0000 0000 0000";
    });

}

if (expiryInput) {

    expiryInput.addEventListener("input", () => {

        let value = expiryInput.value
            .replace(/\D/g, '')
            .replace(/(\d{2})(\d)/, '$1/$2');

        expiryInput.value = value;

        document.getElementById("previewExpiry").innerText =
            value || "12/25";
    });

}

if (cardNameInput) {

    cardNameInput.addEventListener("input", () => {

        document.getElementById("previewName").innerText =
            cardNameInput.value.toUpperCase() || "YOUR NAME";
    });

}