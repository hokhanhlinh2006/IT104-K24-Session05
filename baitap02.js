var Student = /** @class */ (function () {
    function Student(id, age, email) {
        this.id = id;
        this.age = age;
        this.email = email;
    }
    Student.prototype.displayInfo = function () {
        console.log("ID: ".concat(this.id, ", Age: ").concat(this.age, ", Email: ").concat(this.email));
    };
    return Student;
}());
console.log("Danh sách sinh viên:");
for (var _i = 0, students_1 = students; _i < students_1.length; _i++) {
    var sv = students_1[_i];
    sv.displayInfo();
}
