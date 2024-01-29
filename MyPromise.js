// new Promise((resolve, reject) => {
//     reject("err")
//     resolve("success")
// }).then(res => {
//     console.log(res)
// }).catch(err => {
//     console.log(err)
// })

// const { reject } = require("./JS/promise");

const PENDING = "pending"
const FULFILED = "fulfiled"
const REJECTED = "rejected"
class MyPromise {
    constructor(fn) {
        this.status = PENDING
        this.value = null
        this.reason = null
    
        this.fulfiledCallBacks = []
        this.rejectCallBacks = []
        try {
            fn(this.resolve, this.reject)
        } catch (error) {
            reject(error)
        }
    }

    // 成功时的回调函数
    resolve = (value) => {
        if (this.status === PENDING) {
            this.status = FULFILED
            this.value = value
        }
        console.log("resolve--------")
        while(this.fulfiledCallBacks.length) {
            this.fulfiledCallBacks.shift()(value)
        }
    }
    // 失败时的回调函数
    reject = (reason) => {
        if (this.status === PENDING) {
            this.status = REJECTED
            this.reason = reason
        }
        console.log("reject--------")
        while(this.rejectCallBacks.length) {
            this.rejectCallBacks.shift()(reason)
        }
    }

    // then调用，支持链式调用
    then(fulfiled, reject) {
        fulfiled = typeof fulfiled === "function" ? fulfiled : value => value
        reject = typeof reject === "function" ? reject : reason => reason
        const promise2 = new MyPromise((resolve, reject) => {
            if (this.status === FULFILED) {
                // fulfiled(this.value)
                queueMicrotask(() => {
                    try {
                        // 调用then 返回的结果
                        const x = fulfiled(this.value)
                        if (x === promise2) { // 返回的是自己本身
                            return reject(new TypeError('Chaining cycle detected for promise #<Promise>'))
                        }
                        if (x instanceof MyPromise) {// 返回的是MyPromise实例
                            x.then(resolve, reject)
                        } else { // 返回的是普通值
                            resolve(x)
                        }   
                    } catch (error) {
                        reject(error)
                    }
                })
            } else if (this.status === REJECTED) {
                // reject(this.reason)
            } else if (this.status === PENDING) {
                // this.fulfiledCallBacks.push(fulfiled)
                // this.rejectCallBacks.push(reject)
            }
        })
        return promise2
    }
}

const resolvePromise = () => {

}
const mypromise = new MyPromise((resolve, reject) => {
    setTimeout(() => {
        resolve(1)
    }, 0)
})
mypromise.then(res => {
    console.log("val1", res)
    return 222
}).then(res => {
    console.log("val2", res)
})


// 测试prmiseA
// MyPromise.deferred = function () {
//     var result = {};
//     result.promise = new MyPromise(function (resolve, reject) {
//       result.resolve = resolve;
//       result.reject = reject;
//     });
  
//     return result;
// }

// module.exports = MyPromise