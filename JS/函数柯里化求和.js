
// 通用柯里化
function curry(fn, args) {
    let length = fn.length;
    console.log('length', fn.length)
    let fargs = args || []
    let newArgs = []
    return function() {
        newArgs = fargs.concat(Array.prototype.slice.call(arguments))
        if (newArgs.length < length) {
            return curry.call(null, fn, newArgs)
        } else {
            return fn.apply(this, newArgs)
        }
    }
}

// 测试
function multiFn(a, b) {
    return a * b;
}
  
var multi = curry(multiFn);
  
//   console.log(multi(2)(3)(4));
//   console.log(multi(2,3,4));
//   console.log(multi(2)(3,4));
//   console.log(multi(2,3)(4))


function add(...args) {
    // 内部声明函数，利用闭包的特性保存并收集所有的参数值
    let fn = function(...newArgs) {
        // 确保每次调用都返回一个新的函数
        return add.apply(null, args.concat(newArgs))
        // return add(...args.concat(newArgs))
    }
    // 利用tostring隐式转换的特性，当最后执行隐式转换，并计算最终的返回值
    fn.toString = function() {
        return args.reduce((total, cur) => total + cur)
    }
    return fn
}
console.log(+add(1,2,3,4)(5)); 			// 15
console.log(add(1)(2).toString());  	// 3
console.log(add(1)(2)(3).toString());// 6
console.log(add(1)(2, 3).toString()); // 6
console.log(add(1, 2)(3).toString()); // 6
console.log(add(1, 2, 3).toString()); // 6