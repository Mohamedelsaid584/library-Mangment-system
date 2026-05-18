function addBook(title, author, category) {
    var errors = validateBook(title, author, category);
    if (errors.length > 0) {
        return { success: false, message: errors.join('\n') };
    }

    if (isBookDuplicate(title, author)) {
        return { success: false, message: 'هذا الكتاب موجود بالفعل' };
    }

    var book = createBook(title, author, category);
    addBookToStorage(book);

    return { success: true, message: 'تمت إضافة الكتاب بنجاح' };
}

function editBook(bookId, title, author, category) {
    var errors = validateBook(title, author, category);
    if (errors.length > 0) {
        return { success: false, message: errors.join('\n') };
    }

    if (isBookDuplicate(title, author, bookId)) {
        return { success: false, message: 'يوجد كتاب آخر بنفس العنوان والمؤلف' };
    }

    updateBookInStorage(bookId, {
        title: title.trim(),
        author: author.trim(),
        category: category.trim()
    });

    return { success: true, message: 'تم تعديل الكتاب بنجاح' };
}

function deleteBook(bookId) {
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
        return { success: false, message: 'لا يمكن حذف الكتاب لأنه معار حالياً' };
    }

    deleteBookFromStorage(bookId);
    return { success: true, message: 'تم حذف الكتاب بنجاح' };
}