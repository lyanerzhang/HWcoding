// new Promise((resolve, reject) => {
//     reject("err")
//     resolve("success")
// }).then(res => {
//     console.log(res)
// }).catch(err => {
//     console.log(err)
// })

const PENDING = "pending"
const FULFILED = "fulfiled"
const REJECTED = "rejected"

class MyPromise {
    constructor(executor) {
        // new 的时候就会被执行
        try {
            executor(this.resolve, this.reject)
        } catch(err) {
            this.reject(err)
        }
    }
    // 初始化状态
    status = PENDING
    // 成功后的值
    value = null

    // 失败后的原因
    reason = null

    // 存储成功回调函数, 状态发生变化时调用
    onFulfilledCallbacks = []
    // 存储失败回调函数, 状态发生变化时调用
    onRejectedCallbacks = []
    
    // 状态更改后调用
    resolve = (value) => {
        // console.log("value", value)
        if (this.status === PENDING) {
            this.status = FULFILED
            this.value = value

            // this.onFulfilledCallback && this.onFulfilledCallback(value)
            // 将存储的then中的回调依次执行
            while(this.onFulfilledCallbacks.length) {
                this.onFulfilledCallbacks.shift()(value)
            }
        }
    }
    reject = (reason) => {
        if (this.status === PENDING) {
            this.status = REJECTED
            this.reason = reason

            // this.onRejectedCallback && this.onRejectedCallback(reason)
            while(this.onRejectedCallbacks.length) {
                this.onRejectedCallbacks.shift()(reason)
            }
        }
    }
    then(onFulfilled, onRejected) {
        // 处理参数可传可不传
        onFulfilled = typeof onFulfilled === "function" ? onFulfilled : value => value
        onRejected = typeof onRejected === "function" ? onRejected : reason => reason
        // then的链式调用，创建MyPromise并返回
        const promise2 = new MyPromise((resolve, reject) => { 
            // console.log("xxx", this.value, this.status)
            if (this.status === FULFILED) {

                // 创建微任务等待 promise2 完成初始化
                queueMicrotask(() => {
                    try {
                        // onFulfilled(this.value)
                        // console.log("this")
                        const x = onFulfilled(this.value)
                        // console.log("this")    
                        resolvePromise(promise2, x, resolve, reject)
                    } catch (error) {
                        reject(error)
                    }
                })
            } else if (this.status === REJECTED) {
                // onRejected(this.reason)
                queueMicrotask(() => {
                    try {
                        const x = onRejected(this.reason)  
                        resolvePromise(promise2, x, resolve, reject)
                    } catch (error) {
                        reject(error)
                    }
                })
            } else if (this.status === PENDING) {
                // console.log('sss', this.value)
                // 存储起来，等待执行成功失败函数再调用
                // this.onFulfilledCallbacks.push(onFulfilled)
                // this.onRejectedCallbacks.push(onRejected)
                this.onFulfilledCallbacks.push(() => {
                    queueMicrotask(() => {
                        try {
                            const x = onFulfilled(this.value)  
                            resolvePromise(promise2, x, resolve, reject)
                        } catch (error) {
                            reject(error)
                        }
                    })
                })
                this.onRejectedCallbacks.push(() => {
                    queueMicrotask(() => {
                        try {
                            const x = onRejected(this.reason)  
                            resolvePromise(promise2, x, resolve, reject)
                        } catch (error) {
                            reject(error)
                        }
                    })
                })
            }
        })
        return promise2
    }
    // resolve的静态调用
    static resolve (parameter) {
        if (parameter instanceof MyPromise) {
            return parameter
        }
        return new MyPromise(resolve => {
            resolve(parameter)
        })
    }
    //reject的静态调用
    static reject(reason) {
        return new MyPromise((resolve, reject) => {
            reject(reason)
        })
    }
}

const resolvePromise = (promise2, x, resolve, reject) => {
    // resolvePromise()
    // 如果返回的是自己，那么抛出错误
    if (x === promise2) {
        return reject(new TypeError('Chaining cycle detected for promise #<Promise>'))
    }
    if (x instanceof MyPromise) {
        console.log(11)
        x.then(resolve, reject)
    } else {
        // console.log(22)
        // 普通值
        resolve(x)
    }
}

const promise = new MyPromise((resolve, reject) => {
    // setTimeout(() => {
    //     resolve("success")
    // }, 1500)
    // reject("err")
    resolve("success")
})
// promise.then((res) => {
//     console.log(1)
//     console.log("res", res)
// }, (err) => {
//     console.log("err", err)
// })

// 测试参数可传可不传
promise.then().then().then((value) => console.log("success", value))

// 测试then的链式调用
function other () {
    return new MyPromise((resolve, reject) => {
        resolve("other")
    })
}
// promise.then((res) => {
//     console.log(2)
//     console.log("res", res)
//     return other()
// }).then(value => {
//     console.log(3)
//     console.log("resolve", value)
// })

// 测试then返回自己会报错

// const promise1 = new MyPromise((resolve, reject) => {
//     resolve(100)
// })
// const p1 = promise1.then(value => {
//     console.log("value", value)
//     return p1
// })
// p1.then(value => {
//     console.log(2)
//     console.log("resolve", value)
// }, reason => {
//     console.log(3)
//     console.log(reason.message)
// })

// 测试prmiseA
MyPromise.deferred = function () {
    var result = {};
    result.promise = new MyPromise(function (resolve, reject) {
      result.resolve = resolve;
      result.reject = reject;
    });
  
    return result;
}

module.exports = MyPromise