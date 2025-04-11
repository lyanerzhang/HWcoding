const Singleton = (function () {
    let instance;
    function creatInstance() {
        let obj = new Object({name: 'Singleton'})
        return obj
    }
    return {
        getInstance() {
            if (!instance) {
                instance = creatInstance()
            }
            return instance
        }
    }
})()

// 使用
// const instance1 = Singleton.getInstance();
// const instance2 = Singleton.getInstance();
// console.log(instance1 === instance2); // true


// 通过静态方法实现
class Toast{
    show() {
        console.log('show')
    }
    static getInstance() {
        if (!Toast.instance) {
            Toast.instance = new Toast()
        }
        return Toast.instance
    }
}

const toast1 = Toast.getInstance()
const toast2 = Toast.getInstance()
console.log(toast1 === toast2)