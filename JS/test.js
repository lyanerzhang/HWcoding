function Parent(name) {
  this.name = name
}
Parent.prototype.getName = function() {
  console.log("this.name")
}
function Child(name) {
  this.name = name
  Parent.call(this, name)
}
Child.prototype = Object.create(Parent.prototype)
Child.prototype.constructor = Child


Promise.resolve = (param) => {
  if (param instanceof Promise) return param
  return new Promise((resove, reject) => {
    if (param && param.then && typeof param.then === "function") {
      param.then(resolve, reject)
    } else {
      resolve(param)
    }
  })
}

Promise.reject = (reason) => {
  return new Promise(resolve, reject) => {
    reject(reason)
  }
}

Promise.prototype.finally = (callback) => {
  return this.then((data) => {
    return Promise.resolve(callback()).then(() => data)
  }, error => {
    return Promise.resolve(callback()).then(() => {
      throw error
    })
  })
}


Promise.prototype.all = (promises) => {
  return new Promise((resolve, reject) => {
    let result = []
    let count = 0
    promises.forEach((i, index) => {
      Promise.resolve(i).then(res => {
        result[i] = res
        count++
        if (result.length === count) {
          resolve(result)
        }
      }).catch(err => {
        reject(err)
      })
    }) 
  })
}


Promise.prototype.allSettled = (promises) => {
  if (Array.isArray(promises)) {
    throw new TypeError("is not a array")
  }
  return new Promise((resolve, reject) => {
    if(!promises.length) {
      resolve([])
      return
    }
    let result = new Array(promises.length)
    let count = 0
    for (let i = 0; i < promises.length; i++) {
      Promise.resolve(promises[i]).then(value => {
        result[i] = {status: 'fulfilled', value}
      }).catch(reason => {
        result[i] = {status: 'rejected', reason}
      }).finally(res => {
        count++
        if (result.length === count) {
          resolve(result)
        }
      })
    }
  })
}
// 查找字符串中出现最多的字符和个数

