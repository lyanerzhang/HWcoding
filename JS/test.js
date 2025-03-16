function sum(...args) {
  let total = 0
  total = args.reduce((sum, cur) => sum + cur, 0)
  function innerSum(...innerArgs) {
    total += innerArgs.reduce((sum, cur) => sum + cur, 0)
    return innerSum
  }
  innerSum.toString = function () {
    return total
  }
  return innerSum
}
// console.log(+sum(1))
// console.log(+sum(1,2))
// console.log(+sum(1,2)(3))
// console.log(+sum(1,2)(3)(4)(5,6,7))


function myInstanceof(left, right) {
  if (typeof left !== 'object' || left === null) {
    return false
  }
  let proto = Object.getPrototypeOf(left)
  while (true) {
    if (proto === null) {
      return false
    }
    if (proto === right.prototype) {
      return true
    } else {
      proto = Object.getPrototypeOf(proto)
    }
  }
}


const parent = {
  name: 'zhangsan',
  age: 18
}
const proxy = new Proxy(parent, {
  get(target, key, receiver) {
    console.log(receiver === proxy)
    return target[key]
  }
})
console.log(proxy.name)