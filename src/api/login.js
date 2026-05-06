import fetch from '@/utils/fetch'
// 登录
export function login(username, password) {
  return fetch({
    url: '/api/home/user/auth/login',
    method: 'post',
    data: {
      username,
      password
    }
  })
}
// 用户详情
export function getInfo() {
  return fetch({
    url: '/api/home/user/auth/info',
    method: 'post'

  })
}
// 用户登出
export function logout() {
  return fetch({
    url: '/api/home/user/auth/logout',
    method: 'post'
  })
}
// sso登陆
export function ssoLogin(param) {
  return fetch({
    url: '/api/home/user/auth/ssoLogin',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 第三方登录
export function tmpToken(param) {
  return fetch({
    url: 'https://open.eceiot.cn/api/open/oauth/tmpToken',
    method: 'post',
    data: {
      ...param
    }
  })
}
