// 规定时间内，只执行一次,忽略后面的函数调用
function throttle(wait=50, fn) {
    let timer = null
    return function(...args) {
        if (!timer) {
            timer = setTimeout(() => {
                fn(...args)
                clearTimeout(timer)
            }, wait)
        }
    }
}

function throttle1 (wait = 60, fn) {
    let lastTime = 0
    return function(...args) {
        let now = +new Date()
        if (now - lastTime > wait) {
            lastTime = now
            fn.apply(this, args)
        }
    }
}
let last = new Date()
console.log('+++', last)
setTimeout(() => {
    console.log('-----', new Date())
    console.log(new Date() - last)
}, 1000)