// app下载
export function downloadIndex(data) {
  // const baseApi = process.env.VUE_APP_BASE_API
  // const baseApi = 'http://localhost:9528'
  const baseApi = 'http://realname.zhihanyun.com'// 正式环境
  const url = '/api/home/app/index/download'
  var qs = Qs
  let postData= qs.stringify(data)

  return axios.post(baseApi + url, postData , {
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded'
    }
  }).then(res => {
    return res.data
  }).catch((err) => {console.log(err) })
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
