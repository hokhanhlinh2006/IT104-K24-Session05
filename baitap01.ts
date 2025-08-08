class Vehicle {
    name: string;
    year: number;
    company: string;

    constructor(name: string, year: number, company: string) {
        this.name = name;
        this.year = year;
        this.company = company;
    }

    displayInfo(): void {
        console.log(`Tên: ${this.name}`);
        console.log(`Năm sản xuất: ${this.year}`);
        console.log(`Hãng: ${this.company}`);
        console.log('----------------------');
    }
}

let car1 = new Vehicle("Camry", 2022, "Toyota");
let car2 = new Vehicle("Civic", 2023, "Honda");

car1.displayInfo();
car2.displayInfo();
