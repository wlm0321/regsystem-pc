import request from '@/utils/fetch'

// 删除账号
export function userDelete(data) {
  return request({
    url: '/api-fit/user/user/delete',
    method: 'post',
    data
  })
}
// 添加账号
export function userAdd(data) {
  return request({
    url: '/api-fit/user/user/add',
    method: 'post',
    data
  })
}
// 编辑账号
export function userEdit(data) {
  return request({
    url: '/api-fit/user/user/edit',
    method: 'post',
    data
  })
}
// 角色列表
export function userRoleList(data) {
  return request({
    url: '/api-fit/user/user/roleList',
    method: 'post',
    data
  })
}
// 角色列表
export function userInfo(data) {
  return request({
    url: '/api-fit/user/user/info',
    method: 'post',
    data
  })
}
// 账号密码重置
export function userResetPassword(data) {
  return request({
    url: '/api-fit/user/user/resetPassword',
    method: 'post',
    data
  })
}
