const isComplexDataType = obj => (typeof obj === 'object' || typeof obj === 'function') && (obj !== null)
function cloneDeep(obj, hash = new WeakMap()) {
    if (obj.constructor === Date) {
        return new Date(obj)
    }
    if (obj.constructor === RegExp) {
        return new RegExp(obj)
    }
    // 循环引用
    if (hash.get(obj)) {
        return hash.get(obj)
    }
    // 获取描述对象
    let allDesc = Object.getOwnPropertyDescriptors(obj)
    let cloneObj = Object.create(Object.getPrototypeOf(obj), allDesc)
    hash.set(obj, cloneObj)
    // Reflect.ownKeys 可以获取不可描述的属性和Symbol属性
    for (let key of Reflect.ownKeys(obj)) {
        if (isComplexDataType(obj[key]) && typeof obj[key] !== 'function') {
            cloneObj[key] = cloneDeep(obj[key], hash)
        } else {
            cloneObj[key] = obj[key]
        }
    }
    return cloneObj
}