function bubbleSort(list) {
    if (!list.length) {
        return []
    }
    let n = list.length
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (list[j] > list[j+1]) {
                let temp = list[j]
                list[j] = list[j+1]
                list[j+1] = temp
            }
        }
    }
    return list
}
// console.log(bubbleSort([1,3,2,4,5,6,7,8,9]))

function quickSort(list) {
    if (!list.length) {
        return []
    }
    let pivotIndex = Math.floor(list.length / 2)
    let pivot = list[pivotIndex]
    let left = []
    let right = []
    for (let i = 0; i < list.length; i++) {
        if (i === pivotIndex) {
            continue
        }
        if (list[i] < pivot) {
            left.push(list[i])
        } else {
            right.push(list[i])
        }
    }
    return [...quickSort(left), pivot, ...quickSort(right)]
}
function quickSort2(list, left = 0, right = list.length -1) {
    if (left < right) {
        let pivotIndex = partition(list,left,right)
        quickSort2(list, left, pivotIndex - 1)
        quickSort2(list, pivotIndex + 1, right)
    }
    return list
}
function partition(list, left, right) {
    let pivot = list[right]
    let i = left
    for (let j = left; j < right; j++) {
        if (list[j] < pivot) {
            [list[i], list[j]] = [list[j], list[i]]
            i++
        }
    }
    [list[i], list[right]] = [list[right], list[i]]
    return i
}
// console.log(quickSort([1,3,2,4,5,6,7,8,9]))
console.log(quickSort2([1,3,2,4,5,6,7,8,9]))