/**
 * 寄生组合式继承（Parasitic Combination Inheritance）
 * 
 * 这是目前最理想的继承方式，结合了：
 * 1. 构造函数继承（借用构造函数）：继承父类的实例属性
 * 2. 原型链继承（通过 Object.create）：继承父类的方法
 * 
 * 优点：
 * - 只调用一次父类构造函数，避免在子类原型上创建不必要的属性
 * - 原型链保持不变，能正常使用 instanceof 和 isPrototypeOf
 * - 避免了组合式继承中调用两次父类构造函数的问题
 */

// ========== 寄生组合式继承实现 ==========
function Father(name, age) {
  this.name = name;
  this.age = age;
}
Father.prototype.getName = function () {
  console.log(this.name);
};
Father.prototype.getAge = function () {
  console.log(this.age);
};

function Child(name, age, grade) {
  // 1. 借用构造函数：继承父类的实例属性
  // 这样每个子类实例都有自己的 name 和 age 属性
  Father.call(this, name, age);
  
  // 2. 添加子类特有的属性
  this.grade = grade;
}

// 3. 使用 Object.create 创建父类原型的副本，避免调用父类构造函数
// Object.create(Father.prototype) 创建一个新对象，其 __proto__ 指向 Father.prototype
// 这样既继承了父类的方法，又不会在子类原型上创建父类的实例属性
Child.prototype = Object.create(Father.prototype);

// 4. 修正 constructor 指向，确保 constructor 指向正确的构造函数
// 因为 Object.create 创建的对象没有 constructor 属性，会沿着原型链找到 Father.prototype.constructor
Child.prototype.constructor = Child;

// 5. 添加子类特有的方法
Child.prototype.getGrade = function () {
  console.log(this.grade);
};

// ========== 测试示例 ==========
console.log('=== 寄生组合式继承测试 ===\n');

const child = new Child('Alice', 18, 10);
console.log('child 实例:', child);
console.log('child.name:', child.name); // Alice
console.log('child.age:', child.age);   // 18
console.log('child.grade:', child.grade); // 10

// 测试方法继承
child.getName();  // Alice
child.getAge();   // 18
child.getGrade(); // 10

// 测试 instanceof
console.log('\ninstanceof 测试:');
console.log('child instanceof Child:', child instanceof Child);   // true
console.log('child instanceof Father:', child instanceof Father); // true
console.log('child instanceof Object:', child instanceof Object); // true

// 测试原型链
console.log('\n原型链检查:');
console.log('Child.prototype.constructor === Child:', Child.prototype.constructor === Child); // true
console.log('child.__proto__ === Child.prototype:', child.__proto__ === Child.prototype);     // true
console.log('Child.prototype.__proto__ === Father.prototype:', Child.prototype.__proto__ === Father.prototype); // true

// 验证不会重复创建父类实例属性
console.log('\n验证子类原型上没有父类实例属性:');
console.log('Child.prototype 的属性:', Object.keys(Child.prototype)); // ['constructor', 'getGrade']
console.log('Child.prototype 没有 name 和 age:', !Child.prototype.hasOwnProperty('name')); // true

// ========== 对比：组合式继承的问题 ==========
console.log('\n\n=== 对比：组合式继承的问题 ===\n');

// 组合式继承（有问题的版本）
function Parent(name) {
  this.name = name;
  this.colors = ['red', 'blue'];
}
Parent.prototype.getName = function () {
  console.log(this.name);
};

function Child1(name) {
  Parent.call(this, name); // 第一次调用父类构造函数
}
Child1.prototype = new Parent(); // 第二次调用父类构造函数（问题所在！）
// 这会在 Child1.prototype 上创建不必要的 name 和 colors 属性

const child1 = new Child1('Bob');
console.log('组合式继承 - Child1.prototype 上的属性:', Object.keys(Child1.prototype));
// 输出: ['name', 'colors'] - 这些属性是不必要的！

// 寄生组合式继承（优化版本）
function Child2(name) {
  Parent.call(this, name); // 只调用一次父类构造函数
}
Child2.prototype = Object.create(Parent.prototype); // 不调用父类构造函数，只继承原型
Child2.prototype.constructor = Child2;

const child2 = new Child2('Charlie');
console.log('寄生组合式继承 - Child2.prototype 上的属性:', Object.keys(Child2.prototype));
// 输出: ['constructor'] - 干净的原型！
