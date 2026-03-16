function* test() {
    let a = 1 + 2;
    yield 2;
    yield 3;
}
let b = test();
console.log(b.next()); // >  { value: 2, done: false }
console.log(b.next()); // >  { value: 3, done: false }
console.log(b.next()); // >  { value: undefined, done: true }
// 简易版 generator 实现
// 使用状态机模拟 generator 的核心功能
function generator(fn) {
    // 状态：0-初始，1-运行中，2-已结束
    let state = 0;
    let done = false;
    let value = undefined;
    
    // 执行上下文
    let context = {
        _state: 0,
        _sent: undefined,
        _value: undefined
    };
    
    // 将 generator 函数转换为状态机函数
    // 这里需要手动将函数体转换为状态机
    // 为了简化，我们假设传入的函数已经是一个状态机函数
    const stateMachine = fn;
    
    return {
        next(val) {
            if (done) {
                return { value: undefined, done: true };
            }
            
            context._sent = val;
            const result = stateMachine(context);
            
            if (result.done) {
                done = true;
                return { value: result.value, done: true };
            }
            
            return { value: result.value, done: false };
        },
        
        return(val) {
            done = true;
            return { value: val, done: true };
        },
        
        throw(err) {
            done = true;
            throw err;
        }
    };
}

// 更实用的简易版：手动实现状态机
function simpleGenerator() {
    let state = 0;
    let done = false;
    
    return {
        next() {
            if (done) {
                return { value: undefined, done: true };
            }
            
            switch(state) {
                case 0:
                    state = 1;
                    return { value: 2, done: false };
                case 1:
                    state = 2;
                    return { value: 3, done: false };
                case 2:
                    done = true;
                    return { value: undefined, done: true };
                default:
                    done = true;
                    return { value: undefined, done: true };
            }
        },
        
        return(val) {
            done = true;
            return { value: val, done: true };
        },
        
        throw(err) {
            done = true;
            throw err;
        }
    };
}

// 测试简易版 generator
const gen = simpleGenerator();
console.log(gen.next()); // { value: 2, done: false }
console.log(gen.next()); // { value: 3, done: false }
console.log(gen.next()); // { value: undefined, done: true }