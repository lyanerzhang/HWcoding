/**
 * 
 * async await 等同于 generator(生成器)+ .next() (自动执行器)的语法糖
 * async 结果返回一个promise
 */
function getNum(num) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve(num+1)
    }, 1000)
  })
}
function asyncFun(genFunc) {
  // genFunc generator函数
  let gen = genFunc(); // 创建生成器
  function next(data) {
    let result = gen.next(data)
    if (result.done) {
      return result.value
    } else {
      result.value.then(data => {
        next(data)
      })
    }
  }
  next()
}
function* func() {
  let f1 = yield getNum(1)
  let f2 = yield getNum(f1)
  console.log(f2)
}
asyncFun(func)