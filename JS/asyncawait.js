// 1. 实现自动执行器
function asyncToGenerator(generatorFunc) {
  return function (...args) {
    // 创建 Generator 实例
    const generator = generatorFunc.apply(this, args);
    // 返回一个 Promise
    return new Promise((resolve, reject) => {
      // 定义递归函数处理迭代
      function step(key, arg) {
        let result;
        try {
          result = generator[key](arg);
        } catch (error) {
          return reject(error);
        }
        const { value, done } = result;
        // 如果迭代完成，resolve 最终结果
        if (done) {
          return resolve(value);
        }
        // 否则，处理 value（期望是 Promise）
        // 将非 Promise 值包装成 Promise
        const promise = Promise.resolve(value);
        // 等待 Promise 完成后继续迭代
        promise.then(
          val => step("next", val),
          err => step("throw", err)
        );
      }
      // 开始迭代
      step("next");
    });
  };
}

// 2. 使用示例
// 模拟异步请求
function fetchData(delay, data) {
  return new Promise(resolve => {
    setTimeout(() => resolve(data), delay);
  });
}

// 原始 Generator 函数
function* myGenerator() {
  const user = yield fetchData(1000, { id: 1, name: "Alice" });
  console.log("用户数据:", user);

  const posts = yield fetchData(1500, [
    { id: 1, title: "Post 1" },
    { id: 2, title: "Post 2" }
  ]);
  console.log("文章数据:", posts);

  return { user, posts };
}

// 转换为类似 async 的函数
const myAsyncFunction = asyncToGenerator(myGenerator);

// 调用并处理结果
// myAsyncFunction()
//   .then(result => console.log('最终结果:', result))
//   .catch(error => console.error('错误:', error));

// 3. 对比原生 async/await
// async function nativeAsyncFunction() {
//   const user = await fetchData(1000, { id: 1, name: 'Alice' });
//   console.log('用户数据:', user);

//   const posts = await fetchData(1500, [{ id: 1, title: 'Post 1' }, { id: 2, title: 'Post 2' }]);
//   console.log('文章数据:', posts);

//   return { user, posts };
// }

/* 以下为简化版 */
function delay(ms) {
  return new Promise(resolve => {
    setTimeout(() => {
      resolve();
    }, ms);
  });
}

function* generator() {
  console.log("start");
  yield delay(1000);
  console.log("after 1 second");
  yield delay(2000);
  console.log("after 2 more seconds");
}
function myAsync(generatorFun) {
  const iterator = generatorFun();
  function handle(iteratorResult) {
    if (iteratorResult.done) {
      return Promise.resolve(iteratorResult.value);
    }
    return Promise.resolve(iteratorResult.value).then(res => {
      return handle(iterator.next(res));
    });
  }
  return handle(iterator.next());
}
myAsync(function () {
  return generator();
}).then(() => {
  console.log("all done");
});
