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

// Promise.resolve().then(() => {
//   console.log(0)
//   return Promise.resolve(4)
// }).then((res) => {
//   console.log(res)
// })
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

// Promise.resolve().then(() => {
//   console.log(1)
// }).then(() => {
//   console.log(2)
// }).then(() => {
//   console.log(3)
// }).then(() => {
//   console.log(5)
// }).then(() =>{
//   console.log(6)
// })

function getPerceivedLength(str) {
  // 使用Array.from()和String.prototype.codePointAt()的回调函数来迭代字符串
  // codePointAt()的第二个参数用于指示是否考虑整个字符（对于多码点字符）
  // 但由于Array.from()调用codePointAt()时默认传递索引，我们不需要显式设置第二个参数
  // 直接获取所有码点，并计算其数量
  return Array.from(str, function(c) {
    console.log(c)
    return c.codePointAt(0)
  });
}

const strWithEmoji = "Hello🌍";
console.log(strWithEmoji.length); // 可能输出 7，因为🌍可能由两个UTF-16代码单元组成
console.log(getPerceivedLength(strWithEmoji)); // 输出 6，正确表示了字符串的“感知长度”