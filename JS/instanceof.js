/**
 * instanceof 操作符的原理实现
 * 
 * instanceof 的原理：
 * 1. 获取对象的原型链（通过 __proto__ 或 Object.getPrototypeOf）
 * 2. 沿着原型链向上查找
 * 3. 检查原型链中是否存在构造函数的 prototype 属性
 * 4. 如果找到匹配的 prototype，返回 true；遍历完整个原型链都没找到，返回 false
 * 
 * @param {Object} obj - 要检查的对象
 * @param {Function} constructor - 构造函数
 * @returns {boolean} 如果 obj 是 constructor 的实例，返回 true，否则返回 false
 */
function MyInstanceof(obj, constructor) {
  // 边界情况处理
  // 1. obj 必须是对象类型（null 和 undefined 不是对象）
  if (obj === null || obj === undefined) {
    return false;
  }
  
  // 2. constructor 必须是一个函数（构造函数）
  if (typeof constructor !== 'function') {
    throw new TypeError('Right-hand side of instanceof is not callable');
  }
  
  // 获取对象的原型链
  // 使用 Object.getPrototypeOf 比 __proto__ 更标准（ES5+）
  // __proto__ 是浏览器实现的非标准属性，虽然广泛支持，但不推荐使用
  let proto = Object.getPrototypeOf(obj);
  
  // 沿着原型链向上查找
  while (proto !== null) {
    // 检查当前原型是否等于构造函数的 prototype
    // 对象的内置属性指向其构造函数的原型对象
    if (proto === constructor.prototype) {
      return true;
    }
    // 继续向上查找原型链
    proto = Object.getPrototypeOf(proto);
  }
  
  // 遍历完整个原型链都没找到，返回 false
  return false;
}

// ========== 测试示例 ==========

// 示例 1: 基本用法
function Person(name) {
  this.name = name;
}
const person = new Person('Alice');
console.log('示例1:');
console.log('MyInstanceof(person, Person):', MyInstanceof(person, Person)); // true
console.log('person instanceof Person:', person instanceof Person); // true

// 示例 2: 继承关系
function Student(name, grade) {
  Person.call(this, name);
  this.grade = grade;
}
Student.prototype = Object.create(Person.prototype);
Student.prototype.constructor = Student;

const student = new Student('Bob', 10);
console.log('\n示例2:');
console.log('MyInstanceof(student, Student):', MyInstanceof(student, Student)); // true
console.log('MyInstanceof(student, Person):', MyInstanceof(student, Person)); // true (继承)
console.log('student instanceof Student:', student instanceof Student); // true
console.log('student instanceof Person:', student instanceof Person); // true

// 示例 3: 数组和对象
const arr = [1, 2, 3];
console.log('\n示例3:');
console.log('MyInstanceof(arr, Array):', MyInstanceof(arr, Array)); // true
console.log('MyInstanceof(arr, Object):', MyInstanceof(arr, Object)); // true
console.log('arr instanceof Array:', arr instanceof Array); // true
console.log('arr instanceof Object:', arr instanceof Object); // true

// 示例 4: 原始值
console.log('\n示例4:');
console.log('MyInstanceof(123, Number):', MyInstanceof(123, Number)); // false (原始值不是对象)
console.log('MyInstanceof(new Number(123), Number):', MyInstanceof(new Number(123), Number)); // true

// 示例 5: null 和 undefined
console.log('\n示例5:');
console.log('MyInstanceof(null, Object):', MyInstanceof(null, Object)); // false
console.log('MyInstanceof(undefined, Object):', MyInstanceof(undefined, Object)); // false

// 示例 6: 原型链查找过程演示
console.log('\n示例6: 原型链查找过程');
function Animal() {}
function Dog() {}
Dog.prototype = Object.create(Animal.prototype);
const dog = new Dog();

console.log('dog 的原型链:');
let current = dog;
let level = 0;
while (current) {
  console.log(`  第${level}层:`, current.constructor.name || 'Object');
  current = Object.getPrototypeOf(current);
  level++;
  if (level > 10) break; // 防止无限循环
}

console.log('MyInstanceof(dog, Dog):', MyInstanceof(dog, Dog)); // true
console.log('MyInstanceof(dog, Animal):', MyInstanceof(dog, Animal)); // true
console.log('MyInstanceof(dog, Object):', MyInstanceof(dog, Object)); // true
