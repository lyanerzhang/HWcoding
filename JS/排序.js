/* 
1-冒泡排序：重复将相邻的两元素依次比较，将较大的元素冒泡到数组尾端
 */
let arr = [3, 4, 1, 7, 5, 6];
let n = arr.length;
function bubbleSort(arr) {
  let n = arr.length;
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}
// console.log(JSON.stringify(bubbleSort(arr)))

/*
2-选择排序：
第一次从待排序的元素中选出最小（最大）的元素放到起始位置
再从待排序的元素中选出最大（最小）的元素放到已排序数组的起始位置（末尾位置）
*/
function selectSort(arr) {
  if (!arr || !arr.length) {
    return arr;
  }
  let n = arr.length;
  for (let i = 0; i < n - 1; i++) {
    // 默认最后一个元素是已排序部分
    let minIndex = i;
    for (let j = i + 1; j < n; j++) {
      if (arr[j] < arr[minIndex]) {
        minIndex = j;
      }
    }
    if (minIndex !== i) {
      [arr[minIndex], arr[i]] = [arr[i], arr[minIndex]];
    }
  }
  return arr;
}

// console.log(JSON.stringify(selectSort(arr)))
/* 3-插入排序：将数组分成已排序和未排序两部分
在已排序数组中，按照从后往前的顺序比较，将当前元素插入合适的位置，默认第一个元素是有序数组
*/
function insertSort(arr) {
  let n = arr.length;
  for (let i = 1; i < n; i++) {
    let temp = arr[i];
    let j = i - 1;
    while (j >= 0 && temp < arr[j]) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = temp;
  }
  return arr;
}
// console.log(JSON.stringify(insertSort(arr)))

/* 
4-归并排序：
归并排序是一种分治算法，将数组分成两半，递归地对两半进行排序，然后合并两个已排序的子数组。
时间复杂度：O(n log n)
空间复杂度：O(n)
稳定性：稳定
*/
function mergeSort(arr) {
  if (!arr || arr.length <= 1) {
    return arr;
  }
  let mid = Math.floor(arr.length / 2);
  let left = arr.slice(0, mid);
  let right = arr.slice(mid);
  return merge(mergeSort(left), mergeSort(right));
}
function merge(left, right) {
  let leftIndex = 0;
  let rightIndex = 0;
  let result = [];
  while (leftIndex < left.length && rightIndex < right.length) {
    if (left[leftIndex] <= right[rightIndex]) {
      result.push(left[leftIndex]);
      leftIndex++;
    } else {
      result.push(right[rightIndex]);
      rightIndex++;
    }
  }
  return result.concat(left.slice(leftIndex), right.slice(rightIndex));
}

// 测试归并排序
// console.log('归并排序结果:', JSON.stringify(mergeSort([2,5,0,6,8,1])));

/*
5-快速排序：
*/
let newArr = [...arr];
function quickSort(arr, left, right) {
  if (left < right) {
    let pivotIndex = partition(arr, left, right);
    quickSort(arr, left, pivotIndex - 1);
    quickSort(arr, pivotIndex + 1, right);
  }
}
function partition(arr, left, right) {
  let pivot = arr[right];
  let i = left - 1;
  for (let j = left; j < right; j++) {
    if (arr[j] <= pivot) {
      i++;
      [arr[j], arr[i]] = [arr[i], arr[j]];
    }
  }
  [arr[i + 1], arr[right]] = [arr[right], arr[i + 1]];
  return i + 1;
}
quickSort(newArr, 0, newArr.length - 1);
// console.log(newArr)

/*
6-希尔排序：
希尔排序是插入排序的一种改进版本，通过比较相距一定间隔的元素来进行排序，
逐步减小这个间隔直到为1，最终完成排序。
时间复杂度：取决于间隔序列，平均约为O(n^1.3)，最坏情况下为O(n²)
空间复杂度：O(1)
稳定性：不稳定
*/
function shellSort(arr) {
  if (!arr || arr.length <= 1) {
    return arr;
  }
  const n = arr.length;
  let gap = Math.floor(n / 2); // 初始间隔为数组长度的一半
  // 逐渐减小间隔
  while (gap > 0) {
    // 对每个间隔进行插入排序
    for (let i = gap; i < n; i++) {
      let temp = arr[i];
      let j = i;
      // 对间隔为gap的元素进行插入排序
      while (j >= gap && arr[j - gap] > temp) {
        arr[j] = arr[j - gap];
        j -= gap;
      }

      arr[j] = temp;
    }
    console.log(arr);
    gap = Math.floor(gap / 2); // 减小间隔
  }

  return arr;
}

// 测试希尔排序
const shellSortArr = [3, 4, 1, 7, 5, 6];
// console.log('希尔排序结果:', JSON.stringify(shellSort([...shellSortArr])));

/* 
7-堆排序
*/

