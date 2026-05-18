document.addEventListener('DOMContentLoaded', function() {
    displayBooks();
});

function displayBooks() {
    var books = getBooks();
    var tableBody = document.getElementById('booksTableBody');

    if (!tableBody) {
        return;
    }

    tableBody.innerHTML = '';

    if (books.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="6">لا توجد كتب حالياً</td></tr>';
        return;
    }

    for (var i = 0; i < books.length; i++) {
        var book = books[i];
        var row = document.createElement('tr');

        var statusText = '';
        if (book.isBorrowed) {
            statusText = 'معار - ' + book.borrowedBy;
        } else {
            statusText = 'متاح';
        }

        row.innerHTML = '<td>' + book.title + '</td>' +
                        '<td>' + book.author + '</td>' +
                        '<td>' + book.category + '</td>' +
                        '<td>' + statusText + '</td>' +
                        '<td>' +
                            '<button onclick="editBookForm(\'' + book.id + '\')">تعديل</button> ' +
                            '<button onclick="deleteBookClick(\'' + book.id + '\')">حذف</button>' +
                        '</td>';

        tableBody.appendChild(row);
    }
}

function editBookForm(bookId) {
    var books = getBooks();
    var book = null;
    for (var i = 0; i < books.length; i++) {
        if (books[i].id === bookId) {
            book = books[i];
            break;
        }
    }

    if (book) {
        var newTitle = prompt('العنوان الجديد:', book.title);
        if (newTitle === null) return;

        var newAuthor = prompt('المؤلف الجديد:', book.author);
        if (newAuthor === null) return;

        var newCategory = prompt('التصنيف الجديد:', book.category);
        if (newCategory === null) return;

        var result = editBook(bookId, newTitle, newAuthor, newCategory);
        alert(result.message);
        displayBooks();
    }
}

function deleteBookClick(bookId) {
    if (confirm('هل أنت متأكد من حذف هذا الكتاب؟')) {
        var result = deleteBook(bookId);
        alert(result.message);
        displayBooks();
    }
}