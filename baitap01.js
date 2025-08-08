var Vehicle = /** @class */ (function () {
    function Vehicle(name, year, company) {
        this.name = name;
        this.year = year;
        this.company = company;
    }
    Vehicle.prototype.displayInfo = function () {
        console.log("T\u00EAn: ".concat(this.name));
        console.log("N\u0103m s\u1EA3n xu\u1EA5t: ".concat(this.year));
        console.log("H\u00E3ng: ".concat(this.company));
        console.log('----------------------');
    };
    return Vehicle;
}());
var car1 = new Vehicle("Camry", 2022, "Toyota");
var car2 = new Vehicle("Civic", 2023, "Honda");
car1.displayInfo();
car2.displayInfo();
