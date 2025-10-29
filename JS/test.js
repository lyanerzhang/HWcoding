function insertSort(arr) {
  let n = arr.length;
  for (let i = 1; i < n; i++) {
    let temp = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] >= temp) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = temp;
  }
  return arr;
}
console.log(insertSort([3, 4, 1, 7, 5, 6]));

function selectSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    let minIndex = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] <= arr[minIndex]) {
        minIndex = j;
      }
    }
    if (minIndex !== i) {
      [arr[minIndex], arr[i]] = [arr[i], arr[minIndex]];
    }
  }
  return arr;
}
console.log(selectSort([3, 4, 1, 7, 5, 6]));

function myBind(context = window, ...args) {
  let self = this;
  function fBind(...innerArgs) {
    self.apply(this instanceof fBind ? this : context, args.concat(innerArgs));
  }
  fBind.prototype = Object.create(this.prototype);
  return fBind;
}
