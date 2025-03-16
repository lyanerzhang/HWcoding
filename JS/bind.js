Function.prototype.MYbind = function (context) {
    // self: 调用bind的函数 - person
    var self = this;
    // args: 调用bind的函数 - person 传入的参数
    var args = Array.prototype.slice.call(arguments, 1);
    var fBound = function () {
        var restArgs = [...arguments]
        /*
            支持最终返回的函数再次传入参数

        */
        return self.apply(this instanceof fBound ? this : context, args.concat(restArgs));
    };
    fBound.prototype = Object.create(self.prototype);
    // 继承原型
    // var fn = function () {}
    // fn.prototype = this.prototype;
    // fBound.prototype = new fn();
    // 最终返回一个 函数
    return fBound
};

var name = 'Jack';
var Yve = {
    name: 'Yvette'
};
function person(age, job, gender) {
    this.work = '福报'; // 实例属性
    console.log(this.name, age, job, gender);
}
person.prototype.clockIn = function () {
    console.log(996);
}
var bindYve = person.MYbind(Yve, 22, 'engineer');
var obj = new bindYve('female');
obj.work; // 福报
obj.clockIn(); // 996


let a = {
    name: "a"
}
let b = {
    name: "b"
}
function fn() {
    console.log(this.name);
}

fn.MYbind(b).MYbind(a)();

function TestNew() {
    console.log("this", this)
    // return 1
}

const newTest = new TestNew()