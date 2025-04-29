function arrayToTree(arr, options = {}) {
	const {
	  idKey = 'id',          // 节点唯一标识字段名
	  parentKey = 'parentId',// 父节点标识字段名
	  childrenKey = 'children' // 子节点存放字段名
	} = options;
  
	const nodeMap = new Map(); // 用 Map 存储所有节点 (查找效率 O(1))
	const roots = [];          // 存储根节点
  
	// 第一遍遍历：创建所有节点的映射并初始化 children
	for (const item of arr) {
	  const node = { ...item, [childrenKey]: [] };
	  nodeMap.set(node[idKey], node);
	}
	console.log(nodeMap)
	console.log(nodeMap.values())
  
	// 第二遍遍历：建立父子关系
	for (const node of nodeMap.values()) {
	  const parentId = node[parentKey];
	  
	  if (parentId !== null && parentId !== undefined) {
		const parent = nodeMap.get(parentId);
		if (parent) {
		  parent[childrenKey].push(node);
		} else {
		  // 如果父节点不存在，将此节点视为根节点（根据需求可选）
		  roots.push(node);
		}
	  } else {
		// 如果没有父节点，将此节点视为根节点（根据需求可选）
		roots.push(node);
	  }
	}
	console.log(JSON.stringify(roots))
	return roots;
  }
  
  // 示例测试
  const flatArray = [
	{ id: 1, name: 'A', parentId: null },
	{ id: 2, name: 'B', parentId: 1 },
	{ id: 3, name: 'C', parentId: 1 },
	{ id: 4, name: 'D', parentId: 2 },
	{ id: 5, name: 'E', parentId: null },
	{ id: 6, name: 'F', parentId: 3 }
  ];
  
  const tree = arrayToTree(flatArray);
function treeToArray(tree) {
    const array = []
    const dfs = (tree) => {
        tree.forEach(item => {
            if (item.children && item.children.length) {
                dfs(item.children)
            }
            delete item.children
            array.push(item)
        })
    }
    dfs(tree)
    return array
}
//   console.log(JSON.stringify(tree, null, 2));
function quickSort(arr) {
	if (!arr.length) {
		return []
	}
	let pivotIndex = Math.floor(arr.length / 2)
	let pivotNode = arr[pivotIndex]
	let left = []
	let right = []
	for (let i = 0; i < arr.length; i++) {
		if (i === pivotIndex) {
			continue
		}
		if (arr[i] < pivot) {
			left.push(arr[i])
		} else {
			right.push(arr[i])
		}
	}
	return [...quickSort(left), pivotNode, ...quickSort(right)]
}

function tottle(arr) {
	if (!arr.length) {
		return []
	}
	for (let i = 0; i < arr.length; i++) {
		for (let j = 0; j < arr.length - i - 1; j++) {
			if (arr[j] > arr[j+1]) {}
		}
	}
}

function throttle(fn, wait = 100) {
	let lastTime = 0
	return function(...args) {
		let now = +new Date()
		if (now - lastTime > wait) {
			lastTime = now
			fn.apply(this, args)
		}
	}
}

function debounce(fn, wait = 100) {
	let timer = null
	return function(...args) {
		if (timer) {
			clearTimeout(timer)
		}
		timer = setTimeout(() => {
			fn.apply(this, args)
		}, wait)
	}
}


function myNew(fn, ...args) {
	if (typeof fn !== 'function') {
		throw new TypeError("fn is not a function")
	}
	let obj = Object.create(fn.prototype)
	let result = fn.apply(obj, args)
	return result instanceof Object ? result : obj
}

Promise.all = function(promises) {
	return new Promise((resolve, reject) => {
		let result = []
		let count = 0
		if (!promises.length) {
			resolve(result)
			return
		}
		for (let i = 0; i < promises.length; i++) {
			Promise.resolve(promises[i]).then(res => {
				result[i] = res
				count++
				if (promises.length === count) {
					resolve(result)
				}
			}).catch(err => {
				reject(err)
			})
		}
	})
}


Promise.allSettled = function(promises) {
	return new Promise((resolve, reject) => {
		let result = []
		let count = 0
		let index = 0
		if (!promises.length) {
			resolve(result)
			return
		}
		for (let pro of promises) {
			let currentIndex = index++
			Promise.resolve(pro).then(res => {
				result[currentIndex] = { status: "fulfiled", value: res}
			}).catch(err => {
				result[currentIndex] = { status: "rejected", reason: err}
			}).finally(() => {
				count++
				if (count === index) {
					resolve(result)
				}
			})
		}
	})
}


function add(...args) {
	let fn = function(...newArgs) {
		return add.apply(null, args.concat(newArgs))
	}
	fn.toString = function() {
		return args.reduce((total, cur) => total + cur)
	}
	return fn
}

Function.prototype.myBind = function(context = window, ...args) {
    let self = this
    let fBound = function(...innerArgs) {
        self.apply(
            this instanceof fBound ? this : context,
            args.concat(innerArgs)
        )
    }
    fBound.prototype = Object.create(this.prototype)
    return fBound
}

Function.prototype.myCall = function(context = window, ...args) {
    if (typeof context !== "object") {
        context = new Object(context)
    }

    let fnKey = Symbol()
    context[fnKey] = this // 即当前要执行的函数

    let result = context[fnKey](...args) // 让context去执行该当前函数

    delete context[fnKey]

    return result
}