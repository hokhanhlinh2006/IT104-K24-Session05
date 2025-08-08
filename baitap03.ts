class Employe {
    public name: string;       
    protected company: string;  
    private phone: string;    

    constructor(name: string, company: string, phone: string) {
        this.name = name;
        this.company = company;
        this.phone = phone;
    }

    public printInfo(): void {
        console.log(`Tên: ${this.name}`);
        console.log(`Công ty: ${this.company}`);
        console.log(`SĐT: ${this.phone}`);
    }
}

let emp = new Employe("Nguyễn Văn A", "Công ty ABC", "0123456789");

emp.printInfo();
