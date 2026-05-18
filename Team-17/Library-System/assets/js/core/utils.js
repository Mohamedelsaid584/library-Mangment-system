function validateBook(title, author, category, price) {
    var errors = [];

    if (!title || title.trim() === '') {
        errors.push('من فضلك اكتب عنوان الكتاب');
    }
    if (!author || author.trim() === '') {
        errors.push('من فضلك اكتب اسم المؤلف');
    }
    if (!category || category.trim() === '') {
        errors.push('من فضلك اختر تصنيف الكتاب');
    }
    if (!price || isNaN(parseFloat(price)) || parseFloat(price) < 0) {
        errors.push('من فضلك اكتب سعرًا صالحًا للكتاب');
    }

    return errors;
}

function isBookDuplicate(title, author, bookId) {
    var books = getBooks();
    if (!bookId) {
        bookId = '';
    }
    for (var i = 0; i < books.length; i++) {
        if (books[i].title === title.trim() && books[i].author === author.trim() && books[i].id !== bookId) {
            return true;
        }
    }
    return false;
}