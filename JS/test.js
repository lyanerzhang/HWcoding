Promise.resolve('1')
  .then(res => {
    console.log(res)
  })
  .finally(() => {
    console.log('finally')
  })
Promise.resolve('2')
  .finally(() => {
    console.log('finally2')
  	return '我是finally2返回的值'
  })
  .then(res => {
    console.log('finally2后面的then函数', res)
  })
/*
async1 start
async2
start
async1 end
timer2
timer1
timer3


srcipt start
async1 start
promise1
srcipt end
promise1 resolve
async1 success
async1 end


*/