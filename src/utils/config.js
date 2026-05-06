let baseApi = ''
baseApi = process.env.VUE_APP_BASE_API
const protocolStr = document.location.protocol
if (protocolStr === 'https:') {
  baseApi = baseApi.replace('http:', 'https:')
}
export default {
  // 七牛上传地址
  QI_NIU_URL: 'https://upload.qiniup.com',
  // 七牛文件域名
  QI_NIU_DOMAIN: 'https://oss.zhihanyun.com/',
  BASE_API: baseApi
}
