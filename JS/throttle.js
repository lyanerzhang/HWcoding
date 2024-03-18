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