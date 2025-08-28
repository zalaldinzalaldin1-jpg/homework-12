class task2Point {
  constructor(x, y) {
    this.x = x;
    this.y = y;
  }

  static distance(p1, p2) {
    let dx = p1.x - p2.x;
    let dy = p1.y - p2.y;
    return Math.sqrt(dx * dx + dy * dy);
  }
}
let p1 = new task2Point(5, 5);
let p2 = new task2Point(9, 8);
console.log(task2Point.distance(p1, p2));  
