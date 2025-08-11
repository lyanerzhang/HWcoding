// URL：http://item.taobao.com/item.htm?a=1&b=2&c=&d=xxx&e
let URL = "http://item.taobao.com/item.htm?a=1&b=2&c=&d=xxx&e"
function serilizeUrl(url) {
    let params = url.split("?")[1]
    let map = params.split("&")
    let result = {}
    for (let i = 0; i < map.length; i++) {
        let key = map[i].split("=")[0]
        let value = map[i].split("=")[1]
        result[key] = value
    }
}
serilizeUrl(URL)