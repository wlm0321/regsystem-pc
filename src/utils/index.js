const math = require('mathjs')
import { commonEnums, enumsForPlatform } from '@/api/config'
import { Message } from 'element-ui'
// 获取指定时间的前、后多少天的日期
//  获取当前日期前后多少天的日期，之前多少天传正数，后面多少天传负数，今天传0，
//  num为传入的数字， time为传入的指定日期，如果time不传，则默认为当前时间
export function getBeforeDate(num, time) {
  const n = num
  let d = ''
  if (time) {
    d = new Date(time)
  } else {
    d = new Date()
  }
  let year = d.getFullYear()
  let mon = d.getMonth() + 1
  let day = d.getDate()
  if (day <= n) {
    if (mon > 1) {
      mon = mon - 1
    } else {
      year = year - 1
      mon = 12
    }
  }
  d.setDate(d.getDate() - n)
  year = d.getFullYear()
  mon = d.getMonth() + 1
  day = d.getDate()
  const s = year + '-' + (mon < 10 ? ('0' + mon) : mon) + '-' + (day < 10 ? ('0' + day) : day)
  return s
}
export function parseTime(time, cFormat) {
  if (arguments.length === 0 || !time) {
    return null
  }
  const format = cFormat || '{y}-{m}-{d} {h}:{i}:{s}'
  let date
  if (typeof time === 'object') {
    date = time
  } else {
    if ((typeof time === 'string')) {
      if ((/^[0-9]+$/.test(time))) {
        // support "1548221490638"
        time = parseInt(time)
      } else {
        // support safari
        // https://stackoverflow.com/questions/4310953/invalid-date-in-safari
        time = time.replace(new RegExp(/-/gm), '/')
      }
    }
    if ((typeof time === 'number') && (time.toString().length === 10)) {
      time = time * 1000
    }
    date = new Date(time)
  }
  const formatObj = {
    y: date.getFullYear(),
    m: date.getMonth() + 1,
    d: date.getDate(),
    h: date.getHours(),
    i: date.getMinutes(),
    s: date.getSeconds(),
    a: date.getDay()
  }
  const time_str = format.replace(/{([ymdhisa])+}/g, (result, key) => {
    const value = formatObj[key]
    // Note: getDay() returns 0 on Sunday
    if (key === 'a') { return ['日', '一', '二', '三', '四', '五', '六'][value] }
    return value.toString().padStart(2, '0')
  })
  return time_str
}
export function formatTime(time, option) {
  if (('' + time).length === 10) {
    time = parseInt(time) * 1000
  } else {
    time = +time
  }
  const d = new Date(time)
  const now = Date.now()
  const diff = (now - d) / 1000
  if (diff < 30) {
    return '刚刚'
  } else if (diff < 3600) {
    // less 1 hour
    return Math.ceil(diff / 60) + '分钟前'
  } else if (diff < 3600 * 24) {
    return Math.ceil(diff / 3600) + '小时前'
  } else if (diff < 3600 * 24 * 2) {
    return '1天前'
  }
  if (option) {
    return parseTime(time, option)
  } else {
    return (
      d.getMonth() +
      1 +
      '月' +
      d.getDate() +
      '日' +
      d.getHours() +
      '时' +
      d.getMinutes() +
      '分'
    )
  }
}
export function calculateNum(value) { // 解决精度丢失问题
  const precision = 14
  return Number(math.format(value, precision))
}
export function param2Obj(url) {
  const search = decodeURIComponent(url.split('?')[1]).replace(/\+/g, ' ')
  if (!search) {
    return {}
  }
  const obj = {}
  const searchArr = search.split('&')
  searchArr.forEach(v => {
    const index = v.indexOf('=')
    if (index !== -1) {
      const name = v.substring(0, index)
      const val = v.substring(index + 1, v.length)
      obj[name] = val
    }
  })
  return obj
}
// 转换价格
export function parsePrice(price) {
  return parseInt((Math.floor(price * 100) / 100) * 100)
}
// 深拷贝
export function deepClone(val) {
  return JSON.parse(JSON.stringify(val))
}
// 赋值
export function setVal(post, data) {
  for (const i in post) {
    for (const a in data) {
      if (i === a) {
        post[i] = data[a]
      }
    }
  }
}
// 过滤地区数4级children未null
export function filterArea(data) {
  const areaData = data.filter(item => {
    if (item.children && item.children.length > 0) {
      item.children = this.filterArea(item.children)
      return true
    } else {
      item.children = null
      return true
    }
  })
  return areaData
}

