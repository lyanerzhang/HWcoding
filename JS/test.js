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
//   console.log(JSON.stringify(tree, null, 2));