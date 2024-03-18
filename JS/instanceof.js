function MyInstanceof (A, B) {
    let left = A.__proto__
    while(left) {
        if (left === B.prototype) {
            return true
        }
        left = left.__proto__
    }
    return false
}