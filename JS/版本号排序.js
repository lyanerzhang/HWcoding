/* 
有一组版本号如下['0.1.1', '2.3.3', '0.302.1', '4.2', '4.3.5', '4.3.4.5']。
现在需要对其进行排序，排序的结果为 ['4.3.5','4.3.4.5','2.3.3','0.302.1','0.1.1']
*/
function sortVersion(arr) {
    return arr.sort((a, b) => {
        let avers = a.split(".")
        let bvers = b.split(".")
        let maxLen = Math.max(avers.length, bvers.length)
        for (let i = 0; i < maxLen; i++) {
            let numA = parseInt(avers[i] || 0)
            let numB = parseInt(bvers[i] || 0)
            if (numA !== numB) {
                return numA - numB
            }
        }
        return avers.length - bvers.length
    })
}
console.log(sortVersion(['1.1.1', '1.1.3', '0.302.1', '4.2', '4.3.5', '4.3.4.5']))