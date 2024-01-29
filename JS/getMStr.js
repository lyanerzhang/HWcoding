/*
字符串匹配：
从长度为 n 的字符串 s 中， 查找是否存在字符串 T ，T 的长度是m，若存在返回所在位置
s: 1234
t: 123
*/ 

function getMIndexOf (s, t) {
    let n = s.length
    let m = t.length
    if (!n || !m || n < m) {
        return -1
    }
    for (let i = 0; i < n; i++) {
        let j = 0;
        let k = i;
        if (s[k] === t[j]) {
            k++;
            j++;
            while(k < n && j < m) {
                if (s[k] !== t[j]) {
                    break;
                } else {
                    k++
                    j++
                }
            }
            if (k === m) {
                return i
            }
        }
    }
    return -1
}
function getMIndexOfSlice (s, t) {
    if (s.length < t.length) {
        return -1
    }
    for (let i = 0; i < s.length; i++) {
        if (s.slice(i, i+t.length) === t) {
            return i
        }
    }
    return -1
}