import fetch from '@/utils/fetch'
// 修改密码
export function authResetPassword(param) {
  return fetch({
    url: '/api/home/user/auth/resetPassword',
    method: 'post',
    data: {
      ...param
    }
  })
}
