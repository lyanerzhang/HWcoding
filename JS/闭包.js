function foo () {
    let i = 0;
    return function () {
        i++
        console.log(i)
    }
}
let f1 = foo()
f1()
f1()
f1()