// 重置值
export function resetVal(data) {
  for (const a in data) {
    data[a] = ''
  }
}
/**
 * 存储localStorage
 */
export const setStore = (name, content) => {
  if (!name) return
  if (typeof content !== 'string') {
    content = JSON.stringify(content)
  }
  window.localStorage.setItem(name, content)
}
/**
 * 获取localStorage
 */
export const getStore = name => {
  if (!name) return
  if (typeof name !== 'string') {
    return JSON.parse(window.localStorage.getItem(name))
  } else {
    return window.localStorage.getItem(name)
  }
}
// 删除localStorage
export const removeStore = name => {
  window.localStorage.removeItem(name)
}
export function downloadFile(url, filename, callback) {
  /**
   * 获取 blob
   * @param  {String} url 目标文件地址
   * @return {Promise}
   */
  function getBlob(url) {
    return new Promise(resolve => {
      const xhr = new XMLHttpRequest()
      xhr.open('GET', url, true)
      xhr.responseType = 'blob'
      xhr.onload = () => {
        if (xhr.status === 200) {
          resolve(xhr.response)
        }
      }
      xhr.send()
    })
  }
  /**
   * 保存
   * @param  {Blob} blob
   * @param  {String} filename 想要保存的文件名称
   */
  const getSuffix = (val) => {
    let out = ''
    var index1 = val.lastIndexOf('.')
    var index2 = val.length
    out = '.' + val.substring(index1 + 1, index2)
    return out
  }
  function saveAs(blob, filename, url) {
    if (window.navigator.msSaveOrOpenBlob) {
      window.navigator.msSaveBlob(blob, filename + getSuffix(url))
    } else {
      const link = document.createElement('a')
      const body = document.querySelector('body')
      link.href = window.URL.createObjectURL(blob)
      link.download = filename
      // fix Firefox
      link.style.display = 'none'
      body.appendChild(link)
      link.click()
      body.removeChild(link)

      window.URL.revokeObjectURL(link.href)
    }
    if (callback) {
      callback()
    }
  }
  getBlob(url).then(blob => {
    saveAs(blob, filename, url)
  })
}
export const getSuffix = (val) => {
  let out = ''
  var index1 = val.lastIndexOf('.')
  var index2 = val.length
  out = '.' + val.substring(index1 + 1, index2)
  return out
}

export const _commonEnums = async(val, id) => {
  let postData
  if (id) {
    postData = {
      enumType: val,
      projectId: id
    }
  } else {
    postData = {
      enumType: val
    }
  }
  const data = await commonEnums(postData)
  if (data.code === 20000) {
    return data.data.array
  } else {
    return false
  }
}
export const _enumsForPlatform = async(val, projectId) => {
  const postData = {
    type: val,
    projectId: projectId
  }
  const data = await enumsForPlatform(postData)
  if (data.code === 20000) {
    return data.data.array
  } else {
    return false
  }
}
export function debounce(fn, delay) {
  let timer
  return function() {
    if (timer) {
      clearTimeout(timer)
    }
    timer = setTimeout(() => {
      fn()
    }, delay)
  }
}
export function messageHint() {
  Message.warning('请填写必填项')
}
export function appSource() { // 判断设备是Android 还是 IOS
  const u = navigator.userAgent
  const isiOS = !!u.match(/\(i[^;]+;( U;)? CPU.+Mac OS X/)
  if (isiOS) {
    return 'ios'
  } else {
    return 'andriod'
  }
}
export function initScreen() {
  const windowWidth = document.documentElement.clientWidth || document.body.clientWidth
  // console.log(windowWidth / 1920)
  return windowWidth / 1920
}
export function templateExport(url) {
  const downloadElement = document.createElement('a')
  downloadElement.href = url
  document.body.appendChild(downloadElement)
  downloadElement.click()
  document.body.removeChild(downloadElement)
  return true
}
export default {
  calculateNum,
  parseTime,
  formatTime,
  param2Obj,
  parsePrice,
  deepClone,
  setVal,
  resetVal,
  setStore,
  getStore,
  removeStore,
  downloadFile,
  filterArea,
  _commonEnums,
  _enumsForPlatform,
  messageHint,
  appSource,
  getBeforeDate,
  initScreen,
  debounce,
  templateExport
}
