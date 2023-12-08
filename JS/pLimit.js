// 限制并发请求个数
const pLimit = (concurrency) => {
    let queue = []
    let activeCount = 0

    const next = () => {
        activeCount--
        if (queue.length > 0) {
            queue.shift()()            
        }
    }
    const run = async (fn, resolve, ...args) => {
        activeCount++
        const result = await fn(...args)
        resolve(result)
        next()
    }
    // 
    const enqueue = (fn, resolve, ...args) => {
        queue.push(run.bind(null, fn, resolve, ...args))
        const task = async () => {
            if (queue.length > 0 && activeCount < concurrency) {
                queue.shift()()
            }
        }
        task()
    }
    const genrator = (fn, ...args) => {
        return new Promise((resolve, reject) => {
            enqueue(fn, resolve, ...args)
        })
    }
    return genrator
}

const limit = pLimit(2)
const request = (value, delay) => {
    return new Promise((resolve, reject) => {
        // 如何证明并发了两个：先打印了aa,bb, 过了 1s 后，打印了 cc，dd，又过了 1s 打印了 ee
        console.log("value---", value)
        setTimeout(() => {
            resolve(value)
        }, delay)
    })
}
let featchUrls = [
    limit(() => request("aa", 300)),
    limit(() => request("bb", 1000)),
    limit(() => request("cc", 1000)),
    limit(() => request("dd", 1000)),
    limit(() => request("ee", 1000)),
    limit(() => request("ff", 1000)),
    limit(() => request("ee", 1000))
]

Promise.all(featchUrls).then((res) => {
    console.log("res", res)
})