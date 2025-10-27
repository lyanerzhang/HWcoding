function lodashGet(obj, path, defaultValue) {
    const keys = Array.isArray(path) ? path : path.replace(/\[(\d+)\]/g, '.$1').split('.')
    console.log("keys", keys)
    let result = obj
    for (let key of keys) {
        result = result[key]
    }
    return result
}
let obj = {
  "user": {
    "name": "张三",
    "age": 28,
    "address": {
      "city": "北京",
      "street": "朝阳路123号"
    }
  },
  "posts": [
    {
      "id": 1,
      "title": "JavaScript 教程",
      "tags": [
        "编程",
        "前端"
      ]
    },
    {
      "id": 2,
      "title": "CSS 技巧",
      "tags": [
        "设计",
        "前端"
      ]
    }
  ],
  "settings": {
    "notifications": true
  }
}
// console.log(lodashGet(obj, 'user.address.street'))
// console.log(lodashGet(obj, 'posts[0].title'))

function lodashSet(obj, path, value) {
    const keys = Array.isArray(path) ? path : path.replace(/\[(\d+)\]/g, '.$1').split('.')
    let current = obj
    for (let i = 0; i < keys.length - 1; i++) {
        const key = keys[i]
        if (!current.hasOwnProperty(key) || typeof current[key] !== 'object') {
            const nextKey = keys[i+1]
            current[key] = /^\d+$/.test(nextKey) ? [] : {}
        }
        current = current[key]
    }
    const finalKey = keys[keys.length - 1]
    current[finalKey] = value
    return obj
}
console.log(lodashSet(obj, 'user.address.street', '赤峰街道'))