const { app, BrowserWindow, ipcMain } = require('electron')

const path = require('node:path')

const createWindow = () => {
  const win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
        preload: path.join(__dirname, 'preload.js')
        // __dirname: 字符串指向当前正在执行的脚本的路径，在本例中指向的是根文件夹
        // path.join: 将多个路径联结在一起，创建一个跨平台的路径字符串 
    }
  })

  win.loadFile('index.html')
}

app.whenReady().then(() => {
  ipcMain.handle('ping', () => 'pong') // 主进程接收到请求通知，完成处理结果，并返回
  createWindow()
})