// 利用toString结束函数调用 返回结果
const add1 = (...args) => {
    // 存储上次的和
    const res = args.reduce((sum, cur) => sum += cur)
    const add_ = (...b) => add1(res, ...b)
    add_.toString = function () {
        return res
    }
    return add_
}

// console.log(+add1(1)(2)(3));
// console.log(+add1(1, 2, 3)(4));

// 参数为空时，返回调用结果
const add2 = (...args) => {
    // 存储上次的和
    const res = args.reduce((sum, cur) => sum += cur)
    const add_ = (...b) => {
        return b.length ? add2(res, ...b) : res
    }
    return add_
}

// console.log(add2(1)(2)(3)());
// console.log(add2(1, 2, 3)(4)());
// console.log(add2(1, 2, 3)());