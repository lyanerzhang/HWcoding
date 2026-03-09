var Person = {
    name: 'poetry',
    age: 18,
    address: {
        home: 'home',
        office: 'office',
    },
    sclools: ['x','z'],
};

var programer = {
    language: 'js',
};
function extendDeeply(p, c){
    let copy = c || {}
    for (let key in p) {
        console.log("key", key)
        if (typeof p[key] == "object" && p[key] !== null) {
            copy[key] = Array.isArray(p[key]) ? [] : {}
            extendDeeply(p[key], c[key])
        } else {
            copy[key] = p[key]
        }
    }
    return copy
}
console.log(extendDeeply(Person, programer))
/*
[
[".",".",".",".","5",".",".","1","."],
[".","4",".","3",".",".",".",".","."],
[".",".",".",".",".","3",".",".","1"],
["8",".",".",".",".",".",".","2","."],
[".",".","2",".","7",".",".",".","."],
[".","1","5",".",".",".",".",".","."],
[".",".",".",".",".","2",".",".","."],
[".","2",".","9",".",".",".",".","."],
[".",".","4",".",".",".",".",".","."]
]
00 01 02  03 04 05  06 07 08
10 11 12  13 14 15  16 17 18
20 21 22  23 24 25  26 27 28
30 32 32  33 34 35  36 37 38
step = 3
i = 0 i<step i++
    j = 0 j<step j++
*/ 