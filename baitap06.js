var Book = /** @class */ (function () {
    function Book(title, author) {
        this.title = title;
        this.author = author;
    }
    Book.prototype.getTitle = function () {
        return this.title;
    };
    Book.prototype.getAuthor = function () {
        return this.author;
    };
    return Book;
}());
var Library = /** @class */ (function () {
    function Library() {
        this.books = [];
    }
    Library.prototype.addBook = function (book) {
        this.books.push(book);
    };
    Library.prototype.showBooks = function () {
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach(function (book, index) {
            console.log("".concat(index + 1, ". ").concat(book.getTitle(), " - ").concat(book.getAuthor()));
        });
    };
    return Library;
}());
var book1 = new Book("Lập trình C cơ bản", "Nguyễn Văn A");
var book2 = new Book("Học TypeScript", "Trần Thị B");
var book3 = new Book("Lập trình hướng đối tượng", "Lê Văn C");
var book4 = new Book("Cấu trúc dữ liệu và giải thuật", "Phạm Văn D");
var book5 = new Book("Cơ sở dữ liệu", "Nguyễn Thị E");
var library = new Library();
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);
library.addBook(book5);
library.showBooks();
