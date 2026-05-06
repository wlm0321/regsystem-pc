export function isExternal(path) {
  return /^(https?:|mailto:|tel:)/.test(path)
}
export function validUsername(str) {
  const valid_map = ['admin', 'editor']
  return valid_map.indexOf(str.trim()) >= 0
}
export function isvalidUsername(str) {
  const valid_map = ['admin', 'editor']
  return valid_map.indexOf(str.trim()) >= 0
}
/* 合法uri*/
export function validateURL(textval) {
  const urlregex = /^(https?|ftp):\/\/([a-zA-Z0-9.-]+(:[a-zA-Z0-9.&%$-]+)*@)*((25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9][0-9]?)(\.(25[0-5]|2[0-4][0-9]|1[0-9]{2}|[1-9]?[0-9])){3}|([a-zA-Z0-9-]+\.)*[a-zA-Z0-9-]+\.(com|edu|gov|int|mil|net|org|biz|arpa|info|name|pro|aero|coop|museum|[a-zA-Z]{2}))(:[0-9]+)*(\/($|[a-zA-Z0-9.,?'\\+&%$#=~_-]+))*$/
  return urlregex.test(textval)
}
/* 小写字母*/
export function validateLowerCase(str) {
  const reg = /^[a-z]+$/
  return reg.test(str)
}
/* 大写字母*/
export function validateUpperCase(str) {
  const reg = /^[A-Z]+$/
  return reg.test(str)
}
/* 大小写字母*/
export function validatAlphabets(str) {
  const reg = /^[A-Za-z]+$/
  return reg.test(str)
}
/* 验证手机号*/
export function isvalidatePhone(str) {
  const reg = /^1[1,2,3,4,5,6,7,8,9]\d{9}$/
  return reg.test(str)
}
// *邮箱*/
export function isvalidateEmail(str) {
  const reg = /^([a-zA-Z0-9_\.\-])+\@(([a-zA-Z0-9\-])+\.)+([a-zA-Z0-9]{2,4})+$/
  return reg.test(str)
}
// export function figureLetter(value) { // 只能输入中文
//   const data = value.replace(/[^A-Za-z0-9]/g, '')
//   return data
// }
export function figure(value) { // 只能输入数字
  return value.replace(/[^\d]/g, '')
}
export function positiveInteger(value) { // 只能输入正整数
  return value.replace(/^(0+)|[^\d]+/g, '')
}
export function characters(value) { // 只能输入文字
  return value.replace(/[^\u4E00-\u9FA5]/g, '')
}
export function NumberCheck(num) {
  var str = num
  var len1 = str.substr(0, 1)
  var len2 = str.substr(1, 1)
  // 如果第一位是0，第二位不是点，就用数字把点替换掉
  if (str.length > 1 && len1 === 0 && len2 !== '.') {
    str = str.substr(1, 1)
  }
  // 第一位不能是.
  if (len1 === '.') {
    str = ''
  }
  // 限制只能输入一个小数点
  if (str.indexOf('.') !== -1) {
    var str_ = str.substr(str.indexOf('.') + 1)
    if (str_.indexOf('.') !== -1) {
      str = str.substr(0, str.indexOf('.') + str_.indexOf('.') + 1)
    }
  }
  // 正则替换，保留数字和小数点
  str = str.replace(/[^\d^\.]+/g, '')
  // 如果需要保留小数点后两位，则用下面公式
  str = str.replace(/\.\d\d\d$/, '')
  return str
}
