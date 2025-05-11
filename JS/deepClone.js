const _completeDeepClone = (target, map = new Map()) => {
    // 补全代码
    if (target === null) return target
    if (typeof target !== 'object') return target
    const constructor = target.constructor
    // 匹配构造函数名称，从字符串开始到结束位置，且不区分大小写
    if (/^(Function|RegExp|Date|Map|Set)$/i.test(constructor.name)) {
        return new constructor(target)
    }
    if(map.get(target)) return map.get(target)
    map.set(target, true)
    const cloneTarget = Array.isArray(target) ? [] : {}
    for (prop in target) {
        if (target.hasOwnProperty(prop)) {
            cloneTarget[prop] = _completeDeepClone(target[prop], map)
        }
    }
    return cloneTarget
}
