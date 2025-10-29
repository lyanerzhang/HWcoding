function completeDeepClone(target, map = new WeakMap()) {
  if (target === null) {
    return target;
  }
  if (typeof target !== "object") {
    return target;
  }
  const constructor = target.constructor;
  if (/(^Date|Function|RegExp|Map|Set)$/i.test(constructor.name)) {
    return new constructor(target);
  }
  if (map.has(target)) {
    return map.get(target);
  }
  map.set(target, true);
  let cloneTarget = Array.isArray(target) ? [] : {};
  for (let key in target) {
    if (target.hasOwnProperty(key)) {
      cloneTarget[key] = completeDeepClone(target[key], map);
    }
  }
  return cloneTarget;
}

function deepClone(obj) {
  // 如果是 值类型 或 null，则直接return
  if (typeof obj !== "object" || obj === null) {
    return obj;
  }

  // 定义结果对象
  let copy = {};

  // 如果对象是数组，则定义结果数组
  if (obj instanceof Array) {
    copy = [];
  }

  // 遍历对象的key
  for (let key in obj) {
    // 如果key是对象的自有属性
    if (obj.hasOwnProperty(key)) {
      // 递归调用深拷贝方法
      copy[key] = deepClone(obj[key]);
    }
  }

  return copy;
}
let obj = { a: 1, b: [1, 3] };
let copyObj = _completeDeepClone(obj);
copyObj.b.push(4);
console.log(copyObj, obj);
