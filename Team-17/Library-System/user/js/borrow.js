document.addEventListener('DOMContentLoaded', function () {
    if (!checkAuth('../login.html')) {
        return;
    }
    displayBorrowedBooks();
});

function displayBorrowedBooks() {
    var books = getBooks();
    var currentUser = getLoggedUser();
    var container = document.getElementById('borrowedBooksContainer');

    var borrowedBooks = [];
    for (var i = 0; i < books.length; i++) {
        if (books[i].isBorrowed && books[i].borrowedBy === currentUser) {
            borrowedBooks.push(books[i]);
        }
    }

    container.innerHTML = '';

    if (borrowedBooks.length === 0) {
        container.innerHTML = '<p class="no-data">لا توجد كتب معارة حالياً</p>';
        return;
    }

    for (var j = 0; j < borrowedBooks.length; j++) {
        var b = borrowedBooks[j];
        var card = document.createElement('div');
        card.className = 'book-card';

        var borrowedDateHtml = b.borrowedDate ? '<p><strong>تاريخ الاستعارة:</strong> ' + (new Date(b.borrowedDate)).toLocaleString() + '</p>' : '';
        var dueDateHtml = b.dueDate ? '<p><strong>تاريخ الاستحقاق:</strong> ' + (new Date(b.dueDate)).toLocaleString() + '</p>' : '';

        card.innerHTML = '<h3>' + b.title + '</h3>' +
            '<p><strong>المؤلف:</strong> ' + b.author + '</p>' +
            '<p><strong>التصنيف:</strong> ' + b.category + '</p>' +
            '<p><strong>السعر:</strong> ' + (b.price ? b.price + ' ر.س' : 'بدون سعر') + '</p>' +
            '<p><strong>المستعير:</strong> ' + b.borrowedBy + '</p>' +
            borrowedDateHtml +
            dueDateHtml +
            '<p class="status borrowed">معار</p>' +
            '<button onclick="startReading(\'' + b.id + '\')" class="btn btn-primary">ابدأ القراءة</button> ' +
            '<button onclick="returnThisBook(\'' + b.id + '\')" class="btn btn-success">إرجاع الكتاب</button>';

        container.appendChild(card);
    }
}

function startReading(bookId) {
    var books = getBooks();
    var book = null;
    for (var i = 0; i < books.length; i++) {
        if (books[i].id === bookId) {
            book = books[i];
            break;
        }
    }
    if (!book) {
        alert('الكتاب غير موجود');
        return;
    }

    var overlay = document.getElementById('readerOverlay');
    var readerImage = document.getElementById('readerImage');
    var readerTitle = document.getElementById('readerTitle');

    readerTitle.textContent = 'ابدأ القراءة: ' + book.title;
    if (book.image) {
        readerImage.src = book.image;
        readerImage.alt = book.title;
    } else {
        readerImage.src = '';
        readerImage.alt = 'لا توجد صورة متاحة';
    }

    overlay.style.display = 'flex';
}

var closeReader = document.getElementById('closeReader');
if (closeReader) {
    closeReader.addEventListener('click', function () {
        document.getElementById('readerOverlay').style.display = 'none';
    });
}
function returnThisBook(bookId) {
    if (!isUserLoggedIn()) {
        alert('يجب تسجيل الدخول أولاً لإرجاع الكتاب.');
        window.location.href = '../login.html';
        return;
    }

    if (confirm('هل تريد إرجاع هذا الكتاب؟')) {
        var result = returnBook(bookId);
        alert(result.message);
        displayBorrowedBooks();
    }
}