/*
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
转成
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
*/
const tree = [
    {
        "id":1,
        "name":"A",
        "parentId":null,
        "children":[
            {
                "id":2,
                "name":"B",
                "parentId":1,
                "children":[
                    {
                        "id":4,
                        "name":"D",
                        "parentId":2,
                        "children":[]
                    }
                ]
            },
            {
                "id":3,
                "name":"C",
                "parentId":1,
                "children":[
                    {
                        "id":6,
                        "name":"F",
                        "parentId":3,
                        "children":[]
                    }
                ]
            }
        ]
    },
    {
        "id":5,
        "name":"E",
        "parentId":null,
        "children":[]
    }
]

function treeToArr1(trees) {
    let arr = []
    function dfs(nodes) {
        for (let node of nodes) {
            if (node.children && node.children.length) {
                dfs(node.children)
            }
            arr.push({
                id: node.id,
                name: node.name,
                parentId: node.parentId
            })
        }
    }
    dfs(trees)
    console.log(arr)
    return arr
}
treeToArr1(tree)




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
// console.log(JSON.stringify(treeToArray(tree)))