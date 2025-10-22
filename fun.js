Promise.all = function (promises) {
    return new Promise((resolve, reject) => {
        if (!promises.length) {
            resolve([])
            return
        }
        let count = 0
        let result = []
        for (let i = 0; i < promises.length; i++) {
            Promise.resolve(promises[i]).then(res => {
                result[i] = res
                count++
                if (count === promises.length) {
                    resolve(result)
                }
            }).catch(err => {
                reject(err)
            })
        }
    })
}