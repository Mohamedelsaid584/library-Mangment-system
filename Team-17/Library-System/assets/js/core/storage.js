var STORAGE_KEY = 'library_books';

function getBooks() {
    try {
        var books = localStorage.getItem(STORAGE_KEY);
        if (books) {
            return JSON.parse(books);
        } else {
            return [];
        }
    } catch (error) {
        console.error('Storage read error:', error);
        return [];
    }
}

function saveBooks(books) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(books));
    } catch (error) {
        console.error('Storage save error:', error);
    }
}

function addBookToStorage(book) {
    var books = getBooks();
    books.push(book);
    saveBooks(books);
}

function updateBookInStorage(bookId, newData) {
    var books = getBooks();
    for (var i = 0; i < books.length; i++) {
        if (books[i].id === bookId) {
            if (newData.title !== undefined) books[i].title = newData.title;
            if (newData.author !== undefined) books[i].author = newData.author;
            if (newData.category !== undefined) books[i].category = newData.category;
            if (newData.image !== undefined) books[i].image = newData.image;
            if (newData.isBorrowed !== undefined) books[i].isBorrowed = newData.isBorrowed;
            if (newData.borrowedBy !== undefined) books[i].borrowedBy = newData.borrowedBy;
            if (newData.borrowedDate !== undefined) books[i].borrowedDate = newData.borrowedDate;
            if (newData.dueDate !== undefined) books[i].dueDate = newData.dueDate;
            break;
        }
    }
    saveBooks(books);
}

function deleteBookFromStorage(bookId) {
    var books = getBooks();
    var newBooks = [];
    for (var i = 0; i < books.length; i++) {
        if (books[i].id !== bookId) {
            newBooks.push(books[i]);
        }
    }
    saveBooks(newBooks);
}