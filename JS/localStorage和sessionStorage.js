/**
 * localStorage 和 sessionStorage 的区别
 * 
 * 两者都是 Web Storage API 提供的浏览器存储机制，用于在客户端存储键值对数据
 */

// ========== 核心区别对比 ==========

/**
 * 1. 生命周期（最重要的区别）
 * 
 * localStorage:
 * - 持久化存储，除非手动清除，否则数据会一直存在
 * - 即使关闭浏览器标签页、窗口或重启浏览器，数据仍然保留
 * - 数据不会过期，需要手动删除
 * 
 * sessionStorage:
 * - 会话级存储，只在当前浏览器标签页/窗口有效
 * - 关闭标签页或窗口后，数据会被自动清除
 * - 刷新页面不会清除数据，但新开标签页会创建新的 sessionStorage
 */

/**
 * 2. 作用域
 * 
 * localStorage:
 * - 同源（协议、域名、端口相同）的所有标签页和窗口共享
 * - 可以在不同标签页之间共享数据
 * 
 * sessionStorage:
 * - 只在创建它的标签页/窗口中有效
 * - 不同标签页之间的 sessionStorage 是隔离的
 */

/**
 * 3. 存储容量
 * 
 * 两者都是约 5-10MB（取决于浏览器）
 * localStorage 和 sessionStorage 的容量限制相同
 */

/**
 * 4. API 方法
 * 
 * 两者使用完全相同的 API：
 * - setItem(key, value)  - 存储数据
 * - getItem(key)         - 获取数据
 * - removeItem(key)      - 删除指定数据
 * - clear()              - 清空所有数据
 * - key(index)           - 获取指定索引的键名
 * - length               - 获取存储项的数量
 */

// ========== 基本使用示例 ==========

console.log('=== localStorage 基本使用 ===\n');

// 1. 存储数据
localStorage.setItem('username', 'Alice');
localStorage.setItem('age', '25');
localStorage.setItem('user', JSON.stringify({ name: 'Bob', id: 123 })); // 对象需要序列化

// 2. 获取数据
console.log('username:', localStorage.getItem('username')); // Alice
console.log('age:', localStorage.getItem('age')); // 25
console.log('user:', JSON.parse(localStorage.getItem('user'))); // { name: 'Bob', id: 123 }

// 3. 获取所有键
console.log('所有键:', Object.keys(localStorage)); // ['username', 'age', 'user']

// 4. 获取存储项数量
console.log('存储项数量:', localStorage.length); // 3

// 5. 删除指定项
localStorage.removeItem('age');
console.log('删除 age 后:', localStorage.getItem('age')); // null

// 6. 清空所有数据
// localStorage.clear();

console.log('\n=== sessionStorage 基本使用 ===\n');

// sessionStorage 使用方式完全相同
sessionStorage.setItem('sessionId', 'abc123');
sessionStorage.setItem('tempData', 'temporary');
console.log('sessionId:', sessionStorage.getItem('sessionId')); // abc123

// ========== 生命周期演示 ==========

console.log('\n=== 生命周期演示 ===\n');

// localStorage - 持久化存储
localStorage.setItem('persistent', '我会一直存在');
console.log('localStorage 数据:', localStorage.getItem('persistent'));
// 即使关闭浏览器，这个数据仍然存在

// sessionStorage - 会话级存储
sessionStorage.setItem('session', '我只会存在当前会话');
console.log('sessionStorage 数据:', sessionStorage.getItem('session'));
// 关闭标签页后，这个数据会被清除

// ========== 作用域演示 ==========

console.log('\n=== 作用域演示 ===\n');

// localStorage 跨标签页共享
localStorage.setItem('shared', '所有标签页都能看到我');
console.log('localStorage 共享数据:', localStorage.getItem('shared'));
// 在同一个浏览器的其他标签页中也能访问这个数据

// sessionStorage 标签页隔离
sessionStorage.setItem('isolated', '只有当前标签页能看到我');
console.log('sessionStorage 隔离数据:', sessionStorage.getItem('isolated'));
// 在其他标签页中无法访问这个数据

// ========== 监听存储变化 ==========

console.log('\n=== 监听存储变化 ===\n');

