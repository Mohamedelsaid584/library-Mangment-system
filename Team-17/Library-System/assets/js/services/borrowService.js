function borrowBook(bookId, userName) {
    var books = getBooks();
    var book = null;
    for (var i = 0; i < books.length; i++) {
        if (books[i].id === bookId) {
            book = books[i];
            break;
        }
    }

    if (!book) {
        return { success: false, message: 'الكتاب غير موجود' };
    }

    if (book.isBorrowed) {
        return { success: false, message: 'الكتاب معار بالفعل' };
    }

    var now = new Date();
    var due = new Date(now.getTime() + (2 * 24 * 60 * 60 * 1000)); // مدتها يومين

    updateBookInStorage(bookId, {
        isBorrowed: true,
        borrowedBy: userName,
        borrowedDate: now.toISOString(),
        dueDate: due.toISOString()
    });

    return { success: true, message: 'تمت استعارة الكتاب بنجاح' };
}

function returnBook(bookId) {
    var books = getBooks();
    var book = null;
    for (var i = 0; i < books.length; i++) {
        if (books[i].id === bookId) {
            book = books[i];
            break;
        }
    }

    if (!book) {
        return { success: false, message: 'الكتاب غير موجود' };
    }

    if (!book.isBorrowed) {
        return { success: false, message: 'الكتاب ليس معاراً' };
    }

    updateBookInStorage(bookId, {
        isBorrowed: false,
        borrowedBy: '',
        borrowedDate: '',
        dueDate: ''
    });

    return { success: true, message: 'تم إرجاع الكتاب بنجاح' };
}