Promise.all = function(promises) {
    // 同步校验可迭代性
    if (typeof promises?.[Symbol.iterator] !== 'function') {
        throw new TypeError('Argument is not iterable');
    }

    return new Promise((resolve, reject) => {
        let result = []
        let count = 0
        if (!promises.length) {
            resolve([])
            return
        }
        for (let i = 0; i < promises.length; i++) {
            Promise.resolve(promises[i]).then(res => {
                result[i] = res
                count++
                if (promises.length === count) {
                    resolve(result)
                }
            }).catch(err => {
                reject(err)
            })
        }
    })
}

