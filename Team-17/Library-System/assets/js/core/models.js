function createBook(title, author, category, image, price) {
    var book = {
        id: Date.now().toString(),
        title: title.trim(),
        author: author.trim(),
        category: category.trim(),
        image: image || '',
        price: price || '0',
        isBorrowed: false,
        borrowedBy: ''
    };
    return book;
}