/*
    无论promise成功还是失败，都会等待所有promise完成
*/
Promise.allSettled = function(promises) {
    if (typeof promises?.[Symbol.iterator] !== 'function') {
        throw new TypeError('Argument is not iterable');
    }
    return new Promise((resolve, reject) => {
        let result = []
        let count = 0 // 已完成计数器
        let index = 0 // 当前遍历的索引
        if (!promises.length) {
            resolve([])
            return
        }
        for (let pro of promises) {
            const currentIndex = index++; // 记录当前索引（闭包保存）
            Promise.resolve(pro).then(res => {
                result[currentIndex] = {status: 'fulfilled', value: res}
            }).catch(err => {
                result[currentIndex] = {status: 'rejected', reason: err}
            }).finally(() => {
                count++
                // 6. 检查是否全部完成
                if (count === index) { // index已自增到总数量
                    resolve(result)
                }
            })
        }
    })
}