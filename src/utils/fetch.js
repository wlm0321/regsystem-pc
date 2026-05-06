import axios from 'axios'
import {
  Message
} from 'element-ui'
import store from '../store'
import config from '@/utils/config'
import {
  getToken,
  setToken,
  removeToken
} from '@/utils/auth' // 验权
var params = {}
// 字符串参数 转 json
function xxxToJson(str) {
  var t
  var n
  var r
  var i = str
  var json = {}
  t = i.split('&')
  r = null
  n = null
  for (var o in t) {
    var u = t[o].indexOf('=')
    // eslint-disable-next-line no-unused-expressions
    u !== -1 && (r = t[o].substr(0, u),
    n = t[o].substr(u + 1),
    // @ts-ignore
    json[r] = n)
  }
  return json
}
// 创建axios实例
const service = axios.create({
  baseURL: config.BASE_API, // api的base_url
  headers: {
    'Content-Type': 'application/x-www-form-urlencoded'
  },
  timeout: 30000, // 请求超时时间
  transformRequest: [function(data) {
    // Do whatever you want to transform the data
    let ret = ''
    // for (const it in data) {
    //   ret += encodeURIComponent(it) + '=' + encodeURIComponent(data[it]) + '&'
    // }
    params = data
    for (const key in params) {
      const newKey = encodeURIComponent(key)
      // 检查value值 如果值为数组或对象 先转成Json字符串 再传值
      let newValue = ''
      if (typeof data[key] === 'object' && data[key] !== null && data[key] !== undefined) {
        // console.log('监测到对象元素' + key)
        newValue = encodeURIComponent(JSON.stringify(data[key]))
      } else {
        newValue = encodeURIComponent(data[key])
      }
      ret += newKey + '=' + newValue + '&'
    }

    ret = ret.substring(0, ret.length - 1)
    return ret
  }]
})

// request拦截器
service.interceptors.request.use(config => {
  if (store.getters.token) {
    config.headers['Authorization'] = 'Bearer ' + store.getters.token // 让每个请求携带自定义token 请根据实际情况自行修改
  } else if (getToken()) {
    config.headers['Authorization'] = 'Bearer ' + getToken() // 让每个请求携带自定义token 请根据实际情况自行修改
  }
  return config
}, error => {
  Promise.reject(error)
})
// respone拦截器
service.interceptors.response.use(
  response => {
    /**
     * code为非20000是抛错 可结合自己业务进行修改
     */
    const res = response.data
    if (res.status !== 'succ') {
      console.log(res)
      // 50008:非法的token; 50012:其他客户端登录了;  50014:Token 过期了;
      if (res.code === 40001) {
        Message({
          message: '登录失效请重新登录',
          type: 'error',
          duration: 3000
        })
        // console.log(location.href.indexOf('third/screen'))
        if (location.href.indexOf('third/screen') === -1) { //
          store.dispatch('FedLogOut').then(() => {
            location.reload() // 为了重新实例化vue-router对象 避免bug
          })
        } else { // 第三方 登录失效 移出token 防止进入
          removeToken()
        }
      } else if (res.code === 40002) { // 临时失效-无感刷新token
        const config = response.config
        const url = config.url
        const requestData = xxxToJson(decodeURIComponent(config.data))
        // 新token存在message中
        // let newToken = data.message
        store.commit('SET_TOKEN', res.message)
        setToken(res.message)
        // 重新发送请
        return service({
          url: url,
          method: 'post',
          data: requestData
        })
      } else if (res.code === 40006) {
        Message({
          message: '请联系中天智晗方进行相关配置',
          type: 'error',
          duration: 3 * 1000
        })
        return res
      } else if (res.code === 50000) {
        Message({
          message: res.message,
          type: 'error',
          duration: 3 * 1000
        })
        return res
      } else {
        Message({
          message: res.message,
          type: 'error',
          duration: 5 * 1000
        })
        return res
      }
      return Promise.reject(new Error(res.message))
    } else {
      return response.data
    }
  },
  error => {
    console.log('err' + error) // for debug
    Message({
      message: error.message,
      type: 'error',
      duration: 5 * 1000
    })
    return Promise.reject(error)
  }
)

export default service
