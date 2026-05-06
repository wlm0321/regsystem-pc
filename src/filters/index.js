import { allEnums } from '@/utils/enums'
function pluralize(time, label) {
  if (time === 1) {
    return time + label
  }
  return time + label + 's'
}
export function timeAgo(time) {
  const between = Date.now() / 1000 - Number(time)
  if (between < 3600) {
    return pluralize(~~(between / 60), ' minute')
  } else if (between < 86400) {
    return pluralize(~~(between / 3600), ' hour')
  } else {
    return pluralize(~~(between / 86400), ' day')
  }
}
export function parseTime(time, cFormat, symbol = '') {
  // console.log(time, cFormat, symbol)
  if (!time) {
    return symbol
  }
  if (arguments.length === 0) {
    return null
  }
  if ((time + '').length === 10) {
    time = +time * 1000
  }
  const format = cFormat || '{y}-{m}-{d} {h}:{i}:{s}'
  let date
  if (typeof time === 'object') {
    date = time
  } else {
    date = new Date(parseInt(time))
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
  const time_str = format.replace(/{(y|m|d|h|i|s|a)+}/g, (result, key) => {
    let value = formatObj[key]
    if (key === 'a') return ['一', '二', '三', '四', '五', '六', '日'][value - 1]
    if (result.length > 0 && value < 10) {
      value = '0' + value
    }
    return value || 0
  })
  return time_str
}
export function formatTime(time, option) {
  time = +time * 1000
  const d = new Date(time)
  const now = Date.now()
  const diff = (now - d) / 1000
  if (diff < 30) {
    return '刚刚'
  } else if (diff < 3600) { // less 1 hour
    return Math.ceil(diff / 60) + '分钟前'
  } else if (diff < 3600 * 24) {
    return Math.ceil(diff / 3600) + '小时前'
  } else if (diff < 3600 * 24 * 2) {
    return '1天前'
  }
  if (option) {
    return parseTime(time, option)
  } else {
    return d.getMonth() + 1 + '月' + d.getDate() + '日' + d.getHours() + '时' + d.getMinutes() + '分'
  }
}
/* 数字 格式化*/
export function nFormatter(num, digits) {
  const si = [
    { value: 1E18, symbol: 'E' },
    { value: 1E15, symbol: 'P' },
    { value: 1E12, symbol: 'T' },
    { value: 1E9, symbol: 'G' },
    { value: 1E6, symbol: 'M' },
    { value: 1E3, symbol: 'k' }
  ]
  for (let i = 0; i < si.length; i++) {
    if (num >= si[i].value) {
      return (num / si[i].value + 0.1).toFixed(digits).replace(/\.0+$|(\.[0-9]*[1-9])0+$/, '$1') + si[i].symbol
    }
  }
  return num.toString()
}
export function html2Text(val) {
  const div = document.createElement('div')
  div.innerHTML = val
  return div.textContent || div.innerText
}
// 返回数组相同字段 val : 后台返回字段(字符串 || []) array数组 key对应字段 name:返回字段 multiple:是否多选
export function filterArrayField(val, array, key, name, multiple = false) {
  let out = '未填写'
  if (!val) {
    return out
  }
  if (array && array.length > 0) {
    if (!multiple) {
      array.map(j => {
        if (j[key] === val) {
          out = j[name]
        }
        return out
      })
    } else {
      const obj = []
      array.map(j => {
        if (val.includes(j[key])) {
          obj.push(j[name])
          out = obj
        }
        return out
      })
    }
  } else {
    return out
  }
  if (!multiple) { // 单选
    return out
  } else {
    if (val && !val.length) { // 多选 传进来空数组
      return out
    } else {
      return out.join(',')
    }
  }
}
export function toThousandslsFilter(num) {
  return (+num || 0).toString().replace(/^-?\d+/g, m => m.replace(/(?=(?!\b)(\d{3})+$)/g, ','))
}
export function transArr(value, key) {
  let out = ''
  if (!key) {
    out = value.join('，')
  } else {
    value.map(v => {
      out += v[key] + '，'
    })
    out = out.substr(0, out.length - 1)
  }
  return out
}
export function enums(value, str) {
  let out = ''
  let arr = []
  for (const i in allEnums) {
    if (str === i) {
      arr = allEnums[i]
    }
  }
  const match = arr.filter(item => {
    return item.value === value
  })[0]
  out = match ? match.label : ''
  return out
}

export function isExist(value) {
  let out = '未填写'
  if (value) {
    out = value
  }
  return out
}
export function textToHtml(value) {
  const out = value.replace(/\r\n/ig, '<br/>')

  return out
}
export function secretPhone(value) {
  const out = value.substr(0, 3) + '****' + value.substr(7)
  return out
}
export function monthToAge(value) {
  let out = ''
  if (value) {
    out = Math.floor(value / 12) + '岁' + (value % 12) + '月'
  } else {
    out = value
  }
  return out
}
export function fixone(value) {
  let out = value
  out = (Math.floor(out / 10) / 10).toFixed(1)
  return out
}
// 获取出生年龄，周岁、月、天、时、分、秒
export function getGrowAge(birthday) {
  var now = new Date()
  var year = now.getFullYear()
  var month = now.getMonth() + 1

  var myDate = new Date(birthday)
  var myYear = myDate.getFullYear()
  var myMonth = myDate.getMonth() + 1

  var gapMonth = month - myMonth
  if (gapMonth < 0) {
    year -= 1
    gapMonth = 12 - myMonth + month
  }
  var gapYear = year - myYear
  if (gapYear < 0) {
    gapYear = 0
  }
  var dateStr = gapYear + '岁 ' + (gapMonth < 10 ? ('0' + gapMonth) : gapMonth) + '月 '
  return dateStr
}
