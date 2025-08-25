const tree = {
    name: 'root',
    children: [
        {
            name: 'c1',
            children: [
                {
                    name: 'c11',
                    children: []        
                },
                {
                    name: 'c12',
                    children: []        
                }
            ]
        },
        {
            name: 'c2',
            children: [
                {
                    name: 'c21',
                    children: []        
                },
                {
                    name: 'c22',
                    children: []        
                }
            ]
        }
    ]
}

// 深度优先的方式遍历 打印 name
// ['root', 'c1','c11', 'c12', 'c2', 'c21', 'c22']
let result = []
function deepTraversal(tree) {
    result.push(tree.name)
    if (tree.children.length > 0) {
        for (let item of tree.children) {
            deepTraversal(item)
        }
    }
    return result
}
// console.log(deepTraversal(tree))
function deepTraversal2(tree) {
    let stack = []
    stack.push(tree)
    while(stack.length) {
        result.push(stack[stack.length - 1].name)
        let item = stack.pop()
        if (item.children.length > 0) {
            for (let i = item.children.length - 1; i >= 0; i--) {
                stack.push(item.children[i])
            }
        }
    }
    return result
}
console.log(deepTraversal2(tree))