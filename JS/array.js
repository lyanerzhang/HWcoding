let arr = [1, 2, [3, 4, [5, 6]]];
function flatArray(arr) {
    // return arr.reduce((pre, cur) => {
    //     return pre.concat(Array.isArray(cur) ? flatArray(cur) : cur)
    // }, [])
    let result = []
    for (let i = 0; i < arr.length; i++) {
        if (Array.isArray(arr[i])) {
            result = result.concat(flatArray(arr[i]))
        } else {
            result.push(arr[i])
        }
    }
    return result
}