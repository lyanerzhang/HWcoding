/*
例如，给定一个列表 temperatures = [73, 74, 75, 71, 69, 72, 76, 73]，
你的输出应该是 [1, 1, 4, 2, 1, 1, 0, 0]。
*/
let temperatures = [73, 74, 75, 71, 69, 72, 76, 73]
function dailyTemperatures(temperatures){
    let result = new Array(temperatures.length).fill(0)
    let stack = []
    for (let i = 0; i < temperatures.length; i++) {
        while(stack.length && temperatures[i] > temperatures[stack[stack.length-1]]) {
            result[stack[stack.length-1]] = i - stack[stack.length-1]
            stack.pop()
        }
        stack.push(i)
    }
    return result
}
console.log(dailyTemperatures(temperatures))
/*
输入：nums = [1,3,-1,-3,5,3,6,7], k = 3
输出：[3,3,5,5,6,7]
滑动窗口的位置                最大值
---------------               -----
[1  3  -1] -3  5  3  6  7       3
 1 [3  -1  -3] 5  3  6  7       3
 1  3 [-1  -3  5] 3  6  7       5
 1  3  -1 [-3  5  3] 6  7       5
 1  3  -1  -3 [5  3  6] 7       6
 1  3  -1  -3  5 [3  6  7]      7
*/
function maxSlidingWindow(nums, k) {
    
};