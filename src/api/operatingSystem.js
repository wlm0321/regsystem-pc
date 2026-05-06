import fetch from '@/utils/fetch'
// 账号新增
export function userAdd(param) {
  return fetch({
    url: '/api/home/user/user/add',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 账号编辑
export function userEdit(param) {
  return fetch({
    url: '/api/home/user/user/edit',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 账号详情
export function userInfo(param) {
  return fetch({
    url: '/api/home/user/user/info',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 账号启用禁用
export function userEditStatus(param) {
  return fetch({
    url: '/api/home/user/user/editStatus',
    method: 'post',
    data: {
      ...param
    }
  })
}
// 重置密码
export function userResetPassword(param) {
  return fetch({
    url: '/api/home/user/user/resetPassword',
    method: 'post',
    data: {
      ...param
    }
  })
}
