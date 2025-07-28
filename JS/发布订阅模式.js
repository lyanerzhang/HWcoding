class PubSub {
    constructor() {
        // 订阅者列表
        this.subscribers = {}
    }
    subscribe(event, callback) {
        if (!this.subscribers[event]) {
            this.subscribers[event] = []
        }
        this.subscribers[event].push(callback)
    }
    unsubscribe(event, callback) {
        if (this.subscribers[event]) {
            this.subscribers[event] = this.subscribers[event].filter(item => item !== callback)
        }
    }
    publish(event, data) {
        if (this.subscribers[event]) {
            this.subscribers[event].forEach(item => item(data))
        }
    }
}

const pubsub = new PubSub()

// 订阅事件
const callback1 = (data) => {
    console.log('callback1', data)
}
const callback2 = (data) => {
    console.log('callback2', data)
}
pubsub.subscribe('event1', callback1)
pubsub.subscribe('event1', callback2)
// 发布事件
pubsub.publish('event1', 'hello')
// 取消订阅
pubsub.unsubscribe('event1', callback1)