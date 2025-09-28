function myNew(fn, ...args) {
    let obj = Object.create(fn.prototype)
    let result = fn.apply(obj, args)
    return typeof result === 'object' ? result : obj
}

function myBind(context=window, ...args) {
    let self = this
    let fBind = function(...innerArgs) {
        self.apply(this instanceof fBind ? this : context, args.concat(innerArgs))
    }
    fBind.prototype = Object.create(this.prototype)
    return fBind
}

function heapSort(arr) {
    let n = arr.length
    let mid = Math.floor(n/2)-1
    for (let i = mid; i >= 0; i--) {
        heapify(arr, i, n)
    }
    for (let i = n-1; i >= 1; i--) {
        [arr[0], arr[i]] = [arr[i], arr[0]]
        heapify(arr, 0, --n)
    }
}
function heapify(arr, i, n) {
    let largest = i
    let left = i * 2 + 1
    let right = i * 2 + 2
    if (left < n && arr[left] > arr[largest]) {
        largest = left
    }
    if (right < n && arr[right] > arr[largest]) {
        largest = right
    }
    if (largest !== i) {
        [arr[i], arr[largest]] = [[arr[largest], arr[i]]]
        heapify(arr, largest, n)
    }
}