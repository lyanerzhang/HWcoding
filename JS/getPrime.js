/*
实现一个函数， 求下一个质数 
 */
const getPrime = (function () {
  let num = 1;
  return function () {
    // 如果是上一次已经找到质数，则 num+1 开始找下一个
    if (num !== 1 && judgeIsPrime(num)) {
      num++;
    }
    while (!judgeIsPrime(num) || num === 1) {
      num++;
    }
    return num;
  };
})();
function judgeIsPrime(num) {
  for (let i = num - 1; i > 1; i--) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}
console.log(getPrime());
console.log(getPrime());
console.log(getPrime());
console.log(getPrime());