// 监听 storage 事件（注意：只能监听到其他标签页/窗口的变化，不能监听当前页面的变化）
window.addEventListener('storage', (e) => {
  console.log('Storage 变化:', {
    key: e.key,           // 变化的键名
    oldValue: e.oldValue, // 旧值
    newValue: e.newValue, // 新值
    url: e.url,           // 触发变化的页面 URL
    storageArea: e.storageArea // localStorage 或 sessionStorage
  });
});

// 注意：storage 事件只在以下情况触发：
// 1. 其他标签页/窗口修改了 localStorage 或 sessionStorage
// 2. 当前页面无法监听到自己的修改

// ========== 跨标签页通信方案 ==========

/**
 * 虽然 sessionStorage 在不同标签页是隔离的，但可以通过以下方式实现跨标签页通信：
 * 
 * 1. localStorage + storage 事件（最常用）
 * 2. BroadcastChannel API（现代浏览器推荐）
 * 3. SharedWorker（复杂场景）
 * 4. postMessage（通过 window.open 打开的窗口）
 */

// ========== 方案 1: localStorage + storage 事件 ==========

/**
 * 原理：利用 localStorage 的跨标签页共享特性 + storage 事件监听
 * 优点：兼容性好，支持所有现代浏览器
 * 缺点：只能传递字符串，需要手动序列化/反序列化
 */

class CrossTabCommunication {
  constructor(channel = 'crossTabChannel') {
    this.channel = channel;
    this.listeners = new Map();
    this.init();
  }

  init() {
    // 监听 storage 事件
    window.addEventListener('storage', (e) => {
      // 只处理我们关心的 channel
      if (e.key === this.channel && e.newValue) {
        try {
          const message = JSON.parse(e.newValue);
          this.notifyListeners(message.type, message.data);
        } catch (error) {
          console.error('解析消息失败:', error);
        }
      }
    });

    // 监听当前页面的 localStorage 变化（通过定时器轮询或自定义事件）
    // 注意：storage 事件不会在当前页面触发，所以需要特殊处理
    this.setupLocalListener();
  }

  setupLocalListener() {
    // 使用自定义事件来模拟 storage 事件在当前页面的触发
    const originalSetItem = Storage.prototype.setItem;
    const self = this;
    
    Storage.prototype.setItem = function(key, value) {
      const oldValue = this.getItem(key);
      originalSetItem.call(this, key, value);
      
      // 如果是我们关心的 channel，触发自定义事件
      if (key === self.channel) {
        const event = new Event('storage');
        event.key = key;
        event.oldValue = oldValue;
        event.newValue = value;
        event.storageArea = this;
        window.dispatchEvent(event);
      }
    };
  }

  /**
   * 发送消息到所有标签页（包括当前标签页）
   */
  send(type, data) {
    const message = {
      type,
      data,
      timestamp: Date.now()
    };
    localStorage.setItem(this.channel, JSON.stringify(message));
    
    // 手动触发当前页面的监听（因为 storage 事件不会在当前页面触发）
    setTimeout(() => {
      this.notifyListeners(type, data);
    }, 0);
  }

  /**
   * 监听消息
   */
  on(type, callback) {
    if (!this.listeners.has(type)) {
      this.listeners.set(type, []);
    }
    this.listeners.get(type).push(callback);
  }

