/*
[
    {
        id: 1,
        text: '节点1',
        parentId: 0 //这里用0表示为顶级节点
    },
    {
        id: 2,
        text: '节点1_1',
        parentId: 1 //通过这个字段来确定子父级
    }
    ...
]

转成
[
    {
        id: 1,
        text: '节点1',
        parentId: 0,
        children: [
            {
                id:2,
                text: '节点1_1',
                parentId:1
            }
        ]
    }
]
*/
const flatArray = [
    { id: 1, name: 'A', parentId: null },
    { id: 2, name: 'B', parentId: 1 },
    { id: 3, name: 'C', parentId: 1 },
    { id: 4, name: 'D', parentId: 2 },
    { id: 5, name: 'E', parentId: null },
    { id: 6, name: 'F', parentId: 3 }
];

function arrayToTree(list, options = {}) {
    const {
        idKey = 'id',
        parentKey = 'parentId',
        childrenKey = 'children'
    } = options;
    const nodeMap = new Map();
    const roots = [];
    for (const items of list) {
        const node = {...items, [childrenKey]: []}
        nodeMap.set(items[idKey], node)
    }
    for (let node of nodeMap.values()) {
        const parentId = node[parentKey]
        if (parentId) {
            // 找到父节点
            const parent = nodeMap.get(parentId)
            if (parent) {
                parent[childrenKey].push(node)
            } else {
                roots.push(node)
            }
        } else {
            // 可以作为根节点
            roots.push(node)
        }
    }
    console.log(JSON.stringify(roots));
    return roots
}
const tree = arrayToTree(flatArray);