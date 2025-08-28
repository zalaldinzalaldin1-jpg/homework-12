class Product {
  static productCount = 0;

  constructor(id, name, price) {
    this.id = id;
    this.name = name;
    this.price = price;

    Product.productCount++;
  }

  totalPrice() {
    return this.price;
  }
}

class CareProduct extends Product {
  constructor(id, name, price, warrantyPeriod) {
    super(id, name, price);
    this.warrantyPeriod = warrantyPeriod;
  }

  totalPrice() {
    let discount = 0;

    switch (this.warrantyPeriod) {
      case 5:
        discount = 0.10;
        break;
      case 4:
        discount = 0.20;
        break;
      case 3:
        discount = 0.30;
        break;
      case 2:
        discount = 0.40;
        break;
      case 1:
        discount = 0.50;
        break;
      default:
        discount = 0;
    }

    return this.price * (1 - discount);
  }
}

const p1 = new Product(1, "telefon", 1000);
const cp1 = new CareProduct(2, "kompiuter", 2000, 3);
const cp2 = new CareProduct(3, "dazmol", 1500, 1);

console.log(`${p1.name} narxi: $${p1.totalPrice()}`);
console.log(`${cp1.name} (kafolat: ${cp1.warrantyPeriod} kun) narhi: $${cp1.totalPrice()}`);
console.log(`${cp2.name} (kafolat: ${cp2.warrantyPeriod} kun) narhi: $${cp2.totalPrice()}`);
console.log(`umumiy mahsulotlar soni: ${Product.productCount}`);
