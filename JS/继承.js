// 寄生组合式继承
function Father (name, age) {
    this.name = name;
    this.age = age;
}
Father.prototype.getName = function () {
    console.log(this.name)
}

function Child (name, age) {
    this.name = name;
    this.age = age;
    Father.call(this, name, age)
}

Child.prototype = Object.create(Father.prototype)
Child.prototype.constructor = Child