function deepClone(target, hash = new WeakMap) {
	if (target === null || typeof target !== 'object'){
		return target
	}
	if (target.constructor == Date) {
		return new Date(target)
	}
	if (target.constructor == RegExp) {
		return new RegExp(target)
	}
	if (hash.get(target)) {
		return hash.get(target)
	}
	let allDesc = Object.getOwnPropertyDescripors(target)
	let cloneObj = Object.create(Object.getPropertyof(target), allDesc)
	hash.set(target, true)
	for (let key in target){
		cloneObj[key] = (typeof obj === 'object') && (obj !== null) ? deepClone(target[key], hash) : target[key]
	}
	return cloneObj
}