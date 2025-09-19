Function.prototype.myBind = function(context = window, ...args) {
    let self = this; //调用myBind的函数
    // 返回的函数，可以当做普通函数调用，即window调用；也可以当做构造函数调用，即new调用
    let fBound = function (...innerArgs) {
        self.apply(
            this instanceof fBound ? this : context, // 此时的this在fBound被调用时决定。
            // 作为普通函数调用时，this指向window；作为构造函数调用时，this指向new出来的实例对象
            args.concat(innerArgs)
        )
    }
    // 当做构造函数调用时，保证new出来的实例对象可以连接到原函数的原型链
    fBound.prototype = Object.create(this.prototype)
    // 最终返回函数
    return fBound;
}

































Function.prototype.myBind = function(context = window, ...args) {
    let self = this
    let fBound = function(...innerArgs) {
        self.apply(
            this instanceof fBound ? this : context,
            args.concat(innerArgs)
        )
    }
    fBound.prototype = Object.create(this.prototype)
    return fBound
}