// 寄生组合式继承
// function Father (name, age) {
//     this.name = name;
//     this.age = age;
// }
// Father.prototype.getName = function () {
//     console.log(this.name)
// }

// function Child (name, age) {
//     this.name = name;
//     this.age = age;
//     Father.call(this, name, age)
// }

// Child.prototype = Object.create(Father.prototype)
// Child.prototype.constructor = Child

// 组合式继承（原型链继承+构造函数继承）
function Parent(name) {
  this.name = name;
}
Parent.prototype.getName = function () {
  console.log(this.name);
};

function Child(name) {
  Parent.call(this, name);
}
Child.prototype = new Parent();
