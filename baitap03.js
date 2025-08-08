var Employe = /** @class */ (function () {
    function Employe(name, company, phone) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }
    Employe.prototype.printInfo = function () {
        console.log("T\u00EAn: ".concat(this.name));
        console.log("C\u00F4ng ty: ".concat(this.company));
        console.log("S\u0110T: ".concat(this.phone));
    };
    return Employe;
}());
var emp = new Employe("Nguyễn Văn A", "Công ty ABC", "0123456789");
emp.printInfo();