function heapSort(arr) {
  let n = arr.length;
  let mid = Math.floor(n / 2) - 1;
  for (let i = mid; i >= 0; i--) {
    heapify(arr, i, n);
  }
  console.log("大根堆结果", arr);
  // 排序
  for (let i = n - 1; i >= 1; i--) {
    [arr[0], arr[i]] = [arr[i], arr[0]];
    heapify(arr, 0, --n);
  }
  return arr;
}
// 建立大跟堆
function heapify(arr, i, n) {
  let largest = i;
  let left = i * 2 + 1;
  let right = i * 2 + 2;
  if (left < n && arr[left] > arr[largest]) {
    largest = left;
  }
  if (right < n && arr[right] > arr[largest]) {
    largest = right;
  }
  if (largest !== i) {
    [arr[largest], arr[i]] = [arr[i], arr[largest]];
    heapify(arr, largest, n);
  }
}
// console.log('堆排序结果:', JSON.stringify(heapSort([30,27,18,48,60,7,51,19,48,53])));

/*
8-桶排序：
桶排序是一种分布式排序算法，将元素分散到一定数量的桶中，然后对每个桶内的元素进行排序，
最后按顺序合并各个桶的元素。
时间复杂度：平均O(n + k)，最坏O(n²)，其中k为桶的数量
空间复杂度：O(n + k)
稳定性：取决于桶内排序算法的选择
*/
function bucketSort(arr, bucketCount = 5) {
  if (!arr || arr.length <= 1) {
    return arr;
  }

  // 1. 找出数组的最大值和最小值
  const min = Math.min(...arr);
  const max = Math.max(...arr);

  // 2. 计算每个桶的范围
  const bucketSize = (max - min + 1) / bucketCount;

  // 3. 创建桶（二维数组）
  const buckets = Array(bucketCount)
    .fill()
    .map(() => []);

  // 4. 将元素分配到各个桶中
  for (let i = 0; i < arr.length; i++) {
    // 计算元素应该放入哪个桶
    const bucketIndex = Math.floor((arr[i] - min) / bucketSize);
    // 确保索引不越界
    const safeIndex = Math.min(bucketIndex, bucketCount - 1);
    buckets[safeIndex].push(arr[i]);
  }

  // 5. 对每个桶内的元素进行排序，并合并结果
  const result = [];
  for (let i = 0; i < bucketCount; i++) {
    // 对每个桶使用插入排序（也可以用其他排序算法）
    insertionSortForBucket(buckets[i]);
    // 将排序后的桶元素合并到结果数组
    result.push(...buckets[i]);
  }

  return result;
}

// 桶排序中用于排序单个桶的插入排序实现
function insertionSortForBucket(arr) {
  for (let i = 1; i < arr.length; i++) {
    const temp = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > temp) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = temp;
  }
}

// 桶排序过程模拟（数组[3,4,1,7,5,6]）
/*
桶排序对数组[3,4,1,7,5,6]的排序过程：

1. 找出数组的最小值(1)和最大值(7)

2. 计算桶数量和每个桶的范围
   - 假设桶数量为5
   - 桶范围 = (7 - 1 + 1) / 5 = 1.4
   - 桶0: [1, 2.4)
   - 桶1: [2.4, 3.8)
   - 桶2: [3.8, 5.2)
   - 桶3: [5.2, 6.6)
   - 桶4: [6.6, 8)

3. 将元素分配到桶中
   - 3 → 计算索引: floor((3-1)/1.4) = floor(1.43) = 1 → 桶1
   - 4 → 计算索引: floor((4-1)/1.4) = floor(2.14) = 2 → 桶2
   - 1 → 计算索引: floor((1-1)/1.4) = 0 → 桶0
   - 7 → 计算索引: floor((7-1)/1.4) = floor(4.29) = 4 → 桶4
   - 5 → 计算索引: floor((5-1)/1.4) = floor(2.86) = 2 → 桶2
   - 6 → 计算索引: floor((6-1)/1.4) = floor(3.57) = 3 → 桶3

   分配后各桶内容:
   - 桶0: [1]
   - 桶1: [3]
   - 桶2: [4, 5]
   - 桶3: [6]
   - 桶4: [7]

4. 对每个桶内的元素进行排序
   - 桶0: [1] (已排序)
   - 桶1: [3] (已排序)
   - 桶2: [4, 5] → 排序后: [4, 5]
   - 桶3: [6] (已排序)
   - 桶4: [7] (已排序)

5. 按顺序合并各个桶的元素
   最终排序结果: [1, 3, 4, 5, 6, 7]
*/

// 测试桶排序
const bucketSortArr = [3, 4, 1, 7, 5, 6];
console.log("桶排序结果:", JSON.stringify(bucketSort([...bucketSortArr])));

/* 
桶排序：

 */
