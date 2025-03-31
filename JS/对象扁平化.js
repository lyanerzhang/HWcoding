const source = { a: { b: { c: 1, d: 2 }, e: 3 }, f: { g: 2 } }
// console.log(Object.entries(source))

function objectFlat(obj = {}) {
    const result = {}
    function flat(obj, preKey = '') {
        Object.entries(obj).forEach(([key, val]) => {
            let newKey = preKey ? `${preKey}.${key}` : key
            if (typeof val === 'object') {
                flat(val, newKey)
            } else {
                result[newKey] = val
            }
        })
    }
    flat(obj)
    return result
}

console.log(objectFlat(source))