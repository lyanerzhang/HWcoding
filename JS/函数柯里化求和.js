const add = (...args) => {
    // 存储上次的和
    const res = args.reduce((sum, cur) => sum += cur)
    const add_ = (...b) => add(res, ...b)
    add_.toString = function () {
        return res
    }
    return add_
}

console.log(+add(1)(2)(3));
console.log(+add(1, 2, 3)(4));