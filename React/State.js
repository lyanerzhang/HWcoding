
let fiber = {  // 对应着本App组件
    type: "FunctionComponent", // 该组件的类型
    Node: App, // 所对应的组件
    memoizedState: null // 连接所有hook对象的起点
}


let workInProgressHook = null; // 用来指向当前正在工作的hook的指指针
let mountOrUpdate = true; // 表示当前组件是 mountProgress 还是 updateProgress，起初应该是true，

function useState(initialState) { // useState的实现

    let state = typeof initialState === 'function' ? initialState() : initialState // 关注
    let hook; // 关注

    //todo
    // return [state, null]
    if (mountOrUpdate) { // Mount 阶段，每次调用一个usestate就会创建一个hook对象，memoizedState用来记录状态
        hook = {
            memoizedState: state,
            queue: [],
            next: null
        }
    }
    if (!fiber.memoizedState) {
        fiber.memoizedState = workInProgressHook.next = hook
    }
    // 向外暴露当前hook存储的memoizedState状态值，并将当前hook对象与dispatchAction绑定起来，便于后续进行修改操作
    return [hook.memoizedState, dispatchAction.bind(null, hook)]
}

// 更新操作
function dispatchAction(hook, action) {
    // 创建更新对象
    let update = {
        action,
        next: null
    }

    if (!hook.queue.pending) {
        
    }
}

function renderWithHooks() { // render函数
    workInProgressHook = fiber.memoizedState; // 每次渲染，就应该把 workInProgressHook 指针指回开头（复原）
    const app = fiber.Node();
    mountOrUpdate = false; // 只要render了，后续都应该是 updateProgres s阶段了
    return app;
}
const list = [1,2,3,4,5,6,7,8,9,10]
const filterText = 1
const filteredList = useMemo(() => {
    return list.filter(item => item.name.includes(filterText));
  }, [list, filterText]
);
console.log(filteredList)
function App() { // App组件
    const [count, setCount] = useState(0) // 关注
    const [num, setNum] = useState(() => 10) // 关注

    document.getElementById("count").innerHTML = `${count}`
    document.getElementById("num").innerHTML = `${num}`
    console.log(`count的值:${count}，num的值:${num}`)

    return {
        handleCount: () => { // 关注
            // setCount(count + 1)
            console.log(setCount)
        },
        handleNum: () => { // 关注

            // setNum((num => num + 10))

        },
        filteredList: filteredList
    }
}

window.app = App()
console.log(app)