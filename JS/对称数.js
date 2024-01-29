let result = []
for (let i = 1; i <= 10000; i++) {
    let origin = "" + i;
    let reverse = origin.split("").reverse().join("")
    if (origin === reverse && i > 10) {
        result.push(i)
    }
}
console.log(result)

function isSymmetryNum(start, end) {
    for (var i = start; i < end + 1; i++) {
        var iInversionNumber = +(i.toString().split("").reverse().join(""));

        if (iInversionNumber === i && i > 10) {
            console.log(i);
        }

    }
}
isSymmetryNum(1, 10000);
