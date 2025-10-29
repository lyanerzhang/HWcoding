Function.prototype.myApply = function (context = window, args) {
  let fnKey = Symbol();
  context[fnKey] = this; // 当前执行apply的函数
  let res = context[fnKey](...args);
  delete context[fnKey];
  return res;
};
