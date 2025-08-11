const obj = {
 a: {
      b: 1,
      c: 2,
      d: {e: 5}
    },
 b: [1, 3, {a: 2, b: 3}],
 c: 3
}

// flatten(obj) // 结果返回如下
// {
//  'a.b': 1,
//  'a.c': 2,
//  'a.d.e': 5,
//  'b[0]': 1,
//  'b[1]': 3,
//  'b[2].a': 2,
//  'b[2].b': 3
//   c: 3
// }
function isObject(val) {
    return typeof val === 'object' && typeof val !== null
}
function hanldeObjectFlatten(obj) {
    if (!isObject(obj)) {
        return
    }
    let res = {}
    function dfs(cur, prefix) {
        if (isObject(cur)) {
            if (Array.isArray(cur)) {
                cur.forEach((item,index) => {
                    dfs(item, `${prefix}[${index}]`)
                })
            } else {
                for (key in cur) {
                    dfs(cur[key], `${prefix ? prefix + '.' + key : key}`)
                }
            }
        } else {
            res[prefix] = cur
        }
    }
    dfs(obj, "")
    return res
}
console.log(hanldeObjectFlatten(obj))

// 数组扁平化处理
let arr = [1,2,3,[4,5,[6,7]]]
function handleArrFlatten1(arr) {
    return arr.reduce((pre, cur)=> {
        return pre.concat(Array.isArray(cur) ? handleArrFlatten1(cur) : cur)
    }, [])
}
console.log(handleArrFlatten1(arr))