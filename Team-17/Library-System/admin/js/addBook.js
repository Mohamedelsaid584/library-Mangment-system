document.addEventListener('DOMContentLoaded', function () {
    var addForm = document.getElementById('addBookForm');
    var messageDiv = document.getElementById('message');
    var imageInput = document.getElementById('bookImage');
    var imagePreview = document.getElementById('imagePreview');
    var imageData = '';

    // معاينة الصورة قبل الرفع
    imageInput.addEventListener('change', function () {
        var file = imageInput.files[0];
        if (file) {
            var reader = new FileReader();
            reader.onload = function (e) {
                imageData = e.target.result;
                imagePreview.src = imageData;
                imagePreview.style.display = 'block';
            };
            reader.readAsDataURL(file);
        }
    });

    if (addForm) {
        addForm.addEventListener('submit', function (e) {
            e.preventDefault();

            try {
                var title = document.getElementById('title').value;
                var author = document.getElementById('author').value;
                var category = document.getElementById('category').value;
                var price = document.getElementById('price').value;

                // إضافة الكتاب مع الصورة
                var book = createBook(title, author, category, imageData, price);

                // التحقق من البيانات
                var errors = validateBook(title, author, category, price);
                if (errors.length > 0) {
                    messageDiv.style.color = 'red';
                    messageDiv.textContent = errors.join('\n');
                    return;
                }

                // التحقق من التكرار
                if (isBookDuplicate(title, author)) {
                    messageDiv.style.color = 'red';
                    messageDiv.textContent = 'هذا الكتاب موجود بالفعل';
                    return;
                }

                // حفظ الكتاب
                addBookToStorage(book);

                messageDiv.style.color = 'green';
                messageDiv.textContent = 'تمت إضافة الكتاب بنجاح';
                addForm.reset();
                imagePreview.style.display = 'none';
                imageData = '';
            } catch (error) {
                messageDiv.style.color = 'red';
                messageDiv.textContent = 'حدث خطأ أثناء إضافة الكتاب. حاول مرة أخرى.';
                console.error('Add book error:', error);
            }
        });
    }
});