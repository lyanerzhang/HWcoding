function myNew(fn, ...args) {
    if (typeof fn !== 'function') {
        throw new TypeError('fn is not a function')
    }
    let obj = Object.create(fn.prototype) //通过new创建出来的实例对象
    // 执行fn，看是否返回了指定的对象
    let result = fn.apply(obj, args)
    // 如果返回了指定的对象，则返回指定的对象，否则返回创建出来的实例对象
    return result instanceof Object ? result : obj
}

function Father () {

}
const f1 = new Father()



function mynew(fn, ...args) {
    let obj = Object.create(fn.prototype)
    let res = fn.apply(obj, args)
    return res instanceof Object ? res : obj
}