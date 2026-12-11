const  { contextBridge, ipcRenderer } = require("electron")
contextBridge.exposeInMainWorld('versions', {
    node: () => process.versions.node,
    chrome: () => process.versions.chrome,
    electron: () => process.versions.electron,
    ping: () => ipcRenderer.invoke('ping') // 渲染进程向主进程发送通知
})