const add = (...a) => {
    let res = a.reduce((pre, cur) => pre + cur);
    const add_ = (...b) => add(res, ...b);
    // 因为每次返回的都是add_，因此要给它绑toString方法
    add_.toString = () => {
      return res;
    };
    return add_;
};

console.log(+add(1)(2)(3));
console.log(+add(1, 2, 3)(4));
// const addCurry = function (a) {
//     return function (b) {
//         return function (c) {
//             return a + b + c;
//         }
//     }
// };

// console.log(addCurry(1)(2)(3))
// const curry = function (fn, ...a) {
//     console.log(a, fn.length)
//     // 实参数量大于等于形参数量吗？
//     return a.length >= fn.length ?
//         // 如果大于返回执行结果
//         fn(...a) :
//         // 反之继续柯里化，递归，并将上一次的参数以及下次的参数继续传递下去
//         (...b) => curry(fn, ...a, ...b);
// };
// const add = (a, b, c) => a + b + c;
// // 将add加工成柯里化函数
// const addCurry = curry(add);
// console.log(addCurry(1, 2, 3));// 6
// console.log(addCurry(1)(2)(3));// 6
// console.log(addCurry(1, 2)(3));// 6
// console.log(addCurry(1)(2, 3));// 6