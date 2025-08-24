// 广播通信，当一个对象状态改变时，可以通知依赖他的其他对象进行更新
class Subject {
    constructor() {
        // 观察者
        this.observers = []
    }
    addObserver(observer) {
        this.observers.push(observer)
    }
    removeObserver(observer) {
        this.observers = this.observers.filter(item => item !== observer)
    }
    notify() {
        this.observers.forEach(item => item.update())
    }
}
class Observer {
    update() {
        console.log("update msg")
    }
}

const subject = new Subject()
const observer1 = new Observer()
const observer2 = new Observer()


// subject.addObserver(observer1)
// subject.addObserver(observer2)
// subject.notify()

const sumArray = (...args) => {
    console.log("arg", args)
}
sumArray(1,2,3)

foo(); // "Hello"
function foo() {
  console.log("Hello");
  let a = "xx"
  console.log(a)
}