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


/* 
结果：
'promise1'
'1'
'error'
'finally1'
'finally2'
执行过程：
首先定义了两个函数promise1和promise2，先不管接着往下看。
promise1函数先被调用了，然后执行里面new Promise的同步代码打印出promise1
之后遇到了resolve(1)，将p的状态改为了resolved并将结果保存下来。
此时promise1内的函数内容已经执行完了，跳出该函数
碰到了promise1().then()，由于promise1的状态已经发生了改变且为resolved。因此将·promise1().then()·这条微任务加入本轮的微任务列表(这是第一个微任务)
这时候要注意了，代码并不会接着往链式调用的下面走，也就是不会先将.finally加入微任务列表，那是因为.then本身就是一个微任务，它链式后面的内容必须得等当前这个微任务执行完才会执行，因此这里我们先不管.finally()
再往下走碰到了promise2()函数，其中返回的new Promise中并没有同步代码需要执行，所以执行reject('error')的时候将promise2函数中的Promise的状态变为了rejected
跳出promise2函数，遇到了promise2().catch()，将其加入当前的微任务队列(这是第二个微任务)，且链式调用后面的内容得等该任务执行完后才执行，和.then()一样。
本轮的宏任务全部执行完了，来看看微任务列表，存在promise1().then()，执行它，打印出1，然后遇到了.finally()这个微任务将它加入微任务列表(这是第三个微任务)等待执行
再执行promise2().catch()打印出error，执行完后将finally2加入微任务加入微任务列表(这是第四个微任务)
本轮又全部执行完了，但是微任务列表还有两个新的微任务没有执行完，因此依次执行finally1和finally2
 */
function promise1 () {
  let p = new Promise((resolve) => {
    console.log('promise1');
    resolve('1')
  })
  return p;
}
function promise2 () {
  return new Promise((resolve, reject) => {
    reject('error')
  })
}
promise1()
  .then(res => console.log(res))
  .catch(err => console.log(err))
  .finally(() => console.log('finally1'))

promise2()
  .then(res => console.log(res))
  .catch(err => console.log(err))
  .finally(() => console.log('finally2'))
