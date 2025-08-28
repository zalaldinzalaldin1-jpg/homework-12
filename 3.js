class task3Universitet {
    constructor(name) {
        this.name = name;
        this.departments = [];
    }
    addDepartment(department) {
        this.departments.push(department);
        console.log(`bolim qoshildi: ${department}`);
    }
    removeDepartment(department) {
        const index = this.departments.indexOf(department);
        if (index !== -1) {
            this.departments.splice(index, 1);
            console.log(`bolim olib tashlandi: ${department}`);
        } else {
            console.log(`bolim topilmadi: ${department}`);
        }
    }
    showDepartments() {
        console.log(`${this.name} universitetdagi bolimlar:`);
        this.departments.forEach((dept, index) => {
            console.log(`${index + 1}. ${dept}`);
        });
    }
}

const myUniversity = new task3Universitet("Najot-Talim Universitet: ");

myUniversity.addDepartment("JavaScript");
myUniversity.addDepartment("pythin");
myUniversity.addDepartment("C");
myUniversity.addDepartment("JAVA");
myUniversity.addDepartment("C++");

myUniversity.removeDepartment("C++");
myUniversity.removeDepartment("C");

myUniversity.showDepartments();
