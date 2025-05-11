function search(arr, target, left, right){
    let targetIndex = -1
    let mid = Math.floor((left + right) / 2)
    if (arr[mid] === target) {
        targetIndex = mid
        return targetIndex
    }
    if (left >= right) {
        return targetIndex
    }
    if (arr[mid] < target) {
        search(arr, target, mid+1, right)
    } else {
        search(arr, target, left, mid-1)
    }
}
let arr = [1,2,3,4,5]
console.log(search(arr, 5, 0, arr.length - 1))