class Book {
    constructor(id, title, author) {
        this.id = id;
        this.title = title;
        this.author = author;
    }
    getId() {
        return this.id;
    }
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
    setTitle(newTitle) {
        this.title = newTitle;
    }
    setAuthor(newAuthor) {
        this.author = newAuthor;
    }
}
class Library {
    constructor() {
        this.books = [];
    }
    addBook(book) {
        this.books.push(book);
    }
    viewBooks() {
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach(b => {
            console.log(`ID: ${b.getId()}, Tiêu đề: ${b.getTitle()}, Tác giả: ${b.getAuthor()}`);
        });
    }
    updateBookById(id, newTitle, newAuthor) {
        const book = this.books.find(b => b.getId() === id);
        if (book) {
            book.setTitle(newTitle);
            book.setAuthor(newAuthor);
            console.log(`Sách ID ${id} đã được cập nhật.`);
        }
        else {
            console.log(`Không tìm thấy sách với ID ${id}.`);
        }
    }
}
// ====== Chạy thử ======
const lib = new Library();
// Tạo 5 quyển sách
const book1 = new Book(1, "Dế Mèn Phiêu Lưu Ký", "Tô Hoài");
const book2 = new Book(2, "Lão Hạc", "Nam Cao");
const book3 = new Book(3, "Tắt Đèn", "Ngô Tất Tố");
const book4 = new Book(4, "Nhật Ký Trong Tù", "Hồ Chí Minh");
const book5 = new Book(5, "Tuổi Thơ Dữ Dội", "Phùng Quán");
// Thêm vào thư viện
lib.addBook(book1);
lib.addBook(book2);
lib.addBook(book3);
lib.addBook(book4);
lib.addBook(book5);
// In danh sách ban đầu
lib.viewBooks();
// Sửa thông tin sách có ID = 3
lib.updateBookById(3, "Tắt Đèn (Bản Mới)", "Ngô Tất Tố");
// In lại danh sách sau khi sửa
lib.viewBooks();
