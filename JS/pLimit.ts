/* 
限制最大并发请求数量，
@param urls 请求地址
@param maxCount 并发数量
@returns 按顺序返回结果

*/
function concurRequest(urls: string[], maxCount: number): Promise<any[]> {
  /* 
    计数器：表示已经完成的请求的数量
    索引：表示下一个要发送的请求
    其中一个请求，请求成功｜结束，都需要返回对应的结果，其次，可以添加新的请求
    当索引 < urls 数组长度 &&  计数器 < maxCount 时，发送新的请求
    请求完成后，将结果存储到对应位置，减少并发计数器
   */ 
  return new Promise(resolve => {
    if (!urls || !urls.length) {
      resolve([])
      return
    }
    const results: any = new Array(urls.length)
    let completedCount = 0
    let currentIndex = 0 // 当前要处理的 URL 索引
    function startNextRequest() {
      // 当所有的请求全部完成
      if (completedCount === urls.length) {
        resolve(results)
        return
      }
      const index = currentIndex
      const url = urls[index]
      currentIndex++

      fetch(url).then(data => {
        results[index] = data
        completedCount++
        if (completedCount === urls.length) {
          resolve(results)
        } else {
          startNextRequest()
        }
      }).catch(err => {
        results[index] = err
        completedCount++
        if (completedCount === urls.length) {
          resolve(results)
        } else {
          startNextRequest()
        }
      })
    }
    const initCount = Math.min(maxCount, urls.length)
    for (let i = 0; i < initCount; i++) {
      startNextRequest()
    }
  })
}