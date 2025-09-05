function promiseall(promises) {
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
        if (count === promises.length) {
          resolve(result)
        }
      }).catch(err => {
        reject(err)
      })
    }
  })
}

function promiserace(promises) {
  return new Promise((resolve, reject) => {
    for (let i = 0; i < promises.length; i++) {
      Promise.resolve(promises[i]).then(res => {
        resolve(res)
      }).catch(err => {
        reject(err)
      })
    }
  })
}

