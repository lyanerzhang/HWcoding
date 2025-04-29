function isObject(obj) {
    return typeof obj === 'object' && typeof obj !== null;
}
function isEqual(obj1, obj2) {
    // 比较不是object，且也不为null的情况
    if (!isObject(obj1) || !isObject(obj2)) {
        return obj1 === obj2
    }
    // 判断是否两个参数是同一个变量
    if (obj1 === obj2) {
        return true
    }
    // 比较两个对象的keys数量是否相等
    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);
    if (keys1.length !== keys2.length) {
        return false
    }
    for (let key in obj1) {
        if (!isEqual(obj1[key], obj2[key])) {
            return false
        }
    }
    return true;
}