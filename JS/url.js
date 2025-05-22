function parseUrl(url) {
    let protocol = '', hostname = '', port = '', path = '', query = '', hash = '';
    let remaining = url;
    const protocolIndex = remaining.indexOf("://")
    // 解析协议
    if (protocolIndex !== -1) {
        protocol = remaining.slice(0, protocolIndex)
        remaining = remaining.slice(protocolIndex + 3)
    }
    // 解析哈希
    const hashIndex = remaining.indexOf("#")
    if (hashIndex !== -1) {
        hash = remaining.slice(hashIndex + 1)
    }
    // 解析主机名
}