  /**
   * 移除监听
   */
  off(type, callback) {
    if (this.listeners.has(type)) {
      const callbacks = this.listeners.get(type);
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  /**
   * 通知所有监听者
   */
  notifyListeners(type, data) {
    if (this.listeners.has(type)) {
      this.listeners.get(type).forEach(callback => {
        try {
          callback(data);
        } catch (error) {
          console.error('监听器执行错误:', error);
        }
      });
    }
  }

  /**
   * 清除所有监听
   */
  clear() {
    this.listeners.clear();
    localStorage.removeItem(this.channel);
  }
}

// ========== 方案 2: BroadcastChannel API ==========

/**
 * 原理：使用浏览器原生的 BroadcastChannel API
 * 优点：API 简洁，性能好，支持对象直接传递
 * 缺点：IE 不支持，需要 polyfill
 */

class BroadcastChannelCommunication {
  constructor(channelName = 'crossTabChannel') {
    // 检查浏览器支持
    if (typeof BroadcastChannel === 'undefined') {
      console.warn('BroadcastChannel 不支持，降级到 localStorage 方案');
      return new CrossTabCommunication(channelName);
    }
    
    this.channel = new BroadcastChannel(channelName);
    this.listeners = [];
  }

  /**
   * 发送消息
   */
  send(type, data) {
    this.channel.postMessage({
      type,
      data,
      timestamp: Date.now()
    });
  }

  /**
   * 监听消息
   */
  on(type, callback) {
    const handler = (event) => {
      if (event.data.type === type) {
        callback(event.data.data);
      }
    };
    this.channel.addEventListener('message', handler);
    this.listeners.push({ type, callback, handler });
  }

  /**
   * 移除监听
   */
  off(type, callback) {
    this.listeners = this.listeners.filter(listener => {
      if (listener.type === type && listener.callback === callback) {
        this.channel.removeEventListener('message', listener.handler);
        return false;
      }
      return true;
    });
  }

  /**
   * 关闭通道
   */
  close() {
    this.channel.close();
    this.listeners = [];
  }
}

// ========== 方案 3: SharedWorker（复杂场景） ==========

/**
 * SharedWorker 可以实现更复杂的跨标签页通信
 * 适合需要共享状态或进行复杂数据同步的场景
 * 
 * 需要创建 worker 文件，这里只展示使用方式
 */

// SharedWorker 使用示例（需要单独的 worker.js 文件）
/*
// worker.js
let ports = [];

self.addEventListener('connect', (e) => {
  const port = e.ports[0];
  ports.push(port);
  
  port.onmessage = (event) => {
    // 广播消息到所有连接的标签页
    ports.forEach(p => {
      if (p !== port) {
        p.postMessage(event.data);
      }
    });
  };
  
  port.start();
});

// 主页面使用
const worker = new SharedWorker('worker.js');
worker.port.onmessage = (e) => {
  console.log('收到消息:', e.data);
};
worker.port.postMessage({ type: 'hello', data: 'world' });
*/

// ========== 跨标签页通信使用示例 ==========

console.log('\n=== 跨标签页通信示例 ===\n');

// 示例 1: 使用 localStorage 方案
const comm1 = new CrossTabCommunication('myChannel');

// 监听消息
comm1.on('userLogin', (data) => {
  console.log('用户登录了:', data);
  // 可以在这里更新 UI，同步登录状态等
});

comm1.on('dataUpdate', (data) => {
  console.log('数据更新了:', data);
});

// 发送消息（会在所有标签页触发，包括当前标签页）
comm1.send('userLogin', { userId: 123, username: 'Alice' });
comm1.send('dataUpdate', { count: 42 });

// 示例 2: 使用 BroadcastChannel 方案（如果支持）
if (typeof BroadcastChannel !== 'undefined') {
  const comm2 = new BroadcastChannelCommunication('myBroadcastChannel');
  
  comm2.on('sync', (data) => {
    console.log('收到同步消息:', data);
  });
  
  comm2.send('sync', { action: 'refresh' });
}

// ========== 实际应用场景 ==========

/**
 * 场景 1: 用户登录状态同步
 * 当用户在标签页 A 登录后，标签页 B 自动更新登录状态
 */
class LoginSync {
  constructor() {
    this.comm = new CrossTabCommunication('loginSync');
    this.comm.on('login', (data) => {
      this.handleLogin(data);
    });
    this.comm.on('logout', () => {
      this.handleLogout();
    });
  }

  handleLogin(data) {
    console.log('同步登录状态:', data);
    // 更新本地状态、UI 等
    localStorage.setItem('user', JSON.stringify(data));
    // 触发自定义事件，通知应用其他部分
    window.dispatchEvent(new CustomEvent('userLogin', { detail: data }));
  }

  handleLogout() {
    console.log('同步登出状态');
    localStorage.removeItem('user');
    window.dispatchEvent(new CustomEvent('userLogout'));
  }

  notifyLogin(data) {
    this.comm.send('login', data);
  }

  notifyLogout() {
    this.comm.send('logout', {});
  }
}

/**
 * 场景 2: 购物车同步
 * 在标签页 A 添加商品，标签页 B 自动更新购物车
 */
class CartSync {
  constructor() {
    this.comm = new CrossTabCommunication('cartSync');
    this.comm.on('cartUpdate', (cart) => {
      this.updateCart(cart);
    });
  }

  updateCart(cart) {
    console.log('购物车已更新:', cart);
    // 更新购物车 UI
    // 可以触发自定义事件
    window.dispatchEvent(new CustomEvent('cartUpdated', { detail: cart }));
  }

  addItem(product) {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push(product);
    localStorage.setItem('cart', JSON.stringify(cart));
    this.comm.send('cartUpdate', cart);
  }
}

/**
 * 场景 3: 页面数据同步
 * 在标签页 A 修改数据，标签页 B 自动刷新
 */
class DataSync {
  constructor() {
    this.comm = new CrossTabCommunication('dataSync');
    this.comm.on('refresh', () => {
      this.refreshData();
    });
  }

  refreshData() {
    console.log('数据需要刷新');
    // 重新获取数据
    // fetchData().then(data => updateUI(data));
  }

  notifyChange() {
    this.comm.send('refresh', {});
  }
}

// ========== 封装工具类 ==========

/**
 * localStorage 工具类
 */
class LocalStorageUtil {
  /**
   * 设置数据（自动处理对象序列化）
   */
  static set(key, value) {
    try {
      const valueToStore = typeof value === 'object' ? JSON.stringify(value) : value;
      localStorage.setItem(key, valueToStore);
      return true;
    } catch (e) {
      console.error('localStorage 存储失败:', e);
      return false;
    }
  }

  /**
   * 获取数据（自动处理对象反序列化）
   */
  static get(key, defaultValue = null) {
    try {
      const item = localStorage.getItem(key);
      if (item === null) return defaultValue;
      
      // 尝试解析为 JSON，如果失败则返回原始字符串
      try {
        return JSON.parse(item);
      } catch {
        return item;
      }
    } catch (e) {
      console.error('localStorage 读取失败:', e);
      return defaultValue;
    }
  }

  /**
   * 删除数据
   */
  static remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (e) {
      console.error('localStorage 删除失败:', e);
      return false;
    }
  }

  /**
   * 清空所有数据
   */
  static clear() {
    try {
      localStorage.clear();
      return true;
    } catch (e) {
      console.error('localStorage 清空失败:', e);
      return false;
    }
  }

  /**
   * 检查是否支持 localStorage
   */
  static isSupported() {
    try {
      const test = '__localStorage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch {
      return false;
    }
  }
}

/**
 * sessionStorage 工具类（API 相同）
 */
class SessionStorageUtil {
  static set(key, value) {
    try {
      const valueToStore = typeof value === 'object' ? JSON.stringify(value) : value;
      sessionStorage.setItem(key, valueToStore);
      return true;
    } catch (e) {
      console.error('sessionStorage 存储失败:', e);
      return false;
    }
  }

