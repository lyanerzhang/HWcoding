/*

输入数字N，找出从1-N，满足和为N的序列，比如N=15
1,2,3,4,5,6,7,8,9,10,11,12,13,14

结果为[ [ 1, 2, 3, 4, 5 ], [ 4, 5, 6 ], [ 7, 8 ] ]
*/
function getSeqSum(n) {
    let sum = 0
    let left = 1
    let right = 1
    let result = []
    while (left < Math.ceil(n / 2)) {
        if (sum < n) {
            sum += right
            right++
        } else if (sum > n) {
            left++
            sum = left
            right = left+1
        } else {
            let path = []
            for (let i = left; i < right; i++) {
                path.push(i)
            }
            left++
            sum = left
            right = left+1
            console.log("left", left, right, sum)
            result.push([...path])
        }
    }
    return result
}
console.log(getSeqSum(15))