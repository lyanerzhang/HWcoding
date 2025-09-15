// let product = {price: 10, quantity: 2}
const targetMap = new WeakMap()
let activeEffect = null // 保存当前运行的 effect 函数
const track = (target, key) => {
  if (activeEffect) {
    let depsMap = targetMap.get(target)
    if (!depsMap) {
      targetMap.set(target, (depsMap = new Map()))
    }
    let dep = depsMap.get(key)
    if (!dep) {
      depsMap.set(key, (dep = new Set()))
    }
    // 手动添加副作用函数
    // dep.add(effect)
    // 自动添加正在执行的副作用函数
    dep.add(activeEffect)
  }
}

const trigger = (target, key) => {
  const depsMap = targetMap.get(target)
  if (!depsMap) {
    return
  }
  let dep = depsMap.get(key)
  if (dep) {
    dep.forEach(effect => {
      effect()
    });
  }
}

// track(product, "price")
function reactive(target) {
  return new Proxy(target, {
    get(target, key, recevier) {
      console.log('正在读取的数据：',key);
      const result = Reflect.get(target, key, recevier)
      track(target, key)
      return result
    },
    set(target, key, value, recevier) {
      console.log('正在修改的数据：', key, ',值为：', value);
      const oldValue = target[key]
      const result = Reflect.set(target, key, value, recevier)
      if (result !== oldValue) {
        trigger(target, key)
      }
      return result
    }
  })
}
let product = reactive({price: 10, quantity: 2});
// const effect = () => { total = product.price * product.quantity} 
// effect();
let total = 0, salePrice = 0;
const effect = eff => {
  activeEffect = eff
  activeEffect()
  activeEffect = null
}
effect(() => { total = product.price * product.quantity})
effect(() => { salePrice = product.price * 0.9})
console.log(total, salePrice);  // 20 9
product.quantity = 5;
console.log(total, salePrice);  // 50 9
product.price = 20;
console.log(total, salePrice);  // 100 18