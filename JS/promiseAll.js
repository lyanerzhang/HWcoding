Promise.all = (promises) => {
    // 结果数组
    let result_arr = []
    let count = 0
    return new Promise((resolve, reject) => {
        promises.forEach((item, i) => {
            Promise.resolve(item).then(res => {
                // result_arr.push(res)
                // 保证与传入数组顺序一致
                result_arr[i] = res
                count += 1
                if (count === promises.length) {
                    resolve(result_arr)
                }
            }).catch(reject)
        });
    }) 
}