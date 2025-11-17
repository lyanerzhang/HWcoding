const { resolve } = require("./JS/promise")

const PENDING = "pending"
const FULFILED = "fulfiled"
const REJECTED = "rejected"
class MyPromise {
  constructor(excutor) {
    this.status = PENDING
    this.value = null // 成功后的结果
    this.reason = null // 失败后的结果
    this.fulfiledCallbacks = []
    this.rejectedCallbacks = []
    const resolve = (value) => {
      if (this.status === PENDING) {
        this.value = value
        this.status = FULFILED
        this.fulfiledCallbacks.forEach(fn => fn());
      }
    }
    const rejected = (reason) => {
      if (this.status === PENDING) {
        this.reason = reason
        this.status = REJECTED
        this.rejectedCallbacks.forEach(fn => fn())
      }
    }
    try {
      excutor(resolve, rejected)
    } catch (error) {
      rejected(error)
    }
  }
  then(onFulfiled, onRejected) {
    onFulfiled = typeof onFulfiled === "function" ? onFulfiled : (value) => value
    onRejected = typeof onRejected === "function" ? onRejected : (reason) => { throw reason }
    const promise2 = new MyPromise((resolve, reject) => {
      const handleFulfiled = () => {
        queueMicrotask(() => {
          try {
            const x = onFulfiled(this.value)
            this.resolvePromise(promise2, x, resolve, reject)           
          } catch (error) {
            onRejected(error)
          }
        })
      }
      const handleRejected = () => {
        queueMicrotask(() => {
          try {
            const x = onRejected(this.reason)
            this.resolvePromise(promise2, x, resolve, reject)
          } catch (error) {
            onRejected(error)
          }
        })
      }
      if (this.status === FULFILLED) {
        handleFulfiled()
      } else if (this.status === REJECTED) {
        handleRejected()
      } else if (this.status === PENDING){
        this.fulfiledCallbacks.push(handleFulfiled)
        this.rejectedCallbacks.push(handleRejected)
      }
    })
    return promise2
  }
  resolvePromise(promise2, x, resolve, reject) {
    if (promise2 === x) {
      return reject("Chaining cycle detected for promise")
    }
    if (x instanceof MyPromise) {
      x.then(resolve, reject)
    } else {
      resolve(x)
    }
  }
}