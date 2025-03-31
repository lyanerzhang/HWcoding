// 查找字符串中出现最多的字符和个数
function findMaxChar(str) {
    let charMap = new Map();
    let result = {};
    let maxCount = 0;
    for(let i = 0; i < str.length; i++) {
        if (charMap.get(str[i])) {
            charMap.set(str[i], charMap.get(str[i]) + 1)
        } else {
            charMap.set(str[i], 1)
        }
        if (charMap.get(str[i]) > maxCount) {
            maxCount = charMap.get(str[i])
            result = {
                char: str[i],
                count: maxCount
            }
        }
    }
    return result
}
// console.log(findMaxChar("a"))
// 字符串中最长的不重复子串
function lengthOfLongestSubstring(str) {
    if (str.length === 0) {
        return 0
    }
    let left = 0;
    let right = 1;
    let max = 1;
    while(left <= str.length) {
        let lr = str.slice(left, right)
        let index = lr.indexOf(str[right])
        if (index === -1) {
            lr = str.slice(left, right + 1)
            max = Math.max(max, lr.length)
        } else {
            left = left + index + 1
        }
        right++
    }
    return max
}
