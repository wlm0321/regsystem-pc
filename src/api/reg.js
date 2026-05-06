import fetch from '@/utils/fetch'
export function validateImgCode(param) {
  return fetch({
    url: 'captcha/validate',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 获取验证码
export function getCaptcha(param) {
  return fetch({
    url: '/person/captcha',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 注册
export function register(param) {
  return fetch({
    url: '/person/regist',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 完善信息
export function orgComplete(param) {
  return fetch({
    url: '/organize/complete',
    method: 'post',
    data: {
      ...param
    }
  })
}

