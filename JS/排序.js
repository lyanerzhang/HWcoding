/* 
冒泡排序：重复将相邻的两元素依次比较，将较大的元素冒泡到数组尾端
 */
let arr = [3,4,1,7,5,6]
let n = arr.length
function bubbleSort(arr) {
  let n = arr.length
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n-i-1; j++) {
      if (arr[j] > arr[j+1]) {
        [arr[j], arr[j+1]] = [arr[j+1], arr[j]]
      }
    }
  }
  return arr
}
// console.log(JSON.stringify(bubbleSort(arr)))

/*
选择排序：
第一次从待排序的元素中选出最小（最大）的元素放到起始位置
再从待排序的元素中选出最大（最小）的元素放到已排序数组的起始位置（末尾位置）
*/
function selectSort(arr) {
  if (!arr || !arr.length) {
    return arr
  }
  let n = arr.length
  for (let i = 0; i < n-1; i++) { // 默认最后一个元素是已排序部分
    let minIndex = i
    for (let j = i+1; j < n; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j
      }
    }
    if (minIndex !== i) {
      [arr[minIndex], arr[i]] = [arr[i], arr[minIndex]]
    }
  }
  return arr
}

// console.log(JSON.stringify(selectSort(arr)))
/* 插入排序：将数组分成已排序和未排序两部分
在已排序数组中，按照从后往前的顺序比较，将当前元素插入合适的位置，默认第一个元素是有序数组
*/
function insertSort(arr) {
  let n = arr.length
  for (let i = 1; i < n; i++) {
    let temp = arr[i]
    let j = i-1
    while (j>=0 && temp < arr[j]) {
      arr[j+1] = arr[j]
      j--
    }
    arr[j+1] = temp
  }
  return arr
}
// console.log(JSON.stringify(insertSort(arr)))

/* 
归并排序：
归并排序是一种分治算法，将数组分成两半，递归地对两半进行排序，然后合并两个已排序的子数组。
时间复杂度：O(n log n)
空间复杂度：O(n)
稳定性：稳定
*/
function mergeSort(arr) {
  if (!arr || arr.length <= 1) {
    return arr
  }
  let mid = Math.floor(arr.length / 2)
  let left = arr.slice(0, mid)
  let right = arr.slice(mid)
  return merge(mergeSort(left), mergeSort(right))
}
function merge (left, right) {
  let leftIndex = 0
  let rightIndex = 0
  let result = []
  while(leftIndex < left.length && rightIndex < right.length) {
    if (left[leftIndex] <= right[rightIndex]) {
      result.push(left[leftIndex])
      leftIndex++
    } else {
      result.push(right[rightIndex])
      rightIndex++
    }
  }
  return result.concat(left.slice(leftIndex), right.slice(rightIndex))
}

// 测试归并排序
// console.log('归并排序结果:', JSON.stringify(mergeSort([2,5,0,6,8,1])));

/*
快速排序：
*/
// 1. 创建副本避免修改原数组
const newArr = [...arr];
  
// 2. 递归辅助函数
function _quickSort(arr, left, right) {
  if (left < right) {
    // 3. 获取分区点
    const pivotIndex = partition(arr, left, right);
    // 4. 递归排序左右子数组
    _quickSort(arr, left, pivotIndex - 1);
    _quickSort(arr, pivotIndex + 1, right);
  }
}
  
// 5. 分区函数（核心）
function partition(arr, left, right) {
  // 选择基准值
  const pivot = arr[right];
  // 小于基准值区域的边界
  let i = left - 1;
  // 遍历并交换元素
  for (let j = left; j < right; j++) {
    if (arr[j] <= pivot) {
      i++;
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
  }
  
  // 基准值归位
  [arr[i + 1], arr[right]] = [arr[right], arr[i + 1]];
  return i + 1;
}
  
// 6. 调用辅助函数
_quickSort(newArr, 0, newArr.length - 1);
return newArr;