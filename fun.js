function promiseFinall(callback) {
  const P = this.constructor
  return this.then(
    (value) => P.resolve(callback()).then(() => value),
  )
}

const arr = ['4.3.5','4.3.4.5','2.3.3','0.302.1','0.1.1']
function sortVersion() {
  return arr.sort((a, b) => {
    let aparts = a.split('.')
    let bparts = b.split('.')
    let maxLen = Math.max(aparts.length, bparts.length)
    for (let i = 0; i < maxLen; i++) {
      let anum = aparts[i] || 0
      let bnum = bparts[i] || 0
      if (anum !== bnum) {
        return anum - bnum
      }
    }
    return 0
  })
}
console.log(sortVersion())