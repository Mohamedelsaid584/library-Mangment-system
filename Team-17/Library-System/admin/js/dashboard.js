document.addEventListener('DOMContentLoaded', function() {
    loadStats();
    loadRecentBooks();
});

function loadStats() {
    let books = getBooks();

    let totalBooks = books.length;

    let borrowedBooks = 0;
    for (let i = 0; i < books.length; i++) {
        if (books[i].isBorrowed) {
            borrowedBooks++;
        }
    }

    let availableBooks = totalBooks - borrowedBooks;

    document.getElementById('totalBooks').textContent = totalBooks;
    document.getElementById('borrowedBooks').textContent = borrowedBooks;
    document.getElementById('availableBooks').textContent = availableBooks;
}

function loadRecentBooks() {
    let books = getBooks();
    let tableBody = document.getElementById('recentBooksTable');

    if (books.length === 0) {
        tableBody.innerHTML = '<tr><td colspan="4">لا توجد كتب بعد</td></tr>';
        return;
    }

    let recentBooks = books.slice(-5).reverse();

    tableBody.innerHTML = '';

    for (let i = 0; i < recentBooks.length; i++) {
        let book = recentBooks[i];
        let row = document.createElement('tr');

        let statusText = '';
        let statusClass = '';

        if (book.isBorrowed) {
            statusText = 'معار';
            statusClass = 'status-borrowed';
        } else {
            statusText = 'متاح';
            statusClass = 'status-available';
        }

        row.innerHTML = '<td>' + book.title + '</td>' +
                        '<td>' + book.author + '</td>' +
                        '<td>' + book.category + '</td>' +
                        '<td class="' + statusClass + '">' + statusText + '</td>';

        tableBody.appendChild(row);
    }
}