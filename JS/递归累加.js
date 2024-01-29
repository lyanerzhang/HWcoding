function add (x, y){
    if (x === y) {
        return x
    } else {
        return x + add(x+1, y)
    }
}
let result = add(1, 100)
console.log(result)