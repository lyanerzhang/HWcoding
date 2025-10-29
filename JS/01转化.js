function canPlaceFlowers(nums, n) {
    let count = 0
    let len = nums.length
    for (let i = 0; i < len; i++) {
        let prev = i === 0 || nums[i-1] === 0
        let next = i === len-1 || nums[i+1] === 0
        if (nums[i] === 0 && prev && next) {
            nums[i] = 1
            count++
        }
    }
    return count >= n
}
console.log(canPlaceFlowers([1, 0, 0, 0, 1], 1)); // true
console.log(canPlaceFlowers([1, 0, 0, 0, 1], 2)); // false
console.log(canPlaceFlowers([0, 0, 0, 0, 0], 3)); // true
console.log(canPlaceFlowers([0, 0, 0, 0, 0], 4)); // false
console.log(canPlaceFlowers([1, 0, 0, 0, 0, 1], 2)); // false
let arr = [1,2]
// console.log(arr[-1])