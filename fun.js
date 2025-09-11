const obj = {
  a: '1',
  b: '2',
  *[Symbol.iterator]() {
    let keys = Object.keys(this)
    for (let i = 0; i < keys.length; i++) {
      yield this[keys[i]]
    }
  }
}
// function* iteratorObj(obj) {
//   let keys = Object.keys(obj)
//   for (let i = 0; i < keys.length; i++) {
//     yield [keys[i], obj[keys[i]]]
//   }
// }
// iteratorObj(obj)
const [a, b] = obj
console.log(a, b)

Promise.resolve().then(() => {
  console.log(0)
  return Promise.resolve(4)
}).then((res) => {
  console.log(res)
})
/* 等同于
Promise.resolve().then(() => {
  console.log(0)
  return Promise.resolve(4)
})
  .then()
  .then()
  .then((res) => {
  console.log(res)
})
 */

Promise.resolve().then(() => {
  console.log(1)
}).then(() => {
  console.log(2)
}).then(() => {
  console.log(3)
}).then(() => {
  console.log(5)
}).then(() =>{
  console.log(6)
})