  static get(key, defaultValue = null) {
    try {
      const item = sessionStorage.getItem(key);
      if (item === null) return defaultValue;
      
      try {
        return JSON.parse(item);
      } catch {
        return item;
      }
    } catch (e) {
      console.error('sessionStorage 读取失败:', e);
      return defaultValue;
    }
  }

  static remove(key) {
    try {
      sessionStorage.removeItem(key);
      return true;
    } catch (e) {
      console.error('sessionStorage 删除失败:', e);
      return false;
    }
  }

  static clear() {
    try {
      sessionStorage.clear();
      return true;
    } catch (e) {
      console.error('sessionStorage 清空失败:', e);
      return false;
    }
  }

  static isSupported() {
    try {
      const test = '__sessionStorage_test__';
      sessionStorage.setItem(test, test);
      sessionStorage.removeItem(test);
      return true;
    } catch {
      return false;
    }
  }
}

// ========== 工具类使用示例 ==========

console.log('\n=== 工具类使用示例 ===\n');

// 使用工具类存储对象
LocalStorageUtil.set('user', { name: 'Alice', age: 25 });
const user = LocalStorageUtil.get('user');
console.log('存储的对象:', user); // { name: 'Alice', age: 25 }

// 检查支持情况
console.log('localStorage 支持:', LocalStorageUtil.isSupported()); // true
console.log('sessionStorage 支持:', SessionStorageUtil.isSupported()); // true

// ========== 使用场景建议 ==========

/**
 * localStorage 适用场景：
 * 1. 用户偏好设置（主题、语言等）
 * 2. 购物车数据（需要跨标签页同步）
 * 3. 登录 token（需要持久化）
 * 4. 缓存数据（减少服务器请求）
 * 5. 表单草稿（用户关闭浏览器后仍保留）
 */

/**
 * sessionStorage 适用场景：
 * 1. 临时表单数据（不需要跨标签页）
 * 2. 单次会话的临时状态
 * 3. 敏感信息（关闭标签页后自动清除）
 * 4. 页面刷新时需要保留的数据
 * 5. 单页应用的临时状态管理
 */

// ========== 注意事项 ==========

/**
 * 1. 存储限制
 * - 容量约 5-10MB，超出会抛出 QuotaExceededError
 * - 存储前应该检查容量
 */

/**
 * 2. 数据类型
 * - 只能存储字符串
 * - 对象需要 JSON.stringify() 序列化
 * - 读取时需要用 JSON.parse() 反序列化
 */

/**
 * 3. 同步操作
 * - 所有操作都是同步的，会阻塞主线程
 * - 大量数据操作可能影响性能
 */

/**
 * 4. 隐私模式
 * - 某些浏览器的隐私模式下可能不支持或限制使用
 * - 应该先检查是否支持再使用
 */

/**
 * 5. 安全性
 * - 不要存储敏感信息（密码、信用卡号等）
 * - 容易受到 XSS 攻击
 * - 建议对存储的数据进行加密
 */

// ========== 实际应用示例 ==========

console.log('\n=== 实际应用示例 ===\n');

// 示例 1: 记住用户偏好
function saveUserPreference(theme, language) {
  LocalStorageUtil.set('preferences', { theme, language });
}

function getUserPreference() {
  return LocalStorageUtil.get('preferences', { theme: 'light', language: 'zh' });
}

// 示例 2: 购物车（跨标签页同步）
function addToCart(product) {
  const cart = LocalStorageUtil.get('cart', []);
  cart.push(product);
  LocalStorageUtil.set('cart', cart);
}

function getCart() {
  return LocalStorageUtil.get('cart', []);
}

// 示例 3: 表单草稿（页面刷新保留）
function saveDraft(formData) {
  sessionStorage.setItem('formDraft', JSON.stringify(formData));
}

function loadDraft() {
  const draft = sessionStorage.getItem('formDraft');
  return draft ? JSON.parse(draft) : null;
}

// 示例 4: 登录状态（持久化）
function saveLoginToken(token) {
  LocalStorageUtil.set('token', token);
}

function getLoginToken() {
  return LocalStorageUtil.get('token');
}

function clearLoginToken() {
  LocalStorageUtil.remove('token');
}

// ========== 总结对比表 ==========

/**
 * ┌─────────────────┬──────────────────┬─────────────────────┐
 * │     特性        │   localStorage   │   sessionStorage    │
 * ├─────────────────┼──────────────────┼─────────────────────┤
 * │ 生命周期        │ 永久（手动清除）  │ 会话结束自动清除     │
 * │ 作用域          │ 同源所有标签页    │ 仅当前标签页         │
 * │ 存储容量        │ 约 5-10MB        │ 约 5-10MB           │
 * │ API 方法        │ 完全相同         │ 完全相同             │
 * │ 适用场景        │ 持久化数据       │ 临时会话数据         │
 * │ 跨标签页共享    │ ✅ 是            │ ❌ 否                │
 * │ 关闭标签页保留  │ ✅ 是            │ ❌ 否                │
 * └─────────────────┴──────────────────┴─────────────────────┘
 */

// ========== 跨标签页通信总结 ==========

/**
 * 重要说明：虽然 sessionStorage 在不同标签页是隔离的，但可以通过以下方式实现跨标签页通信：
 * 
 * 1. localStorage + storage 事件（推荐，兼容性最好）
 *    - 利用 localStorage 的跨标签页共享特性
 *    - 通过 storage 事件监听其他标签页的变化
 *    - 需要特殊处理当前页面的变化（因为 storage 事件不会在当前页面触发）
 * 
 * 2. BroadcastChannel API（现代浏览器推荐）
 *    - 浏览器原生 API，性能更好
 *    - 支持对象直接传递，无需序列化
 *    - IE 不支持，需要 polyfill 或降级方案
 * 
 * 3. SharedWorker（复杂场景）
 *    - 适合需要共享状态或进行复杂数据同步的场景
 *    - 需要单独的 worker 文件
 *    - 实现相对复杂
 * 
 * 4. postMessage（特定场景）
 *    - 适用于通过 window.open 打开的窗口
 *    - 需要维护窗口引用
 * 
 * 选择建议：
 * - 一般场景：使用 localStorage + storage 事件（方案 1）
 * - 现代浏览器：优先使用 BroadcastChannel API（方案 2）
 * - 复杂场景：考虑 SharedWorker（方案 3）
 */
