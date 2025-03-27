Function.prototype.myCall = function(context = window, ...args) {
    if (typeof context !== "object") {
        context = new Object(context)
    }

    let fnKey = Symbol()
    context[fnKey] = this // 即当前要执行的函数

    let result = context[fnKey](...args) // 让context去执行该当前函数

    delete context[fnKey]

    return result
}