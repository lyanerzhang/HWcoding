// 题目一
// async function async1() {
//   console.log("async1 start");
//   await async2();
//   console.log("async1 end");
// }
// async function async2() {
//   console.log("async2");
// }
// async1();
// console.log('start')
/*
'async1 start'
'async2'
'start'
'async1 end'

await中的语句相当于放入了new Promise中进行执行
而await下面的语句相当于放入了 Promise.then中等待执行
// 原来代码
// await async2();
// console.log("async1 end");

// 转换后代码
new Promise(resolve => {
    console.log("async2")
    resolve()
}).then(res => console.log("async1 end"))
*/

// 题目二
// async function async1 () {
//   console.log('async1 start');
//   await new Promise(resolve => {
//     console.log('promise1')
//   })
//   console.log('async1 success');
//   return 'async1 end'
// }
// console.log('srcipt start')
// async1().then(res => console.log(res))
// console.log('srcipt end')

/*
'script start'
'async1 start'
'promise1'
'script end'

在async1中await后面的Promise是没有返回值的，也就是它的状态始终是pending状态，因此相当于一直在await，await，await却始终没有响应.
所以await之后的内容是不会执行的，也包括async1后面的 .then
*/

//题目三
// async function async1 () {
//   console.log('async1 start');
//   await new Promise(resolve => {
//     console.log('promise1')
//     resolve('promise resolve')
//   })
//   console.log('async1 success');
//   return 'async1 end'
// }
// console.log('srcipt start')
// async1().then(res => {
//   console.log(res)
// })
// new Promise(resolve => {
//   console.log('promise2')
//   setTimeout(() => {
//     console.log('timer')
//   })
// })

/*
'script start'
'async1 start'
'promise1'
'promise2'
'async1 success'
'async1 end'
'timer'
*/

// 题目四
// async function async1() {
//   console.log("async1 start");
//   await async2();
//   console.log("async1 end");
// }

// async function async2() {
//   console.log("async2");
// }

// console.log("script start");

// setTimeout(function() {
//   console.log("setTimeout");
// }, 0);

// async1();

// new Promise(function(resolve) {
//   console.log("promise1");
//   resolve();
// }).then(function() {
//   console.log("promise2");
// });
// console.log('script end')

/*
script start
async1 start
async2
// .then() console.log("async1 end");
promise1
// .then(function() {
//   console.log("promise2");
// });
script end
async1 end
promise2
setTimeout
*/

// 题目五
async function testSometing() {
  console.log("执行testSometing");
  return "testSometing";
}

async function testAsync() {
  console.log("执行testAsync");
  return Promise.resolve("hello async");
}

async function test() {
  console.log("test start...");
  const v1 = await testSometing();
  console.log(v1);
  const v2 = await testAsync();
  console.log(v2);
  console.log(v1, v2);
}

test();

var promise = new Promise(resolve => {
  console.log("promise start...");
  resolve("promise");
});
promise.then(val => console.log(val));

console.log("test end...");

/*
test start...
执行testSometing
promise start...
test end...
testSometing
执行testAsync
promise
hello async
testSometing hello async
*/

// 题目六
const promise = new Promise((resolve, reject) => {
  console.log(1);
  setTimeout(() => {
    console.log("timerStart");
    resolve("success");
    console.log("timerEnd");
  }, 0);
  console.log(2);
});
promise.then((res) => {
  console.log(res);
});
console.log(4);

/*
1
2
4
timerStart
timerEnd
success

在当前宏任务中，对于在其他宏任务（如setTimeout）中改变promise的状态（执行resolve）
但是promise.then是在当前宏任务执行的的这种情况

promise.then 是输入其他宏任务中的微任务
*/